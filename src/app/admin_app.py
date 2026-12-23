"""관리자만 실행할 수 있는 공고 수집 API."""

from hmac import compare_digest
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import APIKeyHeader
from postgrest.exceptions import APIError

from src.api.rag_api import RAGError, build_document_chunks, embed_texts, get_embedding_model
from src.db import document as document_db
from src.model.document_model import DocumentIndexRequest, DocumentIndexResponse

from src.api.welfare_api import fetch_welfare_programs
from src.model.support_model import WelfareSyncRequest, WelfareSyncResponse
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


@router.post("/support-documents/index", response_model=DocumentIndexResponse, dependencies=[Depends(require_admin)])
def index_support_documents(body: DocumentIndexRequest):
    model = get_embedding_model()
    programs = document_db.get_index_programs(body.limit, body.program_ids, body.page)
    try:
        existing = document_db.indexed_versions([str(p["id"]) for p in programs], model)
    except APIError as error:
        if error.code in {"PGRST204", "42703"}:
            raise HTTPException(503, "sql/migrations/002_rag_search.sql 전체를 Supabase SQL Editor에서 실행하세요.") from None
        raise
    indexed = chunk_count = skipped = truncated = 0
    failed = []
    for program in programs:
        pid = str(program["id"])
        if not body.force and existing.get(pid) == program["updated_at"]:
            skipped += 1
            continue
        chunks, was_truncated = build_document_chunks(program)
        if not chunks:
            skipped += 1
            continue
        try:
            vectors = embed_texts(chunks, "RETRIEVAL_DOCUMENT")
            saved = document_db.replace_documents(program, model, chunks, vectors)
        except RAGError as error:
            failed.append({"program_id": pid, "code": error.code})
            continue
        except APIError as error:
            if error.code in {"PGRST202", "PGRST204", "42703", "42883"}:
                raise HTTPException(503, "sql/migrations/002_rag_search.sql 전체를 Supabase SQL Editor에서 실행하세요.") from None
            failed.append({"program_id": pid, "code": "rag_program_changed" if error.code == "40001" else "rag_document_save_failed"})
            continue
        indexed += 1
        chunk_count += saved
        truncated += int(was_truncated)
    if failed and not indexed and not skipped:
        raise HTTPException(502, {"code": "rag_index_failed", "failed_programs": failed})
    return DocumentIndexResponse(
        indexed_programs=indexed, indexed_chunks=chunk_count, skipped_programs=skipped,
        truncated_programs=truncated, failed_programs=failed,
        message="문서 색인을 완료했습니다." if not failed else "일부 공고 색인에 실패했습니다. failed_programs를 확인하세요.",
    )


@router.post("/welfare-programs/sync", response_model=WelfareSyncResponse, dependencies=[Depends(require_admin)])
def sync_welfare_programs(body: WelfareSyncRequest):
    records, received, total, skipped, duplicates, failed = fetch_welfare_programs(body.limit, body.page, body.keyword)
    saved = upsert_support_programs(records)
    return WelfareSyncResponse(received_count=received,saved_count=saved,skipped_count=skipped,duplicate_count=duplicates,page=body.page,total_count=total,has_more=body.page*body.limit<total and body.page<1000,detail_failed_count=failed,warnings=["상세 조회 실패 건은 기존 내용을 유지하며 저장에서 제외했습니다."] if failed else [],message="중앙부처 생활·복지서비스 수집을 완료했습니다. 저장 건수는 신규 및 갱신의 합입니다.")
