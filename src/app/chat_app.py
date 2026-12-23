"""프로필 참고 상담 → 변경안 확인 → 명시적 승인 → 선택적 추천 흐름."""

from typing import Annotated
from uuid import UUID

import httpx
from fastapi import APIRouter, HTTPException, Query, Response
from postgrest.exceptions import APIError
from pydantic import ValidationError

from src.api.llm_api import LLMError, consult_profile, redact_chat_text
from src.app.auth_app import CurrentUser
from src.app.recommend_app import _region, generate_recommendations, today_kst
from src.db import chat as chat_db
from src.db import profile as profile_db
from src.model.chat_model import (
    ChatHistoryResponse, ChatRequest, ChatResponse, ProfileChange,
    ProfileConfirmRequest, ProfileConfirmResponse, ProfileProposal,
)
from src.model.profile_model import ProfileUpdateModel
from src.model.recommend_model import RecommendationRequest


router = APIRouter(prefix="/chat", tags=["프로필 보완 AI 상담"], responses={
    401: {"description": "로그인 필요"}, 404: {"description": "본인 상담 없음"},
    409: {"description": "이미 적용했거나 제안 이후 프로필이 변경됨"},
    502: {"description": "AI 또는 DB 요청 실패"},
    503: {"description": "Gemini 설정 또는 DB 마이그레이션 필요"},
})
NOTICE = "현재는 프로필 보완 상담입니다. 공고 원문 검색은 하지 않으며 최종 신청자격은 공식 공고에서 확인해야 합니다."
MIGRATION_NOTICE = "상담 DB 컬럼을 먼저 준비하세요. sql/migrations/001_chat_profile_proposal.sql 전체를 Supabase SQL Editor에서 실행하세요."


def _db_error(error: APIError):
    if error.code in {"PGRST204", "42703"}:
        raise HTTPException(503, MIGRATION_NOTICE) from None
    raise error


def _safe_profile(profile: dict | None) -> dict:
    if profile is None:
        return {}
    # 주민번호·계좌·연락처는 수집하지 않는다. 생년은 연령대로, 지역은 시도로 축소한다.
    result = {key: redact_chat_text(str(profile[key]))[:100] for key in ["occupation", "business_status", "business_type", "business_start_date"] if profile.get(key) is not None}
    result["region"] = _region(profile.get("region"))
    result["interests"] = [redact_chat_text(value)[:100] for value in (profile.get("interests") or [])[:20]]
    year = profile.get("birth_year")
    if isinstance(year, int) and 1900 <= year <= today_kst().year:
        age = today_kst().year - year
        result["age_band"] = f"{age // 10 * 10}대 (출생연도 기준 참고 범위, 정확한 만 나이는 미확인)"
    return result


def build_chat_context(profile: dict | None, recent: list[dict], message: str) -> dict:
    return {
        "profile_exists": profile is not None,
        "profile": _safe_profile(profile),
        # 최근 기록은 오래된 순서로 들어오며 전체 길이를 제한한다.
        "recent_dialogue": [{
            "user": redact_chat_text(row.get("question") or "")[:1500],
            "assistant": redact_chat_text(row.get("answer") or "")[:1500],
        } for row in recent[-6:]],
        "current_message": message,
    }


def build_profile_proposal(profile, draft, message: str):
    changes = []
    ignored = 0
    for item in draft.profile_updates:
        evidence = item.evidence.strip()
        # 과거 대화/AI 답변에서 추측한 값을 현재 진술처럼 저장하지 않는다.
        if not evidence or evidence not in message or "비공개]" in evidence:
            ignored += 1
            continue
        try:
            validated = ProfileUpdateModel.model_validate({item.field: item.value})
            value = validated.model_dump(mode="json", exclude_unset=True)[item.field]
        except ValidationError:
            ignored += 1
            continue
        # 필드에 연락처 등이 섞였거나 null을 문자열로 반환한 제안은 버린다.
        value_text = str(value)
        if value == "null" or redact_chat_text(value_text) != value_text:
            ignored += 1
            continue
        before = (profile or {}).get(item.field)
        if before == value:
            continue
        changes.append(ProfileChange(field=item.field, previous_value=before, proposed_value=value, evidence=evidence))
    proposal = ProfileProposal(
        profile_version=profile.get("updated_at") if profile else None, changes=changes,
    ) if changes else None
    return proposal, ignored


@router.post("/", response_model=ChatResponse, status_code=201)
def chat(body: ChatRequest, user: CurrentUser):
    profile = profile_db.get_profile(user.id)
    try:
        recent = chat_db.recent_chats(user.id)
    except APIError as error:
        _db_error(error)
    message = redact_chat_text(body.message)
    try:
        draft = consult_profile(build_chat_context(profile, recent, message))
    except LLMError as error:
        status = 503 if error.code == "gemini_not_configured" else 502
        raise HTTPException(status, {"code": error.code, "message": "AI 상담 응답을 생성하지 못했습니다. Gemini 설정과 서비스 상태를 확인하세요. 프로필은 변경하지 않았습니다."}) from None
    proposal, ignored = build_profile_proposal(profile, draft, message)
    questions = [redact_chat_text(text) for text in draft.follow_up_questions]
    answer = redact_chat_text(draft.answer)
    # AI가 저장 완료라고 잘못 말해도 응답에 서버의 실제 처리 상태를 분명히 표시한다.
    answer += "\n\n프로필은 아직 변경되지 않았습니다. 변경안이 있으면 내용을 확인한 뒤 별도로 승인하세요.\n" + NOTICE
    stored_answer = "\n".join([answer, *questions])
    try:
        saved = chat_db.create_chat(user.id, message, stored_answer, proposal.model_dump(mode="json") if proposal else None)
    except APIError as error:
        _db_error(error)
    warnings = [NOTICE]
    if message != body.message:
        warnings.append("일부 개인정보 형태를 가린 내용으로 상담·저장했습니다.")
    if ignored:
        warnings.append(f"근거 또는 형식을 확인하지 못한 변경 후보 {ignored}개는 제외했습니다.")
    return ChatResponse(
        chat_id=saved["id"], answer=answer, follow_up_questions=questions,
        profile_proposal=proposal, warnings=warnings,
        next_action=f"POST /chat/{saved['id']}/profile/confirm" if proposal else "정보를 더 대화하거나 POST /recommend/로 현재 프로필의 추천을 확인하세요.",
    )


