"""프로필 입력과 응답 검증. SQL 스키마의 컬럼에 맞춘 모델이다."""

from datetime import date, datetime
from typing import Annotated
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator, model_validator


# 문자열 앞뒤 공백을 없애고 길이를 제한한다. null은 미입력/초기화를 뜻한다.
ProfileText = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]


class ProfileCreateModel(BaseModel):
    model_config = ConfigDict(extra="forbid")
    # user_id와 생성일은 서버가 정하므로 사용자가 입력할 수 없다.
    birth_year: int | None = Field(default=None, strict=True, ge=1900)
    region: ProfileText | None = None
    occupation: ProfileText | None = None
    business_status: ProfileText | None = None
    business_type: ProfileText | None = None
    business_start_date: date | None = None
    interests: list[ProfileText] | None = Field(default=None, max_length=20)

    @field_validator("birth_year")
    @classmethod
    def check_birth_year(cls, value):
        if value is not None and value > date.today().year:
            raise ValueError("출생연도는 올해보다 클 수 없습니다.")
        return value

    @field_validator("business_start_date")
    @classmethod
    def check_business_date(cls, value):
        if value is not None and value > date.today():
            raise ValueError("사업 시작일은 미래 날짜일 수 없습니다.")
        return value


class ProfileUpdateModel(ProfileCreateModel):
    @model_validator(mode="after")
    def require_changes(self):
        # PATCH에서 {}를 보내는 실수를 막는다. null을 보낸 경우는 초기화로 허용한다.
        if not self.model_fields_set:
            raise ValueError("수정할 항목을 하나 이상 입력하세요.")
        return self


class ProfileResponse(BaseModel):
    user_id: UUID
    birth_year: int | None = None
    region: str | None = None
    occupation: str | None = None
    business_status: str | None = None
    business_type: str | None = None
    business_start_date: date | None = None
    interests: list[str] | None = None
    created_at: datetime
    updated_at: datetime
