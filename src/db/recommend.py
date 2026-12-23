"""인증된 사용자에게 추천을 저장하고 본인 이력만 조회한다."""

from uuid import UUID

from src.api.db_api import get_client


def create_recommendations(user_id: UUID, recommendations: list[dict]) -> list[dict]:
    if not recommendations:
        return []
    if len(recommendations) > 10:
        raise ValueError("추천은 한 번에 최대 10개 저장합니다.")
    records = []
    for item in recommendations:
        # 전달받은 user_id나 기타 필드를 그대로 저장하지 않고 필요한 값만 구성한다.
        score = item["match_score"]
        if type(score) is not int or not 0 <= score <= 100:
            raise ValueError("추천 점수 범위를 확인하세요.")
        records.append({
            "user_id": str(user_id),
            "program_id": str(UUID(str(item["program_id"]))),
            "match_score": score,
            "reason": item["reason"],
        })
    # 모두 한 요청으로 저장한다. 기존 이력은 삭제하거나 덮어쓰지 않는다.
    return get_client().table("recommendations").insert(records).execute().data


def list_recommendations(user_id: UUID, page: int = 1, page_size: int = 20):
    if not 1 <= page <= 10000 or not 1 <= page_size <= 100:
        raise ValueError("추천 이력 페이지 범위를 확인하세요.")
    start = (page - 1) * page_size
    # 서비스 키는 RLS를 우회하므로 user_id 조건을 반드시 적용한다.
    result = (
        get_client().table("recommendations")
        .select("*,program:support_programs(*)", count="exact")
        .eq("user_id", str(user_id))
        .order("created_at", desc=True).order("id")
        .range(start, start + page_size - 1).execute()
    )
    return result.data, result.count or 0
