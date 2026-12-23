"""공고 수집 요청·DB 저장값·조회 응답을 검증한다."""

from datetime import date, datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class SupportSyncRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    # 첫 실행은 적은 건수로 확인한다. 0(전체 수집)은 허용하지 않는다.
    limit: int = Field(default=20, ge=1, le=100, strict=True)
    hashtags: str | None = Field(default=None, max_length=200)


class SupportProgramRecord(BaseModel):
    model_config = ConfigDict(extra="forbid")
    # id는 DB가 생성한다. 재수집 시 기존 id를 바꾸지 않도록 입력에서 제외한다.
    source: Literal["bizinfo", "welfare_central"] = "bizinfo"
    external_id: str = Field(min_length=1, max_length=200)
    title: str = Field(min_length=1, max_length=2000)
    organization: str | None = None
    category: str | None = None
    region: str | None = None
    description: str | None = None
    eligibility: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    source_url: str | None = None
    apply_url: str | None = None


class SupportProgramResponse(BaseModel):
    id: UUID
    source: str
    external_id: str
    title: str
    organization: str | None = None
    category: str | None = None
    region: str | None = None
    description: str | None = None
    eligibility: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    source_url: str | None = None
    apply_url: str | None = None
    updated_at: datetime


class SupportListResponse(BaseModel):
    items: list[SupportProgramResponse]
    total: int
    page: int
    page_size: int


class SupportSyncResponse(BaseModel):
    received_count: int
    saved_count: int
    skipped_count: int
    duplicate_count: int
    message: str


class WelfareSyncRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    # 상세 요청까지 포함하면 목록 1회 + 서비스당 1회 호출한다.
    limit: int = Field(default=10, ge=1, le=20, strict=True)
    page: int = Field(default=1, ge=1, le=1000, strict=True)
    keyword: str | None = Field(default=None, max_length=100)


class WelfareSyncResponse(SupportSyncResponse):
    page: int
    total_count: int
    has_more: bool
    detail_failed_count: int
    warnings: list[str]
