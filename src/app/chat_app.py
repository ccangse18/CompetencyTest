"""프로필 참고 상담 → 변경안 확인 → 명시적 승인 → 선택적 추천 흐름."""

import json
import re
from typing import Annotated
from urllib.parse import urlsplit
from uuid import UUID

import httpx
from fastapi import APIRouter, HTTPException, Query, Response
from postgrest.exceptions import APIError
from pydantic import ValidationError

from src.api.llm_api import LLMError, consult_profile, redact_chat_text, redact_financial_text
from src.api.rag_api import RAGError, embed_texts, get_embedding_model
from src.db import document as document_db
from src.model.document_model import CitationSource
from src.app.auth_app import CurrentUser
from src.app.recommend_app import _region, generate_recommendations, today_kst
from src.db import chat as chat_db
from src.db import profile as profile_db
from src.model.chat_model import (
    ChatHistoryResponse, ChatRequest, ChatResponse, ProfileChange,
    ProfileConfirmRequest, ProfileConfirmResponse, ProfileProposal,
)
from src.model.profile_model import ProfileUpdateModel, validate_merged_profile
from src.model.recommend_model import RecommendationRequest


router = APIRouter(prefix="/chat", tags=["프로필 보완 AI 상담"], responses={
    401: {"description": "로그인 필요"}, 404: {"description": "본인 상담 없음"},
    409: {"description": "이미 적용했거나 제안 이후 프로필이 변경됨"},
    502: {"description": "AI 또는 DB 요청 실패"},
    503: {"description": "Gemini 설정 또는 DB 마이그레이션 필요"},
})
NOTICE = "AI 상담은 참고 정보입니다. 최종 신청자격과 접수 여부는 공식 공고에서 확인하세요."
RAG_NOTICE = "검색 근거는 수집한 공고 요약입니다. 첨부 PDF나 웹 원문 전체를 읽은 결과는 아닙니다."
MIGRATION_NOTICE = "상담 DB 컬럼을 먼저 준비하세요. sql/migrations/001_chat_profile_proposal.sql 및 002_rag_search.sql을 Supabase SQL Editor에서 실행하세요."


def _db_error(error: APIError):
    if error.code in {"PGRST204", "42703"}:
        raise HTTPException(503, MIGRATION_NOTICE) from None
    raise error


def _safe_profile(profile: dict | None) -> dict:
    if profile is None:
        return {}
    # 주민번호·계좌·연락처는 수집하지 않는다. 생년은 연령대로, 지역은 시도로 축소한다.
    result = {key: redact_financial_text(redact_chat_text(str(profile[key])))[:100] for key in ["occupation", "business_status", "business_type", "business_start_date"] if profile.get(key) is not None}
    result["region"] = _region(profile.get("region"))
    result["interests"] = [redact_financial_text(redact_chat_text(value))[:100] for value in (profile.get("interests") or [])[:20]]
    # 상담과 직접 관련된 비금융 정보만 추가한다. 소득·재산·수급 내역은 보내지 않는다.
    for key in ["household_size", "children_count"]:
        if type(profile.get(key)) is int:
            result[key] = profile[key]
    if profile.get("housing_type") in {"자가", "전세", "월세", "공공임대", "기타"}:
        result["housing_type"] = profile["housing_type"]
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
            "user": redact_financial_text(redact_chat_text(row.get("question") or ""))[:1500],
            "assistant": redact_financial_text(redact_chat_text(row.get("answer") or ""))[:1500],
        } for row in recent[-6:] if not (row.get("question") or "").startswith("질문형 상담 답변 검토")],
        "current_message": redact_financial_text(message),
        "conversation_mode": "profile_consultation" if profile is not None else "first_consultation",
        "missing_profile_fields": [key for key in ["region", "interests", "occupation", "household_size", "children_count", "housing_type"] if (profile or {}).get(key) is None or (profile or {}).get(key) == []],
    }



