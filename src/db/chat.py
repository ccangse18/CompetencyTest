"""로그인 사용자별 상담 기록과 프로필 변경안을 저장한다."""

from uuid import UUID

from src.api.db_api import get_client


def create_chat(user_id: UUID, question: str, answer: str, proposal: dict | None, sources: list[dict] | None = None) -> dict:
    record = {"user_id": str(user_id), "question": question, "answer": answer, "profile_proposal": proposal, "sources": sources or []}
    rows = get_client().table("chat_history").insert(record).execute().data
    if not rows:
        raise RuntimeError("상담 저장 결과를 확인할 수 없습니다.")
    return rows[0]


def recent_chats(user_id: UUID, limit: int = 6) -> list[dict]:
    if not 1 <= limit <= 10:
        raise ValueError("상담 문맥 조회 범위를 확인하세요.")
    rows = (
        get_client().table("chat_history").select("question,answer")
        .eq("user_id", str(user_id)).order("created_at", desc=True).order("id", desc=True)
        .limit(limit).execute().data
    )
    # DB에서는 최신 것부터 가져오고 AI에는 오래된 순서로 전달한다.
    return list(reversed(rows))


def get_chat(user_id: UUID, chat_id: UUID) -> dict | None:
    rows = (
        get_client().table("chat_history").select("*")
        .eq("user_id", str(user_id)).eq("id", str(chat_id)).limit(1).execute().data
    )
    return rows[0] if rows else None


def list_chats(user_id: UUID, page: int = 1, page_size: int = 20):
    if not 1 <= page <= 10000 or not 1 <= page_size <= 100:
        raise ValueError("상담 이력 페이지 범위를 확인하세요.")
    start = (page - 1) * page_size
    result = (
        get_client().table("chat_history")
        .select("id,question,answer,created_at,profile_proposal,sources", count="exact")
        .eq("user_id", str(user_id)).order("created_at", desc=True).order("id")
        .range(start, start + page_size - 1).execute()
    )
    return result.data, result.count or 0


def mark_proposal_applied(user_id: UUID, chat_id: UUID, proposal: dict) -> bool:
    rows = (
        get_client().table("chat_history").update({"profile_proposal": {**proposal, "status": "applied"}})
        .eq("user_id", str(user_id)).eq("id", str(chat_id)).execute().data
    )
    return bool(rows)


def delete_chat(user_id: UUID, chat_id: UUID) -> bool:
    # 기록을 삭제해도 이미 승인된 프로필이나 추천 이력은 되돌리지 않는다.
    rows = get_client().table("chat_history").delete().eq("user_id", str(user_id)).eq("id", str(chat_id)).execute().data
    return bool(rows)
