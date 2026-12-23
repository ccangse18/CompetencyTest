"""브라우저 확인 전용 로컬 테스트 서버. 실제 Supabase를 호출하지 않는다."""

import time
from types import SimpleNamespace

from fastapi.responses import JSONResponse
from supabase_auth.errors import AuthApiError


def create_preview_app():
    from src.api import auth_api
    from src.app.main import app

    def user(email="frontend@example.test"):
        return SimpleNamespace(id="11111111-1111-4111-8111-111111111111", email=email)

    signed_in_user = user()
    def signin(email, password):
        nonlocal signed_in_user
        if password != "frontend-test-only":
            raise AuthApiError("not exposed", 400, "invalid_credentials")
        if email.startswith("slow"):
            time.sleep(2)
        signed_in_user = user(email)
        session = SimpleNamespace(access_token="frontend-test-access", refresh_token="do-not-save", token_type="bearer", expires_in=3600)
        return SimpleNamespace(user=signed_in_user, session=session)

    def signup(email, password):
        if email.startswith("limited"):
            raise AuthApiError("not exposed", 429, "over_email_send_rate_limit")
        return SimpleNamespace(user=user(email), session=None)

    def get_user(token):
        if token != "frontend-test-access":
            raise AuthApiError("not exposed", 403, "bad_jwt")
        return signed_in_user

    auth_api.sign_in = signin
    auth_api.sign_up = signup
    auth_api.get_user = get_user

    @app.middleware("http")
    async def preview_only(request, call_next):
        if request.url.path not in {"/", "/login", "/signup", "/auth/login", "/auth/signup", "/auth/me"} and not request.url.path.startswith("/static/"):
            return JSONResponse(status_code=404, content={"detail": "Preview only"})
        return await call_next(request)

    return app
