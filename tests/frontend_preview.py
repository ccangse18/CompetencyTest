"""브라우저 확인 전용 로컬 테스트 서버. 실제 Supabase를 호출하지 않는다."""

import time
import os
from types import SimpleNamespace

from fastapi.responses import JSONResponse
from supabase_auth.errors import AuthApiError


def create_preview_app():
    from src.api import auth_api
    from src.app.main import app

    # 검증 전용 프로세스의 합성 운영자 UUID. 실제 .env는 수정하지 않는다.
    os.environ["ADMIN_USER_IDS"] = "11111111-1111-4111-8111-111111111111"

    def user(email="frontend@example.test"):
        return SimpleNamespace(id="99999999-9999-4999-8999-999999999999" if email.startswith("member") else "11111111-1111-4111-8111-111111111111", email=email)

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
    recommendations = []
    bookmarks = {}
    program_id = "22222222-2222-4222-8222-222222222222"
    program = {"id":program_id,"title":"부산 교육 지원 모의 공고","region":"부산","category":"교육","organization":"모의 기관","start_date":"2026-12-01","end_date":None,"eligibility":"부산 지역 예비창업자 (모의 자료)","description":"교육과 상담을 지원합니다. <script>실행되지 않는 텍스트</script>","source":"bizinfo","updated_at":"2026-12-23T00:00:00Z","source_url":"https://example.com/notice","apply_url":"javascript:alert(1)"}


    welfare_id = "55555555-5555-4555-8555-555555555555"
    welfare = {**program,"id":welfare_id,"source":"welfare_central","title":"다문화 가족 생활·교육 지원 (모의 자료)","region":"전국","category":"생활지원, 교육","eligibility":"지원대상과 선정기준을 공식 기관에 확인하세요. (모의 자료)","description":"생활·교육 지원 안내 (모의 자료)","organization":"모의 복지 기관","source_url":"https://www.bokjiro.go.kr/","start_date":None,"end_date":None}
    all_programs = {program_id:program,welfare_id:welfare}

    @app.middleware("http")
    async def preview_only(request, call_next):
        nonlocal profile
        path = request.url.path
        if path.startswith("/intake/"):
            if request.headers.get("authorization") != "Bearer frontend-test-access":
                return JSONResponse(status_code=401,content={"detail":"Login required"})
            from src.model.intake_model import definitions, pending_questions, display_value, LABELS
            if path == "/intake/me":
                return JSONResponse(content={"profile":profile,"profile_version":profile.get("updated_at") if profile else None,"definitions":definitions(),"questions":pending_questions(profile)})
            if path == "/intake/review":
                from uuid import uuid4
                body = await request.json()
                if not body.get("confirm_review"):
                    return JSONResponse(status_code=422,content={"detail":"Confirm required"})
                proposal = {"status":"pending","profile_version":profile.get("updated_at") if profile else None,"changes":[{"field":field,"previous_value":(profile or {}).get(field),"proposed_value":value,"evidence":"사용자가 선택: "+display_value(field,value)} for field,value in body["answers"].items()],"applied_fields":[]}
                row = {"id":str(uuid4()),"question":"질문형 상담 답변 검토","answer":"선택한 답변을 승인한 뒤 프로필에 저장합니다.","profile_proposal":proposal,"sources":[],"created_at":"2026-12-23T00:00:00Z"}
                records.insert(0,row)
                return JSONResponse(status_code=201,content={**row,"chat_id":row["id"],"follow_up_questions":[],"warnings":[],"rag_status":"disabled"})
            return JSONResponse(status_code=404,content={"detail":"Preview only"})
        if path.startswith("/admin/"):
            if request.headers.get("authorization") != "Bearer frontend-test-access":
                return JSONResponse(status_code=401,content={"detail":"Login required"})
            if signed_in_user.id != "11111111-1111-4111-8111-111111111111":
                return JSONResponse(status_code=403,content={"detail":"Operator required"})
            if path == "/admin/workspace":
                return await call_next(request)
            body = await request.json()
            if path == "/admin/welfare-programs/sync":
                return JSONResponse(content={"received_count":3,"saved_count":2,"skipped_count":0,"duplicate_count":0,"page":body.get("page",1),"total_count":21,"has_more":True,"detail_failed_count":1,"warnings":["모의 자료: 상세 실패 1건은 저장에서 제외했습니다."],"message":"수집 완료"})
            if path == "/admin/support-programs/sync":
                return JSONResponse(content={"received_count":3,"saved_count":3,"skipped_count":0,"duplicate_count":0,"message":"수집 완료"})
            if path == "/admin/support-documents/index":
                return JSONResponse(content={"indexed_programs":1,"indexed_chunks":2,"skipped_programs":0,"truncated_programs":0,"failed_programs":[],"message":"색인 완료"})
            return JSONResponse(status_code=404,content={"detail":"Preview only"})
        if path.startswith("/bookmark/"):
            if request.headers.get("authorization") != "Bearer frontend-test-access":
                return JSONResponse(status_code=401,content={"detail":"Login required"})
            if path == "/bookmark/me":
                page = int(request.query_params.get("page",1))
                items = list(bookmarks.values())
                return JSONResponse(content={"items":items[(page-1)*10:page*10],"total":len(items),"page":page,"page_size":10})
            pid = path.split("/")[-1]
            if request.method == "PUT":
                if pid not in all_programs:
                    return JSONResponse(status_code=404,content={"detail":"No program"})
                bookmarks[pid] = {"id":"44444444-4444-4444-8444-444444444444","program_id":pid,"program":all_programs[pid],"created_at":"2026-12-23T00:00:00Z"}
            elif request.method == "DELETE":
                bookmarks.pop(pid,None)
            return JSONResponse(content={"program_id":pid,"saved":pid in bookmarks})
        if path.startswith("/support/"):
            if path == "/support/":
                source = request.query_params.get("source")
                keyword = request.query_params.get("keyword", "")
                items = [item for item in all_programs.values() if (not source or item["source"] == source) and keyword in item["title"]]
                page = int(request.query_params.get("page",1))
                return JSONResponse(content={"items":items[(page-1)*10:page*10],"total":len(items),"page":page,"page_size":10})
            item = all_programs.get(path.split("/")[-1])
            return JSONResponse(content=item) if item else JSONResponse(status_code=404,content={"detail":"No program"})
        if path.startswith("/recommend/"):
            if request.headers.get("authorization") != "Bearer frontend-test-access":
                return JSONResponse(status_code=401,content={"detail":"Login required"})
            if path == "/recommend/me":
                page = int(request.query_params.get("page",1))
                return JSONResponse(content={"items":recommendations[(page-1)*10:page*10],"total":len(recommendations),"page":page,"page_size":10})
            if path == "/recommend/" and request.method == "POST":
                if profile is None:
                    return JSONResponse(status_code=404,content={"detail":"No profile"})
                from uuid import uuid4
                body = await request.json()
                item = {"id":str(uuid4()),"program_id":welfare_id if body.get("source")=="welfare_central" else program_id,"program":welfare if body.get("source")=="welfare_central" else program,"match_score":55,"reason":"지역과 관심 분야가 관련됩니다. 최종 자격은 공식 공고를 확인하세요.","created_at":"2026-12-23T00:00:00Z"}
                recommendations.insert(0,item)
                return JSONResponse(status_code=201,content={"items":[item],"candidate_count":5,"excluded_count":1,"candidate_limit_reached":False,"explanation_source":"gemini" if body.get("use_ai") else "rules","warnings":["추천 점수는 선정 확률이 아닙니다."],"message":"추천을 생성하고 저장했습니다."})
            return JSONResponse(status_code=404,content={"detail":"Preview only"})
        if path == "/profile/me" or path.startswith("/chat/"):
            if request.headers.get("authorization") != "Bearer frontend-test-access":
                return JSONResponse(status_code=401, content={"detail": "Login required"})
            if path == "/profile/me":
                if request.method == "DELETE":
                    from fastapi import Response
                    profile = None
                    return Response(status_code=204)
                if request.method == "PUT":
                    body = await request.json()
                    if body["profile_version"] != ((profile or {}).get("updated_at")):
                        return JSONResponse(status_code=409,content={"detail":"Conflict"})
                    from datetime import datetime, timezone
                    profile = {**(profile or {}),**body["changes"],"updated_at":datetime.now(timezone.utc).isoformat(),"user_id":signed_in_user.id}
                return JSONResponse(content=profile) if profile else JSONResponse(status_code=404, content={"detail":"No profile"})
            if path.startswith("/chat/") and request.method == "DELETE":
                from fastapi import Response
                records[:] = [row for row in records if row["id"] != path.split("/")[-1]]
                return Response(status_code=204)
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
        if not path.startswith("/programs/") and path not in {"/", "/profile", "/admin", "/programs", "/bookmarks", "/recommendations", "/chat", "/login", "/signup", "/auth/login", "/auth/signup", "/auth/me"} and not path.startswith("/static/"):
            return JSONResponse(status_code=404, content={"detail": "Preview only"})
        return await call_next(request)

    return app
