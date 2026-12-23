"""관심 공고 목록과 저장 상태 응답. 사용자 ID는 인증 정보에서만 받는다."""
from datetime import datetime
from uuid import UUID
from pydantic import BaseModel
from src.model.support_model import SupportProgramResponse

class BookmarkItem(BaseModel):
    id: UUID
    program_id: UUID
    created_at: datetime
    program: SupportProgramResponse | None = None

class BookmarkListResponse(BaseModel):
    items: list[BookmarkItem]
    total: int
    page: int
    page_size: int

class BookmarkState(BaseModel):
    program_id: UUID
    saved: bool
