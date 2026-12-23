"""검증된 로그인 사용자 본인의 관심 공고만 관리한다."""
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, HTTPException, Query
from postgrest.exceptions import APIError
from src.app.auth_app import CurrentUser
from src.db import bookmark as db
from src.db.support import get_support_program
from src.model.bookmark_model import BookmarkListResponse, BookmarkState

router = APIRouter(prefix="/bookmark",tags=["관심 공고"],responses={401:{"description":"로그인 필요"}})

@router.get("/me",response_model=BookmarkListResponse)
def list_mine(user: CurrentUser, page: Annotated[int,Query(ge=1,le=10000)]=1, page_size: Annotated[int,Query(ge=1,le=100)]=20):
    items,total = db.list_bookmarks(user.id,page,page_size)
    return BookmarkListResponse(items=items,total=total,page=page,page_size=page_size)

@router.get("/{program_id}",response_model=BookmarkState)
def state(program_id: UUID,user: CurrentUser):
    return BookmarkState(program_id=program_id,saved=db.get_bookmark(user.id,program_id) is not None)

@router.put("/{program_id}",response_model=BookmarkState)
def save(program_id: UUID,user: CurrentUser):
    if get_support_program(program_id) is None:
        raise HTTPException(404,"해당 공고가 없습니다.")
    try:
        db.save_bookmark(user.id,program_id)
    except APIError as error:
        if error.code == "23503":
            raise HTTPException(409,"공고 또는 계정 상태가 변경되었습니다. 새로고침하세요.") from None
        raise
    return BookmarkState(program_id=program_id,saved=True)

@router.delete("/{program_id}",response_model=BookmarkState)
def remove(program_id: UUID,user: CurrentUser):
    db.delete_bookmark(user.id,program_id)
    return BookmarkState(program_id=program_id,saved=False)
