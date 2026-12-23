"""회원 인증 요청·응답 형식. 실제 사용자 정보는 Supabase Auth가 관리한다."""

from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, SecretStr, field_validator


class LoginModel(BaseModel):
    # 정의하지 않은 필드(관리자 권한 등)를 요청에 넣으면 거부한다.
    model_config = ConfigDict(extra="forbid")
    # 기본 이메일 형식을 확인하고 최종 유효성은 Supabase에서도 확인한다.
    email: str = Field(max_length=254, pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
    # SecretStr은 객체를 출력할 때 비밀번호를 가려 준다. 공백을 임의로 지우지 않는다.
    password: SecretStr = Field(min_length=1, max_length=256)

    @field_validator("email", mode="before")
    @classmethod
    def trim_email(cls, value):
        return value.strip() if isinstance(value, str) else value


class SignupModel(LoginModel):
    # 프로젝트의 최소 길이 정책이다. Supabase에서 더 강한 정책을 설정할 수 있다.
    password: SecretStr = Field(min_length=8, max_length=256)


class UserModel(BaseModel):
    id: UUID
    email: str | None = None


class SessionModel(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
    expires_in: int


class AuthResponse(BaseModel):
    user: UserModel
    session: SessionModel | None = None
    message: str


class CurrentUserResponse(UserModel):
    # 회원 요청 모델에는 없는 서버 계산 값이다. DB 역할 컬럼을 추가하지 않는다.
    is_admin: bool
