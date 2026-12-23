"""지원ON FastAPI 통합 진입점. 저장소 루트에서 Uvicorn으로 실행한다."""

import httpx
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from src.api.config import PROJECT_ROOT
from src.app.pages_app import router as pages_router
from postgrest.exceptions import APIError
from supabase_auth.errors import AuthRetryableError

from src.api.gov_api import GovAPIError
from src.app.admin_app import router as admin_router
from src.app.support_app import router as support_router
from src.app.auth_app import router as auth_router
from src.app.profile_app import router as profile_router
from src.app.recommend_app import router as recommend_router
from src.app.chat_app import router as chat_router
from src.app.bookmark_app import router as bookmark_router
from src.app.intake_app import router as intake_router


app = FastAPI(title="지원ON API", version="0.1.0")
app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(admin_router)
app.include_router(support_router)
app.include_router(recommend_router)
app.include_router(chat_router)
app.include_router(bookmark_router)
app.include_router(intake_router)
# HTML과 정적 파일을 API와 같은 서버에서 제공한다.
app.include_router(pages_router)
app.mount("/static", StaticFiles(directory=PROJECT_ROOT / "static"), name="static")


@app.middleware("http")
async def no_personal_data_cache(request: Request, call_next):
    response = await call_next(request)
    # 로그인 토큰과 프로필을 브라우저/중간 캐시에 저장하지 않게 한다.
    response.headers["Cache-Control"] = "no-store"
    return response


@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, error: RequestValidationError):
    # FastAPI 기본 오류의 input을 그대로 보내면 비밀번호가 포함될 수 있다.
    errors = [{"loc": item["loc"], "msg": item["msg"], "type": item["type"]} for item in error.errors()]
    return JSONResponse(status_code=422, content={"detail": errors})


async def settings_error(request: Request, error: Exception):
    return JSONResponse(status_code=503, content={"detail": "서버 설정 또는 클라이언트 초기화를 확인하세요."})


async def upstream_error(request: Request, error: Exception):
    return JSONResponse(status_code=502, content={"detail": "외부 인증/DB 요청을 처리하지 못했습니다. 잠시 후 다시 시도하세요."})


# 알려진 외부 오류를 원문 없이 응답한다. 그 밖의 예외는 일반 500으로 처리한다.
app.add_exception_handler(ValueError, settings_error)
app.add_exception_handler(RuntimeError, settings_error)
app.add_exception_handler(httpx.HTTPError, upstream_error)
app.add_exception_handler(AuthRetryableError, upstream_error)
app.add_exception_handler(APIError, upstream_error)


@app.get("/health", tags=["서버 상태"])
def health():
    # 서버 실행 여부만 확인한다. 매번 DB나 외부 API를 호출하지 않는다.
    return {"status": "ok"}


@app.exception_handler(GovAPIError)
async def gov_error(request: Request, error: GovAPIError):
    # 기업마당 키가 포함된 원본 URL·응답 대신 지정한 안내만 반환한다.
    return JSONResponse(status_code=502, content={"detail": {"code": error.code, "message": error.message}})
