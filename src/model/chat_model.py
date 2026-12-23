"""상담 요청·AI 제안·사용자 확인 응답 모델."""

from datetime import datetime
from typing import Annotated, Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, StrictInt, StringConstraints, field_validator

from src.model.profile_model import ProfileResponse
from src.model.document_model import AIQuote, CitationSource
from src.model.recommend_model import RecommendationResponse


ProfileField = Literal["birth_year", "region", "occupation", "business_status", "business_type", "business_start_date", "interests", "household_size", "children_count", "housing_type", "household_income_band", "asset_band", "receiving_supports"]
ProfileValue = str | StrictInt | list[str] | None
ShortText = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=2000)]


class ChatRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    message: ShortText
    # false이면 공고 검색 없이 기존 프로필 보완 상담만 한다.
    use_rag: bool = Field(default=True, strict=True)


class AIProfileUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    field: ProfileField
    value: ProfileValue
    # 현재 사용자 메시지에 실제로 있는 문구만 근거로 인정한다.
    evidence: str = Field(min_length=1, max_length=500)


class ChatAIDraft(BaseModel):
    model_config = ConfigDict(extra="forbid")
    answer: ShortText
    follow_up_questions: list[ShortText] = Field(max_length=3)
    profile_updates: list[AIProfileUpdate] = Field(max_length=20)
    citations: list[AIQuote] = Field(default_factory=list, max_length=15)


class ProfileChange(BaseModel):
    model_config = ConfigDict(extra="forbid")
    field: ProfileField
    previous_value: ProfileValue
    proposed_value: ProfileValue
    evidence: str


class ProfileProposal(BaseModel):
    model_config = ConfigDict(extra="forbid")
    status: Literal["pending", "applied"] = "pending"
    # null이면 제안을 만들 당시 프로필이 없었다는 뜻이다.
    profile_version: str | None
    changes: list[ProfileChange] = Field(min_length=1, max_length=20)
    applied_fields: list[ProfileField] = Field(default_factory=list)


class ChatResponse(BaseModel):
    chat_id: UUID
    answer: str
    follow_up_questions: list[str]
    profile_proposal: ProfileProposal | None
    warnings: list[str]
    next_action: str
    sources: list[CitationSource] = Field(default_factory=list)
    rag_status: Literal["disabled", "matched", "no_match", "unavailable", "unverified"] = "disabled"


class ChatHistoryItem(BaseModel):
    id: UUID
    question: str
    answer: str
    created_at: datetime
    profile_proposal: ProfileProposal | None = None
    sources: list[CitationSource] = Field(default_factory=list)


class ChatHistoryResponse(BaseModel):
    items: list[ChatHistoryItem]
    total: int
    page: int
    page_size: int


class ProfileConfirmRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    confirm: bool = Field(strict=True)
    # null이면 표시된 변경안을 전부 승인한다. 일부만 승인하려면 필드명을 선택한다.
    fields: list[ProfileField] | None = Field(default=None, min_length=1, max_length=20)
    run_recommendations: bool = Field(default=False, strict=True)
    recommendation_limit: int = Field(default=5, ge=1, le=10, strict=True)

    @field_validator("confirm")
    @classmethod
    def must_confirm(cls, value):
        if not value:
            raise ValueError("변경 내용을 확인하고 confirm을 true로 입력하세요.")
        return value

    @field_validator("fields")
    @classmethod
    def unique_fields(cls, value):
        if value is not None and len(value) != len(set(value)):
            raise ValueError("승인할 필드 이름이 중복되었습니다.")
        return value


class ProfileConfirmResponse(BaseModel):
    profile: ProfileResponse
    applied_fields: list[ProfileField]
    recommendations: RecommendationResponse | None = None
    warnings: list[str]
    message: str
