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

    # 아래 데이터는 이 테스트 프로세스의 메모리에만 저장된다.
    profile = None
    records = []

    @app.middleware("http")
    async def preview_only(request, call_next):
        nonlocal profile
        path = request.url.path
        if path == "/profile/me" or path.startswith("/chat/"):
            if request.headers.get("authorization") != "Bearer frontend-test-access":
                return JSONResponse(status_code=401, content={"detail": "Login required"})
            if path == "/profile/me":
                return JSONResponse(content=profile) if profile else JSONResponse(status_code=404, content={"detail":"No profile"})
            if path == "/chat/me":
                page = int(request.query_params.get("page", 1))
                return JSONResponse(content={"items":records[(page-1)*10:page*10],"total":len(records),"page":page,"page_size":10})
            if path == "/chat/" and request.method == "POST":
                from uuid import uuid4
                body = await request.json()
                proposal = {"status":"pending","profile_version":profile["updated_at"] if profile else None,"changes":[{"field":"region","previous_value":profile.get("region") if profile else None,"proposed_value":"부산","evidence":body["message"]},{"field":"interests","previous_value":profile.get("interests") if profile else None,"proposed_value":["교육"],"evidence":body["message"]}],"applied_fields":[]}
                row = {"id":str(uuid4()),"question":body["message"],"answer":"부산 지역 교육 지원사업을 함께 살펴보겠습니다. 프로필은 승인한 뒤에 저장됩니다.","created_at":"2026-12-23T00:00:00Z","profile_proposal":proposal,"sources":[{"title":"모의 교육 지원 공고","quote":"지원지역: 부산","source_url":"https://example.com/notice"}] if body.get("use_rag") else []}
                records.insert(0,row)
                return JSONResponse(status_code=201,content={**row,"chat_id":row["id"],"follow_up_questions":[],"warnings":[],"rag_status":"matched" if body.get("use_rag") else "disabled"})
            if path.endswith("/profile/confirm") and request.method == "POST":
                row = next((row for row in records if row["id"] == path.split("/")[2]),None)
                if not row:
                    return JSONResponse(status_code=404,content={"detail":"No chat"})
                proposal = row["profile_proposal"]
                if proposal["status"] != "pending" or proposal["profile_version"] != (profile["updated_at"] if profile else None):
                    return JSONResponse(status_code=409,content={"detail":"Stale"})
                body = await request.json()
                profile = {**(profile or {}),**{change["field"]:change["proposed_value"] for change in proposal["changes"] if change["field"] in body["fields"]},"updated_at":"2026-12-23T01:00:00Z"}
                proposal.update(status="applied",applied_fields=body["fields"])
                return JSONResponse(content={"profile":profile,"applied_fields":body["fields"],"recommendations":{"items":[],"warnings":[],"message":"조건에 맞는 추천이 없습니다."} if body.get("run_recommendations") else None,"warnings":[],"message":"선택한 프로필 변경을 저장했습니다."})
            return JSONResponse(status_code=404,content={"detail":"Preview only"})
        if path not in {"/", "/chat", "/login", "/signup", "/auth/login", "/auth/signup", "/auth/me"} and not path.startswith("/static/"):
            return JSONResponse(status_code=404, content={"detail": "Preview only"})
        return await call_next(request)

    return app
