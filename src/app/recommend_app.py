"""프로필·공고를 조건으로 비교하고 상위 추천을 생성·저장한다."""

import re
from datetime import date, datetime, timedelta, timezone
from typing import Annotated

from fastapi import APIRouter, HTTPException, Query

from src.api.llm_api import LLMError, explain_recommendations
from src.app.auth_app import CurrentUser
from src.db.profile import get_profile
from src.db.recommend import create_recommendations, list_recommendations
from src.db.support import list_recommendation_candidates
from src.model.recommend_model import (
    RecommendationHistoryResponse, RecommendationRequest, RecommendationResponse,
)


router = APIRouter(prefix="/recommend", tags=["맞춤 추천"], responses={
    401: {"description": "로그인 필요"}, 404: {"description": "프로필 미등록"},
    502: {"description": "DB 요청 실패"}, 503: {"description": "서버 설정 오류"},
})
DISCLAIMER = "추천 점수는 관련도이며 선정 확률이나 자격 판정이 아닙니다. 최종 신청자격은 공식 공고를 확인하세요."
CHECKS = "연령·업력·사업자등록·소득·세부 업종·지역 기준은 공고 원문에서 확인해야 합니다."
MAX_CANDIDATES = 500
REGION_NAMES = {
    "서울": ["서울특별시", "서울"], "부산": ["부산광역시", "부산"],
    "대구": ["대구광역시", "대구"], "인천": ["인천광역시", "인천"],
    "광주": ["광주광역시", "광주"], "대전": ["대전광역시", "대전"],
    "울산": ["울산광역시", "울산"], "세종": ["세종특별자치시", "세종"],
    "경기": ["경기도", "경기"], "강원": ["강원특별자치도", "강원도", "강원"],
    "충북": ["충청북도", "충북"], "충남": ["충청남도", "충남"],
    "전북": ["전북특별자치도", "전라북도", "전북"], "전남": ["전라남도", "전남"],
    "경북": ["경상북도", "경북"], "경남": ["경상남도", "경남"],
    "제주": ["제주특별자치도", "제주도", "제주"],
}


def today_kst() -> date:
    return datetime.now(timezone(timedelta(hours=9))).date()


def _region(value: str | None) -> str | None:
    # 서울특별시 강남구와 서울을 같은 시·도 단위로 비교한다.
    text = (value or "").strip()
    if text == "전국":
        return "전국"
    for canonical, names in REGION_NAMES.items():
        if any(text == name or text.startswith(name + " ") for name in names):
            return canonical
    return None


def _program_regions(value: str | None):
    found = set()
    unknown = not bool(value)
    for token in re.split(r"[,/·]", value or ""):
        token = token.strip()
        if token == "전남광주":
            found.update({"전남", "광주"})
        else:
            canonical = _region(token)
            if canonical:
                found.add(canonical)
            else:
                unknown = True
    return found, unknown


def _day(value) -> date | None:
    if isinstance(value, date):
        return value
    if not value:
        return None
    try:
        return date.fromisoformat(value)
    except (ValueError, TypeError):
        return None


def _plain(value: str) -> str:
    return re.sub(r"\s+", "", value).casefold()


