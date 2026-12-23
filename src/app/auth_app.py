"""회원 인증 HTTP API와 다른 기능에서 재사용할 Bearer 인증."""

from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from supabase_auth.errors import AuthApiError

from src.api import auth_api
from src.api.config import is_admin_user
from src.model.account_model import CurrentUserResponse
from src.model.account_model import AuthResponse, LoginModel, SessionModel, SignupModel, UserModel


router = APIRouter(prefix="/auth", tags=["회원 인증"], responses={
    400: {"description": "가입 입력 또는 인증 서비스 설정 확인 필요"},
    401: {"description": "로그인 또는 토큰 검증 실패"},
    429: {"description": "인증 또는 메일 발송 요청 제한"},
    502: {"description": "외부 인증 서비스 오류"},
    503: {"description": "서버 환경 설정 오류"},
})
# Swagger의 Authorize에 로그인 응답의 access_token을 넣을 수 있게 한다.
bearer = HTTPBearer(auto_error=False)


def _auth_error(error: AuthApiError, *, verifying: bool = False) -> HTTPException:
    # 원래 오류 메시지 대신 문서화된 코드만 사용한다. 개인정보는 응답하지 않는다.
    # code가 없는 예전 SDK 응답이나 모르는 코드는 일반 안내로 처리한다.
    messages = {
        "email_address_invalid": "Supabase에서 이메일 주소를 유효하지 않은 것으로 판단했습니다. 실제 수신 가능한 주소인지 확인하세요.",
        "email_address_not_authorized": "Supabase 기본 메일 서비스가 이 주소로 발송을 허용하지 않습니다. 프로젝트 조직 멤버 이메일로 테스트하거나 사용자 지정 SMTP를 설정하세요.",
        "weak_password": "비밀번호가 Supabase 프로젝트의 보안 정책을 충족하지 않습니다. 설정된 길이와 문자 조건을 확인하세요.",
        "signup_disabled": "Supabase 프로젝트에서 신규 회원가입이 비활성화되어 있습니다. Authentication 설정을 확인하세요.",
        "email_provider_disabled": "Supabase 프로젝트에서 이메일 로그인이 비활성화되어 있습니다. Authentication 설정을 확인하세요.",
        "captcha_failed": "가입 요청에 필요한 CAPTCHA 검증에 실패했습니다. 프로젝트 CAPTCHA 설정과 연동 여부를 확인하세요.",
        "validation_failed": "Supabase에서 가입 입력값을 거부했습니다. 입력값과 Authentication 로그를 확인하세요.",
        "over_email_send_rate_limit": "이메일 발송 제한에 도달했습니다. 잠시 후 다시 시도하거나 프로젝트 메일 발송 설정을 확인하세요.",
        "over_request_rate_limit": "인증 요청 제한에 도달했습니다. 잠시 후 다시 시도하세요.",
    }
    code = error.code
    # 토큰 검증 중에는 구체적인 계정 상태를 노출하지 않는다.
    if error.status >= 500:
        return HTTPException(502, {"code": "auth_service_unavailable", "message": "인증 서비스를 잠시 사용할 수 없습니다."})
    if error.status == 429 or code in {"over_email_send_rate_limit", "over_request_rate_limit"}:
        return HTTPException(429, {"code": code if code in messages else "auth_rate_limited", "message": messages.get(code, "인증 요청이 많습니다. 잠시 후 다시 시도하세요.")})
    if verifying or code in {"invalid_credentials", "email_not_confirmed", "bad_jwt", "session_not_found"}:
        return HTTPException(401, {"code": "authentication_failed", "message": "인증에 실패했습니다. 로그인 정보 또는 이메일 확인 상태를 확인하세요."}, headers={"WWW-Authenticate": "Bearer"})
    if code in messages:
        return HTTPException(400, {"code": code, "message": messages[code]})
    # 중복 회원 등 그 밖의 오류는 계정 존재 여부를 드러내지 않는 일반 안내다.
    return HTTPException(400, {"code": "auth_request_failed", "message": "인증 요청을 처리하지 못했습니다. Supabase Authentication 로그에서 해당 요청의 오류를 확인하세요."})


def get_current_user(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)]) -> UserModel:
    if credentials is None:
        raise HTTPException(401, "로그인이 필요합니다.", headers={"WWW-Authenticate": "Bearer"})
    try:
        user = auth_api.get_user(credentials.credentials)
    except AuthApiError as error:
        raise _auth_error(error, verifying=True) from None
    # 네트워크/설정 오류는 main.py의 공통 핸들러에서 안전한 메시지로 바꾼다.
    if user is None:
        raise HTTPException(401, "유효하지 않은 로그인입니다.", headers={"WWW-Authenticate": "Bearer"})
    return UserModel(id=UUID(user.id), email=user.email)


CurrentUser = Annotated[UserModel, Depends(get_current_user)]


def _response(result, *, signup: bool) -> AuthResponse:
    if result.user is None:
        raise HTTPException(502, "인증 결과를 확인할 수 없습니다.")
    session = None
    if result.session is not None:
        session = SessionModel(
            access_token=result.session.access_token,
            refresh_token=result.session.refresh_token,
            token_type=result.session.token_type,
            expires_in=result.session.expires_in,
        )
    elif not signup:
        raise HTTPException(502, "로그인 세션을 확인할 수 없습니다.")
    return AuthResponse(
        user=UserModel(id=UUID(result.user.id), email=result.user.email),
        session=session,
        message="이메일을 확인한 뒤 로그인하세요." if signup and session is None else "인증 요청이 완료되었습니다.",
    )


@router.post("/signup", response_model=AuthResponse, status_code=201)
def signup(body: SignupModel, response: Response):
    response.headers["Cache-Control"] = "no-store"
    try:
        # SecretStr은 실제 호출할 때만 원래 비밀번호를 꺼낸다.
        result = auth_api.sign_up(body.email, body.password.get_secret_value())
    except AuthApiError as error:
        raise _auth_error(error) from None
    return _response(result, signup=True)


@router.post("/login", response_model=AuthResponse)
def login(body: LoginModel, response: Response):
    response.headers["Cache-Control"] = "no-store"
    try:
        result = auth_api.sign_in(body.email, body.password.get_secret_value())
    except AuthApiError as error:
        raise _auth_error(error) from None
    return _response(result, signup=False)


@router.get("/me", response_model=CurrentUserResponse)
def me(user: CurrentUser):
    return CurrentUserResponse(id=user.id, email=user.email, is_admin=is_admin_user(user.id))
