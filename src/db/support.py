"""지원사업 공고를 조회하는 DB 함수."""

from datetime import datetime, timezone
from uuid import UUID

from src.api.db_api import get_client
from src.model.support_model import SupportProgramRecord


def list_support_programs(limit: int = 10) -> list[dict]:
    # 전체 데이터를 한 번에 가져오지 않도록 조회 개수를 제한한다.
    if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= 100:
        raise ValueError("조회 개수는 1~100 사이의 정수여야 합니다.")
    # select는 읽기만 수행한다. 공고 제목과 ID 외의 데이터는 가져오지 않는다.
    result = (
        get_client().table("support_programs")
        .select("id, title").order("updated_at", desc=True).order("id")
        .limit(limit).execute()
    )
    return result.data


def upsert_support_programs(records: list[SupportProgramRecord]) -> int:
    # 빈 수집에서 DB 요청을 보내지 않는다. 한 요청을 최대 100건으로 제한한다.
    if not records:
        return 0
    if len(records) > 100:
        raise ValueError("한 번에 최대 100개 공고를 저장할 수 있습니다.")
    now = datetime.now(timezone.utc).isoformat()
    payload = [{**record.model_dump(mode="json"), "updated_at": now} for record in records]
    # 같은 출처·공고 ID이면 갱신하고 없으면 삽입한다. id는 입력하지 않는다.
    # 기존 공고 UUID가 유지되어 즐겨찾기와 추천 관계도 유지된다.
    rows = get_client().table("support_programs").upsert(
        payload, on_conflict="source,external_id",
    ).execute().data
    return len(rows)


def _literal_keyword(value: str) -> str:
    # LIKE 문법의 %와 _가 사용자의 검색어에서 와일드카드로 작동하지 않게 한다.
    return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


def search_support_programs(page=1, page_size=20, keyword=None, category=None, region=None, source=None):
    if not 1 <= page <= 10000 or not 1 <= page_size <= 100:
        raise ValueError("페이지 범위를 확인하세요.")
    query = get_client().table("support_programs").select("*", count="exact")
    if source:
        if source not in {"bizinfo", "welfare_central"}: raise ValueError("자료 출처를 확인하세요.")
        query = query.eq("source", source)
    if keyword and keyword.strip():
        query = query.ilike("title", f"%{_literal_keyword(keyword.strip())}%")
    if category and category.strip():
        query = query.eq("category", category.strip())
    if region and region.strip():
        # 지역은 쉼표로 구분된 원본 지역 태그 안에서 찾는다. 자격 판정은 아니다.
        query = query.like("region", f"%{_literal_keyword(region.strip())}%")
    start = (page - 1) * page_size
    result = query.order("updated_at", desc=True).order("id").range(start, start + page_size - 1).execute()
    return result.data, result.count or 0


def get_support_program(program_id: UUID) -> dict | None:
    rows = get_client().table("support_programs").select("*").eq("id", str(program_id)).limit(1).execute().data
    return rows[0] if rows else None


def list_recommendation_candidates(today, limit: int = 501, source=None) -> list[dict]:
    # 미마감 또는 마감일 미상의 공고를 최신 수집 순으로 제한하여 가져온다.
    # 지역과 키워드 관련도는 app/recommend_app.py에서 비교한다.
    if not 1 <= limit <= 501:
        raise ValueError("추천 후보 조회 범위를 확인하세요.")
    query = get_client().table("support_programs").select("*")
    if source:
        if source not in {"bizinfo", "welfare_central"}: raise ValueError("자료 출처를 확인하세요.")
        query = query.eq("source", source)
    result = query.or_(f"end_date.is.null,end_date.gte.{today.isoformat()}").order("updated_at", desc=True).order("id").limit(limit).execute()
    return result.data