@router.get("/me", response_model=ChatHistoryResponse)
def history(
    user: CurrentUser,
    page: Annotated[int, Query(ge=1, le=10000)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 20,
):
    try:
        items, total = chat_db.list_chats(user.id, page, page_size)
    except APIError as error:
        _db_error(error)
    return ChatHistoryResponse(items=items, total=total, page=page, page_size=page_size)


@router.post("/{chat_id}/profile/confirm", response_model=ProfileConfirmResponse)
def confirm_profile(chat_id: UUID, body: ProfileConfirmRequest, user: CurrentUser):
    row = chat_db.get_chat(user.id, chat_id)
    if row is None:
        # 다른 사용자의 상담도 존재하지 않는 것처럼 응답한다.
        raise HTTPException(404, "해당 본인 상담 기록이 없습니다.")
    if "profile_proposal" not in row:
        raise HTTPException(503, MIGRATION_NOTICE)
    if not row["profile_proposal"]:
        raise HTTPException(409, "이 상담에는 승인할 변경안이 없습니다.")
    try:
        proposal = ProfileProposal.model_validate(row["profile_proposal"])
    except ValidationError:
        raise HTTPException(409, "변경안을 읽을 수 없습니다. 새 상담으로 다시 확인하세요.") from None
    if proposal.status != "pending":
        raise HTTPException(409, "이미 적용한 변경안입니다. 새 상담을 진행하세요.")
    current = profile_db.get_profile(user.id)
    current_version = current.get("updated_at") if current else None
    if current_version != proposal.profile_version:
        raise HTTPException(409, "제안 이후 프로필이 변경되었습니다. 최신 정보로 다시 상담하세요.")
    proposed = {item.field: item.proposed_value for item in proposal.changes}
    fields = body.fields if body.fields is not None else list(proposed)
    if any(field not in proposed for field in fields):
        raise HTTPException(400, "제안에 없는 필드는 승인할 수 없습니다.")
    # 저장 당시에도 검증했고 승인 시에도 현재 날짜 기준으로 다시 검증한다.
    try:
        data = ProfileUpdateModel.model_validate({field: proposed[field] for field in fields}).model_dump(mode="json", exclude_unset=True)
    except ValidationError:
        raise HTTPException(409, "변경값을 현재 기준으로 적용할 수 없습니다. 다시 상담하세요.") from None
    try:
        if current is None:
            saved_profile = profile_db.create_profile(user.id, data)
        else:
            saved_profile = profile_db.update_profile_if_version(user.id, data, proposal.profile_version)
            if saved_profile is None:
                raise HTTPException(409, "프로필이 동시에 변경되었습니다. 최신 정보로 다시 상담하세요.")
    except APIError as error:
        if error.code == "23505":
            raise HTTPException(409, "프로필이 이미 생성되었습니다. 최신 정보로 다시 상담하세요.") from None
        raise
    warnings = []
    try:
        if not chat_db.mark_proposal_applied(user.id, chat_id, {**proposal.model_dump(mode="json"), "applied_fields": fields}):
            warnings.append("프로필은 저장됐지만 상담 승인 상태를 기록하지 못했습니다.")
    except (APIError, ValueError, RuntimeError, httpx.HTTPError):
        # 프로필은 이미 저장되었다. 후속 표시 실패를 저장 실패로 응답하지 않는다.
        warnings.append("프로필은 저장됐지만 상담 승인 상태를 기록하지 못했습니다.")
    recommendations = None
    if body.run_recommendations:
        try:
            # 추가 AI 호출 없이 기존 조건 기반 추천을 실행한다.
            recommendations = generate_recommendations(RecommendationRequest(limit=body.recommendation_limit, use_ai=False), user)
        except (HTTPException, APIError, ValueError, RuntimeError, httpx.HTTPError):
            warnings.append("프로필은 저장됐지만 추천 생성은 완료하지 못했습니다. POST /recommend/로 다시 실행하세요.")
    return ProfileConfirmResponse(
        profile=saved_profile, applied_fields=fields, recommendations=recommendations,
        warnings=warnings, message="사용자가 확인한 프로필 변경을 저장했습니다.",
    )


@router.delete("/{chat_id}", status_code=204)
def delete_chat(chat_id: UUID, user: CurrentUser):
    if not chat_db.delete_chat(user.id, chat_id):
        raise HTTPException(404, "삭제할 본인 상담이 없습니다.")
    return Response(status_code=204)
