"""관리자만 실행할 수 있는 공고 수집 API."""

from hmac import compare_digest
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import APIKeyHeader

from src.api.config import get_required_env
from src.api.gov_api import fetch_support_programs, normalize_programs
from src.app.auth_app import CurrentUser
from src.db.support import upsert_support_programs
from src.model.support_model import SupportSyncRequest, SupportSyncResponse


router = APIRouter(prefix="/admin", tags=["관리자 공고 수집"], responses={
    401: {"description": "로그인 필요"}, 403: {"description": "관리자 키 불일치"},
    502: {"description": "기업마당 또는 DB 요청 실패"}, 503: {"description": "필수 환경변수 미설정"},
})
admin_key_header = APIKeyHeader(name="X-Admin-Key", scheme_name="AdminKey", auto_error=False)


def require_admin(user: CurrentUser, key: Annotated[str | None, Depends(admin_key_header)]):
    # 로그인만으로는 관리자가 아니다. 서버의 별도 관리 키도 일치해야 한다.
    # 일반 사용자 메타데이터나 프로필로 관리자 권한을 판단하지 않는다.
    expected = get_required_env("ADMIN_API_KEY")
    if not key or not compare_digest(key.encode("utf-8"), expected.encode("utf-8")):
        raise HTTPException(403, "올바른 관리자 키가 필요합니다.")
    return user


@router.post("/support-programs/sync", response_model=SupportSyncResponse, dependencies=[Depends(require_admin)])
def sync_support_programs(body: SupportSyncRequest):
    # 1) 외부 공고 조회 → 2) 필드 변환·중복 정리 → 3) DB upsert 순서다.
    rows = fetch_support_programs(body.limit, body.hashtags)
    records, skipped, duplicates = normalize_programs(rows)
    saved = upsert_support_programs(records)
    return SupportSyncResponse(
        received_count=len(rows), saved_count=saved,
        skipped_count=skipped, duplicate_count=duplicates,
        message="수집·저장을 완료했습니다. saved_count는 신규 및 갱신 공고를 합한 수입니다.",
    )