def needs_support_evidence(message: str, recent: list[dict]) -> bool:
    # 혼합 질문은 인사말이 있어도 지원 검색으로 처리한다.
    support = r"지원|복지|공고|신청|자격|보조금|수급|창업|주거|월세|전세|생계|교육|다문화|보육|양육|돌봄|취업|장학|정부|정책|대상|접수|마감|대출|버팀목|소상공인|실업급여|기초연금|국민연금|행복주택|공공임대"
    if re.search(support, message):
        return True
    # 단독 인사/감사는 이전 대화가 공고 상담이어도 자연스럽게 응답한다.
    if re.fullmatch(r"[\s!?.~ㅎㅎㅋ]*(?:안녕(?:하세요|하십니까)?|반가워(?:요)?|고마워(?:요)?|감사(?:합니다|해요)|잘\s*가(?:요)?|hello|hi)[\s!?.~ㅎㅎㅋ]*", message, re.I):
        return False
    # '그건 언제까지야?'처럼 직전 공고에 이어지는 질문은 근거가 필요하다.
    last_question = (recent[-1].get("question") or "") if recent else ""
    if re.search(support, last_question) and re.search(r"그|이거|저거|언제|얼마|기간|가능|돼|되나|조건|더|알려|네|응", message):
        return True
    return False


def safe_follow_up(profile: dict | None, message: str) -> list[str]:
    current = profile or {}
    if not current.get("region"):
        return ["관련 지역의 지원을 살펴보려면 거주 또는 사업 지역을 시·도 단위로 알려주시겠어요?"]
    if re.search(r"주거|월세|전세|임차", message) and not current.get("housing_type"):
        return ["주거 지원 내용을 확인하는 데 필요한 현재 주거 형태(자가·전세·월세 등)를 알려주시겠어요? 건너뛰어도 됩니다."]
    if re.search(r"자녀|아동|보육|양육|돌봄", message) and current.get("children_count") is None:
        return ["자녀 관련 지원을 살펴볼 수 있도록 부양하는 자녀 수를 알려주시겠어요? 건너뛰어도 됩니다."]
    if not profile:
        return ["지금 가장 궁금한 지원 분야가 무엇인가요?"]
    return []

def build_profile_proposal(profile, draft, message: str):
    changes = []
    ignored = 0
    for item in draft.profile_updates:
        # 금융 범위는 추정하지 않고 별도 구조화 문답/직접 편집에서만 받는다.
        if item.field in {"household_income_band", "asset_band"}:
            ignored += 1
            continue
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


def retrieve_chat_sources(context: dict):
    try:
        model = get_embedding_model()
        if not document_db.has_indexed_documents(model):
            return [], "no_match", ["색인된 공고 문서가 없습니다. 관리자 문서 색인을 먼저 실행하세요."]
        # 식별 정보 없는 현재 질문과 시도/관심 분야만 검색에 사용한다.
        hints = {key: context["profile"].get(key) for key in ["region", "interests"]}
        query = context["current_message"][:2000] + "\n검색 맥락: " + json.dumps(hints, ensure_ascii=False)[:1500]
        vector = embed_texts([query], "RETRIEVAL_QUERY")[0]
        sources = document_db.search_documents(vector, model)
        return sources, "matched" if sources else "no_match", []
    except RAGError as error:
        return [], "unavailable", [f"근거 검색을 사용할 수 없어 프로필 보완만 진행합니다 ({error.code})."]
    except APIError as error:
        code = "rag_schema_not_ready" if error.code in {"PGRST202", "PGRST204", "42703", "42883"} else "rag_search_failed"
        return [], "unavailable", [f"근거 검색을 사용할 수 없습니다 ({code}). SQL 적용과 색인 상태를 확인하세요."]
    except (ValidationError, ValueError, RuntimeError, httpx.HTTPError):
        return [], "unavailable", ["근거 검색에 실패하여 프로필 보완만 진행합니다 (rag_search_failed)."]


def _source_url(value: str | None) -> str | None:
    if not value:
        return None
    try:
        parts = urlsplit(value)
        if parts.scheme in {"https", "http"} and parts.hostname and not parts.username and not parts.password and not any(char.isspace() for char in value):
            return value
    except ValueError:
        pass
    return None


