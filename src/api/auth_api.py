"""Supabase Auth에 회원 인증을 요청한다. 비밀번호를 DB에 직접 저장하지 않는다."""

from supabase import Client, ClientOptions, create_client

from src.api.config import get_auth_settings


def get_auth_client() -> Client:
    # 사용자마다 새로운 클라이언트로 로그인 상태가 섞이지 않게 한다.
    url, key = get_auth_settings()
    return create_client(url, key, options=ClientOptions(
        persist_session=False, auto_refresh_token=False,
    ))


def sign_up(email: str, password: str):
    # 이메일 확인 설정이 켜져 있으면 가입 후 session이 없을 수 있다.
    return get_auth_client().auth.sign_up({"email": email, "password": password})


def sign_in(email: str, password: str):
    return get_auth_client().auth.sign_in_with_password({"email": email, "password": password})


def get_user(access_token: str):
    # 토큰의 내용을 단순 해석하는 대신 Supabase 서버에서 유효성을 검증한다.
    response = get_auth_client().auth.get_user(access_token)
    return response.user if response else None
