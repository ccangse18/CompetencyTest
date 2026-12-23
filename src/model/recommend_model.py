"""추천 생성 요청·이력 응답·AI 설명 형식을 검증한다."""

from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from src.model.support_model import SupportProgramResponse


class RecommendationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    limit: int = Field(default=5, ge=1, le=10, strict=True)
    min_score: int = Field(default=1, ge=1, le=100, strict=True)
    # false로 보내면 외부 AI 호출 없이 조건 기반으로 생성·저장한다.
    use_ai: bool = Field(default=True, strict=True)
    source: Literal["bizinfo", "welfare_central"] | None = None


class RecommendationItem(BaseModel):
    id: UUID
    user_id: UUID
    program_id: UUID
    match_score: int | None = Field(default=None, ge=0, le=100)
    reason: str | None = None
    created_at: datetime
    # 이력의 점수·이유는 생성 당시 값이고 공고 내용은 현재 저장된 값이다.
    program: SupportProgramResponse | None = None


class RecommendationResponse(BaseModel):
    items: list[RecommendationItem]
    candidate_count: int
    excluded_count: int
    candidate_limit_reached: bool
    explanation_source: Literal["rules", "gemini"]
    warnings: list[str]
    message: str


class RecommendationHistoryResponse(BaseModel):
    items: list[RecommendationItem]
    total: int
    page: int
    page_size: int


class ProgramExplanation(BaseModel):
    model_config = ConfigDict(extra="forbid")
    program_id: str
    reason: str = Field(min_length=1, max_length=600)


class ExplanationBatch(BaseModel):
    model_config = ConfigDict(extra="forbid")
    items: list[ProgramExplanation] = Field(min_length=1, max_length=10)