def requested_evidence_fields(message: str) -> list[str]:
    fields = []
    if re.search(r"대상|자격|누가|누구", message):
        fields.append("eligibility")
    if re.search(r"기간|마감|언제|시작일|종료일|기한|일정|접수일|신청일", message):
        fields.append("period")
    return fields


def _document_line(content: str, label: str):
    # 실제 색인 문서의 라벨을 읽는다. 없는 필드를 AI에게 채우게 하지 않는다.
    match = re.search(r"^" + re.escape(label) + r":[ \t]*([^\r\n]+)", content, re.MULTILINE)
    if not match:
        return None
    quote = match.group(0).strip()
    value = match.group(1).strip()
    if not value or value.casefold() in {"null", "none"}:
        return None
    if len(quote) > 600:
        quote = quote[:600]
        value = quote.split(":", 1)[1].strip() + "… (일부 발췌)"
    return {"quote": quote, "value": value}


def _period_evidence(content: str):
    # '예산 소진 시까지' 등 원문 기간이 있으면 그대로 표시한다.
    # 라벨이 본문 접두어 뒤에 오는 경우에도 실제 문자열 위치에서 발췌한다.
    match = re.search(r"신청기간\(원문\):[ \t]*([^\r\n]+)", content)
    if match and match.group(1).strip():
        quote = match.group(0).strip()[:600]
        return {"value": quote.split(":", 1)[1].strip(), "quotes": [quote]}
    start = _document_line(content, "접수 시작일")
    end = _document_line(content, "접수 마감일")
    if start and end:
        return {"value": f"{start['value']} ~ {end['value']}", "quotes": [start["quote"], end["quote"]]}
    if start:
        return {"value": f"시작일 {start['value']} / 마감일은 수집 자료에 없습니다.", "quotes": [start["quote"]]}
    if end:
        return {"value": f"마감일 {end['value']} / 시작일은 수집 자료에 없습니다.", "quotes": [end["quote"]]}
    return None


def _citation(doc, quote: str, field: str | None = None):
    return CitationSource(
        source_id=doc.source_id, program_id=doc.program_id, title=doc.title,
        quote=quote, field=field, source_url=_source_url(doc.source_url), similarity=doc.similarity,
    )


def build_targeted_answer(documents, requested: list[str]):
    sources = []
    sections = []
    missing = False
    # 같은 공고의 대상과 기간이 서로 다른 조각에 있어도 한 공고로 묶는다.
    grouped = {}
    for document in documents:
        grouped.setdefault(str(document.program_id), []).append(document)
    for program_documents in grouped.values():
        doc = program_documents[0]
        content = "\n".join(item.content for item in program_documents)
        target = _document_line(content, "신청대상 요약")
        period = _period_evidence(content)
        evidence = {
            "eligibility": {"value": target["value"], "quotes": [target["quote"]]} if target else None,
            "period": period,
        }
        if not any(evidence[field] for field in requested):
            missing = True
            continue
        lines = [doc.title]
        for field in requested:
            label = "지원대상(요약)" if field == "eligibility" else "신청기간"
            item = evidence[field]
            if item is None:
                lines.append(f"{label}: 수집된 자료에서 확인하지 못했습니다. 원문을 확인하세요.")
                missing = True
            else:
                lines.append(f"{label}: {item['value']}")
                for quote in item["quotes"]:
                    # 발췌가 실제로 들어 있는 조각의 ID를 사용한다.
                    source_document = next(item for item in program_documents if quote in item.content)
                    sources.append(_citation(source_document, quote, field))
        sections.append("\n".join(lines))
    warnings = ["질문한 일부 항목은 수집 자료에 없습니다. 기간 미상은 상시 접수를 의미하지 않습니다."] if missing else []
    answer = "공고별로 수집 자료에서 확인한 내용입니다.\n\n" + "\n\n".join(sections) if sections else ""
    return answer, sources, warnings


