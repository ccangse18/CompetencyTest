"""검증된 사용자 ID로 본인 프로필만 읽고 변경한다."""

from datetime import datetime, timezone
from uuid import UUID

from src.api.db_api import get_client


# 서버 코드가 전달할 수 있는 프로필 항목을 명시한다.
PROFILE_FIELDS = {"birth_year", "region", "occupation", "business_status", "business_type", "business_start_date", "interests"}


def _check_fields(data: dict) -> None:
    if not set(data).issubset(PROFILE_FIELDS):
        raise ValueError("허용되지 않은 프로필 항목입니다.")


def create_profile(user_id: UUID, data: dict) -> dict:
    _check_fields(data)
    # user_id는 요청 본문이 아니라 인증된 사용자에게서 가져온 값이다.
    record = {**data, "user_id": str(user_id)}
    rows = get_client().table("profiles").insert(record).execute().data
    if not rows:
        raise RuntimeError("프로필 생성 결과를 확인할 수 없습니다.")
    return rows[0]


def get_profile(user_id: UUID) -> dict | None:
    # 서비스 키는 RLS를 우회하므로 eq 조건을 반드시 넣는다.
    rows = get_client().table("profiles").select("*").eq("user_id", str(user_id)).limit(1).execute().data
    return rows[0] if rows else None


def update_profile(user_id: UUID, data: dict) -> dict | None:
    _check_fields(data)
    # created_at은 유지하고 updated_at만 UTC 현재 시각으로 바꾼다.
    record = {**data, "updated_at": datetime.now(timezone.utc).isoformat()}
    rows = get_client().table("profiles").update(record).eq("user_id", str(user_id)).execute().data
    return rows[0] if rows else None


def delete_profile(user_id: UUID) -> bool:
    # 프로필만 삭제한다. Supabase Auth 계정은 삭제하지 않는다.
    rows = get_client().table("profiles").delete().eq("user_id", str(user_id)).execute().data
    return bool(rows)


def update_profile_if_version(user_id: UUID, data: dict, expected_version: str) -> dict | None:
    # 상담 이후 다른 화면에서 수정한 프로필을 오래된 제안으로 덮어쓰지 않는다.
    _check_fields(data)
    record = {**data, "updated_at": datetime.now(timezone.utc).isoformat()}
    rows = (
        get_client().table("profiles").update(record)
        .eq("user_id", str(user_id)).eq("updated_at", expected_version).execute().data
    )
    return rows[0] if rows else None
