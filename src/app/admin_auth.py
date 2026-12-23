"""서버에서 검증한 로그인 계정 UUID로 운영자 권한을 확인한다."""
from fastapi import HTTPException
from uuid import UUID
from src.api.config import get_admin_user_ids
from src.app.auth_app import CurrentUser


def require_admin(user: CurrentUser):
    try:
        allowed = get_admin_user_ids()
    except ValueError:
        raise HTTPException(503, "운영자 계정 설정을 확인하세요.") from None
    # 이메일, user_metadata, 요청 헤더의 역할, 과거 관리자 키는 신뢰하지 않는다.
    if UUID(str(user.id)) not in allowed:
        raise HTTPException(403, "등록된 운영자 계정만 사용할 수 있습니다.")
    return user