def quote_candidates(doc, requested: list[str]) -> list[str]:
    if requested:
        _, sources, _ = build_targeted_answer([doc], requested)
        return list(dict.fromkeys(source.quote for source in sources))
    # 제목은 문서를 식별하는 정보이며 지원조건의 내용 근거가 아니다.
    return [line.strip()[:600] for line in doc.content.splitlines() if line.strip() and not line.strip().startswith("공고명:")][:12]


def _quote_field(quote: str, title: str) -> str | None:
    normalized = re.sub(r"\s+", "", quote)
    title_text = re.sub(r"\s+", "", title)
    if (normalized and normalized in title_text) or normalized == "공고명:" + title_text or (normalized.startswith("공고명:") and "\n" not in quote):
        return None
    labels = {
        "신청대상 요약:": "eligibility", "접수 시작일:": "period",
        "접수 마감일:": "period", "신청기간(원문):": "period",
        "지원분야:": "category", "지원지역:": "region", "소관기관:": "organization",
    }
    for label, field in labels.items():
        if re.sub(r"\s+", "", label) in normalized:
            return field
    return "description"


def validate_citations(draft, documents):
    by_id = {str(item.source_id): item for item in documents}
    verified = []
    seen = set()
    for citation in draft.citations:
        try:
            source_id = str(UUID(citation.source_id.strip()))
        except ValueError:
            return [], True
        doc = by_id.get(source_id)
        quote = citation.quote.strip()
        if doc is None or not quote:
            return [], True
        if quote not in doc.content:
            pattern = r"\s*".join(re.escape(char) for char in "".join(quote.split()))
            match = re.search(pattern, doc.content) if pattern else None
            if not match:
                return [], True
            quote = match.group(0)
        identity = (source_id, re.sub(r"\s+", "", quote))
        field = _quote_field(quote, doc.title)
        if identity in seen or field is None:
            return [], True
        seen.add(identity)
        verified.append(_citation(doc, quote, field))
    return verified, False