def rank_programs(profile: dict, programs: list[dict], today: date):
    ranked = []
    excluded = 0
    user_region = _region(profile.get("region"))
    for program in programs:
        end = _day(program.get("end_date"))
        if end and end < today:
            excluded += 1
            continue
        regions, unknown_region = _program_regions(program.get("region"))
        # 명확히 다른 시·도만 제외한다. 지역 미상이나 전국 공고는 단정하지 않는다.
        if user_region and user_region != "전국" and regions and "전국" not in regions and not unknown_region and user_region not in regions:
            excluded += 1
            continue
        score = 0
        matched = []
        welfare = program.get("source") == "welfare_central"
        checks = ["연령·소득·재산·가구 구성·거주·체류 요건 및 세부 선정기준은 공식 서비스에서 확인해야 합니다." if welfare else CHECKS]
        if user_region and user_region != "전국" and user_region in regions:
            score += 30
            matched.append("프로필과 공고의 시·도 지역 표기가 일치합니다 (+30).")
        elif "전국" in regions:
            score += 15
            matched.append("공고 지역이 전국으로 표기되어 있습니다 (+15).")
        else:
            checks.append("지역 조건의 적용 여부를 확인해야 합니다.")
        searchable = _plain(" ".join(str(program.get(k) or "") for k in ["title", "category", "description", "eligibility"]))
        # 관심 분야는 동일한 값을 중복 점수로 계산하지 않는다.
        interests = list(dict.fromkeys(_plain(item) for item in profile.get("interests") or [] if isinstance(item, str) and item.strip()))
        # 관심을 지원 분야로만 연결하며 개인의 가구 신분/소득을 추론하지 않는다.
        welfare_aliases = {"다문화지원":["다문화"], "주거지원":["주거"], "생계지원":["생계","생활지원"], "교육지원":["교육"], "보육지원":["보육"], "서민지원":["서민","생활지원"]}
        hits = [item for item in interests if item in searchable or (welfare and any(term in searchable for term in welfare_aliases.get(item, [])))]
        if hits:
            points = min(40, 20 * len(hits))
            score += points
            matched.append(f"프로필 관심 키워드 {len(hits)}개가 공고 내용에 포함됩니다 (+{points}).")
        if welfare:
            if profile.get("children_count", 0) and any(term in searchable for term in ["아동", "자녀", "보육", "돌봄"]):
                score += 10
                matched.append("입력한 자녀 정보와 공고의 아동·돌봄 주제가 관련됩니다 (+10). 자녀 연령·가구 기준은 미확인입니다.")
            if profile.get("housing_type") in {"월세", "전세", "공공임대"} and any(term in searchable for term in ["주거", "임차", "월세"]):
                score += 10
                matched.append("입력한 주거 형태와 공고의 주거 주제가 관련됩니다 (+10). 세부 임차 요건은 미확인입니다.")
            if profile.get("household_income_band") or profile.get("asset_band"):
                checks.append("선택한 소득·재산 범위는 참고 정보로 보관했습니다. 소득인정액·재산 환산·공제 기준이 없어 금액 자격 비교나 가점·제외에 사용하지 않았습니다.")
            else:
                checks.append("가구 소득·재산 정보가 미입력입니다. 이를 0원이나 저소득으로 가정하지 않습니다.")
            if profile.get("household_size"):
                checks.append("입력한 가구원 수와 해당 사업의 가구 인정 범위가 같은지 확인해야 합니다.")
            if profile.get("receiving_supports"):
                checks.append("현재 받는 지원과 이 사업의 중복 수혜·차감 규정은 공식 기관에 확인하세요.")
        target = _plain(program.get("eligibility") or "")
        status = _plain(profile.get("business_status") or "")
        occupation = _plain(profile.get("occupation") or "")
        pre_startup = status in {"미등록", "사업자미등록", "예비창업자", "없음"} or (not status and occupation == "예비창업자")
        registered = status in {"등록", "등록완료", "사업자등록", "사업자등록완료", "개인사업자", "법인사업자"}
        if not welfare and pre_startup and "예비창업" in target:
            score += 20
            matched.append("예비창업자 프로필과 공고의 지원대상 표기가 관련됩니다 (+20).")
        elif not welfare and registered and any(word in target for word in ["중소기업", "소상공인", "사업자"]):
            score += 20
            matched.append("사업자등록 상태와 공고의 기업 대상 표기가 관련됩니다 (+20).")
        # 등록여부나 단순 키워드만으로 신청 가능/불가를 확정하지 않는다.
        profile_terms = [_plain(profile.get(k) or "") for k in ["occupation", "business_type"]]
        if any(term and term in searchable for term in profile_terms):
            score += 10
            matched.append("프로필 직업 또는 업종 키워드가 공고 내용에 포함됩니다 (+10).")
        if not end:
            checks.append("마감일이 명확하지 않아 현재 접수 여부를 확인해야 합니다.")
        start = _day(program.get("start_date"))
        if start and start > today:
            checks.append(f"접수 시작일은 {start.isoformat()}이며 아직 시작 전입니다.")
        ranked.append({"program": program, "match_score": min(score, 100), "matched_conditions": matched, "checks": checks})
    # 점수가 같으면 마감일이 가까운 순, 마지막으로 UUID 순으로 고정한다.
    ranked.sort(key=lambda item: (-item["match_score"], _day(item["program"].get("end_date")) or date.max, str(item["program"]["id"])))
    return ranked, excluded


