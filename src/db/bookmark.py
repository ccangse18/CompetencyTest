"""서비스 키는 RLS를 우회하므로 모든 작업에 본인 user_id 조건을 넣는다."""
from uuid import UUID
from postgrest.exceptions import APIError
from src.api.db_api import get_client

def get_bookmark(user_id: UUID, program_id: UUID):
    rows = get_client().table("bookmarks").select("id").eq("user_id", str(user_id)).eq("program_id", str(program_id)).limit(1).execute().data
    return rows[0] if rows else None

def save_bookmark(user_id: UUID, program_id: UUID):
    try:
        # UNIQUE(user_id, program_id)로 동시 요청도 중복 저장되지 않는다.
        get_client().table("bookmarks").insert({"user_id":str(user_id), "program_id":str(program_id)}).execute()
    except APIError as error:
        if error.code != "23505":
            raise
        # 중복 오류일 때만 본인 기록이 실제 존재하는지 확인한다.
        if get_bookmark(user_id, program_id) is None:
            raise

def delete_bookmark(user_id: UUID, program_id: UUID):
    # 이미 해제한 항목도 같은 결과를 반환하는 멱등 삭제다.
    get_client().table("bookmarks").delete().eq("user_id", str(user_id)).eq("program_id", str(program_id)).execute()

def list_bookmarks(user_id: UUID, page=1, page_size=20):
    if not 1 <= page <= 10000 or not 1 <= page_size <= 100:
        raise ValueError("페이지 범위를 확인하세요.")
    start = (page-1)*page_size
    result = get_client().table("bookmarks").select("*,program:support_programs(*)",count="exact").eq("user_id",str(user_id)).order("created_at",desc=True).order("id").range(start,start+page_size-1).execute()
    return result.data, result.count or 0