@router.post("/", response_model=ChatResponse, status_code=201)
def chat(body: ChatRequest, user: CurrentUser):
    profile = profile_db.get_profile(user.id)
    try:
        recent = chat_db.recent_chats(user.id)
    except APIError as error:
        _db_error(error)
    # 자유대화에 직접 적은 금융 문장은 저장/외부 전송 전에 가린다. 범위 선택은 문답으로 받는다.
    message = redact_financial_text(redact_chat_text(body.message))
    context = build_chat_context(profile, recent, message)
    support_question = needs_support_evidence(message, recent)
    use_evidence = body.use_rag and support_question
    context["dialogue_intent"] = "support_information" if support_question else "friendly_conversation"
    documents, rag_status, rag_warnings = retrieve_chat_sources(context) if use_evidence else ([], "disabled", [])
    requested = requested_evidence_fields(message)
    context["rag_enabled"] = use_evidence
    context["requested_evidence_fields"] = requested
    context["retrieved_documents"] = [{
        "source_id": str(doc.source_id), "title": doc.title,
        "content": doc.content, "end_date": doc.end_date.isoformat() if doc.end_date else None,
        "quote_candidates": quote_candidates(doc, requested),
    } for doc in documents]
    try:
        draft = consult_profile(context)
    except LLMError as error:
        status = 503 if error.code == "gemini_not_configured" else 502
        raise HTTPException(status, {"code": error.code, "message": "AI 상담 응답을 생성하지 못했습니다. Gemini 설정과 서비스 상태를 확인하세요. 프로필은 변경하지 않았습니다."}) from None
    proposal, ignored = build_profile_proposal(profile, draft, message)
    questions = [redact_chat_text(text) for text in draft.follow_up_questions[:1]]
    sources, invalid_citation = validate_citations(draft, documents) if use_evidence else ([], False)
    answer = redact_chat_text(draft.answer)
    if use_evidence and requested:
        # 대상·기간의 사실 문장은 문서 필드에서 직접 만든다. AI의 일괄 단정은 쓰지 않는다.
        answer, sources, evidence_warnings = build_targeted_answer(documents, requested)
        invalid_citation = False
        rag_warnings.extend(evidence_warnings)
    # 원문 링크는 생성 모델의 문자열 대신 DB의 검증된 링크만 붙인다.
    answer = re.sub(r"https?://[^\s<>]+", "[링크는 근거 목록 참조]", answer)
    if use_evidence and not sources:
        if documents or invalid_citation:
            rag_status = "unverified"
            rag_warnings.append("답변의 인용 근거를 검증하지 못해 구체 공고 설명은 제공하지 않습니다.")
        answer = "함께 알아볼게요. 다만 지금 저장된 공고에서는 질문에 맞는 근거를 찾지 못했어요. 아직 구체적인 사업명이나 지원 금액·신청 기한을 안내하기는 어려워요. 말씀해 주신 상황을 바탕으로 확인할 조건을 하나씩 정리해 드릴게요."
        if re.search(r"대출|버팀목", message):
            answer = "대출을 어떻게 신청하는지 궁금하신 거군요. 함께 확인해 볼게요. 다만 현재 저장된 자료에서는 최신 공식 근거를 찾지 못해 해당 상품의 자격·금리·한도나 접수처를 확정해서 안내하기는 어려워요. 먼저 해당 상품의 공식 안내에서 신청 대상, 필요한 서류, 신청 경로 순서로 확인해 보세요. 실제 소득·재산 금액이나 계좌번호는 채팅에 적지 않으셔도 됩니다."
        # 미검증 답변뿐 아니라 후속 질문에 섞인 공고 주장도 그대로 노출하지 않는다.
        if proposal:
            questions = ["제안한 프로필 변경 내용이 맞나요? 맞으면 화면에서 저장할 항목을 선택하고 승인해 주세요."]
        else:
            # 인용 검증이 안 된 모델의 공고 주장은 버리고, 현재 질문에 필요한 항목만 묻는다.
            questions = safe_follow_up(profile, message)
    elif sources:
        rag_status = "matched"
        for index, source in enumerate(sources, start=1):
            field_label = {"eligibility": "지원대상", "period": "신청기간"}.get(source.field, "내용")
            answer += f"\n\n[근거 {index}: {field_label}] {source.title}\n발췌: {source.quote}"
            if source.source_url:
                answer += f"\n원문: {source.source_url}"
    # AI가 저장 완료라고 잘못 말해도 응답에 서버의 실제 처리 상태를 분명히 표시한다.
    if proposal:
        answer += "\n\n프로필은 아직 변경되지 않았습니다. 변경안이 있으면 내용을 확인한 뒤 별도로 승인하세요."
    if support_question:
        answer += "\n" + NOTICE
    if use_evidence:
        answer += "\n" + RAG_NOTICE
    stored_answer = "\n".join([answer, *questions])
    try:
        saved = chat_db.create_chat(user.id, message, stored_answer, proposal.model_dump(mode="json") if proposal else None, [source.model_dump(mode="json") for source in sources])
    except APIError as error:
        _db_error(error)
    warnings = ([NOTICE] if support_question else []) + rag_warnings
    if use_evidence:
        warnings.append(RAG_NOTICE)
    if message != body.message:
        warnings.append("일부 개인정보 형태를 가린 내용으로 상담·저장했습니다.")
    if ignored:
        warnings.append(f"근거 또는 형식을 확인하지 못한 변경 후보 {ignored}개는 제외했습니다.")
    return ChatResponse(
        chat_id=saved["id"], answer=answer, follow_up_questions=questions,
        profile_proposal=proposal, warnings=warnings, sources=sources, rag_status=rag_status,
        next_action=f"POST /chat/{saved['id']}/profile/confirm" if proposal else ("정보를 더 대화하거나 POST /recommend/로 현재 프로필의 추천을 확인하세요." if support_question else "편하게 대화를 이어가세요."),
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
        validate_merged_profile(current, data)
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