def _ai_input(selected: list[dict]) -> list[dict]:
    # 프로필 자체는 전달하지 않는다. 매칭 근거도 구체적인 개인정보 없이 표현한다.
    return [{
        "program_id": str(item["program"]["id"]),
        "title": (item["program"].get("title") or "")[:500],
        "category": (item["program"].get("category") or "")[:100],
        "matched_conditions": item["matched_conditions"],
        "checks": item["checks"],
    } for item in selected]


@router.post("/", response_model=RecommendationResponse, status_code=201)
def generate_recommendations(body: RecommendationRequest, user: CurrentUser):
    profile = get_profile(user.id)
    if profile is None:
        raise HTTPException(404, "프로필을 먼저 등록하세요. POST /profile/me를 사용하세요.")
    today = today_kst()
    # 한 건 더 읽어 후보 상한에 걸렸는지 응답에서 알린다.
    programs = list_recommendation_candidates(today, MAX_CANDIDATES + 1, source=body.source) if body.source else list_recommendation_candidates(today, MAX_CANDIDATES + 1)
    truncated = len(programs) > MAX_CANDIDATES
    programs = programs[:MAX_CANDIDATES]
    ranked, excluded = rank_programs(profile, programs, today)
    selected = [item for item in ranked if item["match_score"] >= body.min_score][:body.limit]
    warnings = [DISCLAIMER]
    if truncated:
        warnings.append("최신 미마감 공고 500건 범위에서 추천했습니다. 전체 공고를 평가한 결과는 아닙니다.")
    source = "rules"
    explanations = {}
    if selected and body.use_ai:
        try:
            explanations = explain_recommendations(_ai_input(selected))
            source = "gemini"
        except LLMError as error:
            warnings.append(f"AI 설명을 사용하지 못해 조건 기반 설명으로 생성했습니다 ({error.code}).")
    records = []
    for item in selected:
        pid = str(item["program"]["id"])
        parts = ["[조건 기반 일치 근거]", *item["matched_conditions"]]
        if pid in explanations:
            parts.extend(["[Gemini 참고 설명]", explanations[pid]])
        parts.extend(["[추가 확인이 필요한 조건]", *item["checks"], DISCLAIMER])
        records.append({"program_id": pid, "match_score": item["match_score"], "reason": "\n".join(parts)})
    saved = create_recommendations(user.id, records) if records else []
    by_id = {str(item["program"]["id"]): item["program"] for item in selected}
    # DB 반환 순서에 의존하지 않고 점수 순서로 응답한다.
    position = {record["program_id"]: index for index, record in enumerate(records)}
    saved.sort(key=lambda row: position[str(row["program_id"])])
    items = [{**row, "program": by_id[str(row["program_id"])]} for row in saved]
    return RecommendationResponse(
        items=items, candidate_count=len(programs), excluded_count=excluded,
        candidate_limit_reached=truncated, explanation_source=source, warnings=warnings,
        message="추천을 생성하고 저장했습니다." if items else "조건에 맞는 추천이 없습니다. 프로필 관심 분야와 저장된 공고를 확인하세요.",
    )


@router.get("/me", response_model=RecommendationHistoryResponse)
def history(
    user: CurrentUser,
    page: Annotated[int, Query(ge=1, le=10000)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 20,
):
    items, total = list_recommendations(user.id, page, page_size)
    return RecommendationHistoryResponse(items=items, total=total, page=page, page_size=page_size)
