"""RAG 색인 입력과 검색 근거 형식을 검증한다."""

from datetime import date
from uuid import UUID
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class DocumentIndexRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    limit: int = Field(default=3, ge=1, le=10, strict=True)
    page: int = Field(default=1, ge=1, le=10000, strict=True)
    program_ids: list[UUID] | None = Field(default=None, min_length=1, max_length=10)
    force: bool = Field(default=False, strict=True)


class DocumentIndexFailure(BaseModel):
    program_id: UUID
    code: str


class DocumentIndexResponse(BaseModel):
    indexed_programs: int
    indexed_chunks: int
    skipped_programs: int
    truncated_programs: int
    failed_programs: list[DocumentIndexFailure]
    message: str


class DocumentSource(BaseModel):
    source_id: UUID
    program_id: UUID
    content: str
    title: str
    source_url: str | None = None
    similarity: float
    end_date: date | None = None


class AIQuote(BaseModel):
    model_config = ConfigDict(extra="forbid")
    source_id: str
    quote: str = Field(min_length=1, max_length=600)


class CitationSource(BaseModel):
    # 구 이력은 field가 없으므로 null로 읽는다.
    field: Literal["eligibility", "period", "description", "category", "region", "organization"] | None = None
    source_id: UUID
    program_id: UUID
    title: str
    quote: str
    source_url: str | None = None
    similarity: float
