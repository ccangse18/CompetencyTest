"""저장된 공고 목록·상세 API. 조회에는 로그인이 필요하지 않다."""

from typing import Annotated, Literal
from uuid import UUID

from fastapi import APIRouter, HTTPException, Query

from src.db.support import get_support_program, search_support_programs
from src.model.support_model import SupportListResponse, SupportProgramResponse


router = APIRouter(prefix="/support", tags=["지원사업 공고"])


@router.get("/", response_model=SupportListResponse)
def list_programs(
    page: Annotated[int, Query(ge=1, le=10000)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 20,
    keyword: Annotated[str | None, Query(max_length=100)] = None,
    category: Annotated[str | None, Query(max_length=100)] = None,
    region: Annotated[str | None, Query(max_length=100)] = None,
    source: Literal["bizinfo", "welfare_central"] | None = None,
):
    # DB에 저장된 공고만 읽는다. 이 API 호출이 외부 수집을 실행하지는 않는다.
    items, total = search_support_programs(page, page_size, keyword, category, region, source=source) if source else search_support_programs(page, page_size, keyword, category, region)
    return SupportListResponse(items=items, total=total, page=page, page_size=page_size)


@router.get("/{program_id}", response_model=SupportProgramResponse, responses={404: {"description": "공고 없음"}})
def detail(program_id: UUID):
    item = get_support_program(program_id)
    if item is None:
        raise HTTPException(404, "해당 지원사업 공고가 없습니다.")
    return item
