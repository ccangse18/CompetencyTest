"""프로젝트의 환경 설정을 읽고 확인하는 모듈."""

import os
from pathlib import Path
from uuid import UUID
from urllib.parse import urlsplit

from dotenv import load_dotenv


# __file__은 현재 파일(config.py)의 경로다.
# parents[0]은 api, [1]은 src, [2]는 프로젝트 최상위 폴더다.
# 이렇게 경로를 지정하면 다른 폴더에서 실행해도 같은 .env를 읽는다.
PROJECT_ROOT = Path(__file__).resolve().parents[2]
ENV_FILE = PROJECT_ROOT / ".env"

# .env의 KEY=VALUE를 환경변수로 불러온다.
# override=False: 배포 서버나 터미널에 이미 설정된 값은 덮어쓰지 않는다.
load_dotenv(dotenv_path=ENV_FILE, override=False, encoding="utf-8")


def get_required_env(name: str) -> str:
    # os.getenv()는 이름에 해당하는 환경변수를 읽는다.
    # 값이 없으면 빈 문자열로 처리하고, strip()으로 앞뒤 공백을 제거한다.
    value = os.getenv(name, "").strip()
    if not value:
        # 실제 키 값은 오류 메시지에 넣지 않고 변수 이름만 안내한다.
        raise ValueError(f"{name} 설정이 필요합니다. 프로젝트 루트의 .env 또는 시스템 환경변수를 확인하세요.")
    return value


def get_supabase_settings(key_name: str = "SUPABASE_SERVICE_ROLE_KEY") -> tuple[str, str]:
    # 필요한 시점에 검사하므로 DB를 쓰지 않는 다른 모듈까지 막지 않는다.
    url = get_required_env("SUPABASE_URL")
    key = get_required_env(key_name)

    # 주소를 구성 요소로 나눠 검사한다. 잘못된 주소 자체는 출력하지 않는다.
    try:
        parts = urlsplit(url)
        port = parts.port
        local_host = parts.hostname in {"localhost", "127.0.0.1", "::1"}
        valid_scheme = parts.scheme == "https" or (parts.scheme == "http" and local_host)
        valid = (
            valid_scheme
            and bool(parts.hostname)
            and parts.username is None
            and parts.password is None
            and parts.path in {"", "/"}
            and not parts.query
            and not parts.fragment
            and not any(char.isspace() for char in url)
            and (port is None or 1 <= port <= 65535)
        )
    except ValueError:
        valid = False

    if not valid:
        raise ValueError("SUPABASE_URL은 HTTPS 프로젝트 주소여야 합니다. 로컬 개발 주소만 HTTP를 허용합니다.")

    # 두 값을 묶어서 반환한다. 비밀키가 있으므로 이 반환값은 출력하지 않는다.
    return url.rstrip("/"), key


def get_auth_settings() -> tuple[str, str]:
    # 로그인용 키는 서버 DB 전용 키와 구분한다.
    # Supabase의 새 Publishable key 또는 기존 anon key를 이 변수에 넣는다.
    url, key = get_supabase_settings("SUPABASE_PUBLISHABLE_KEY")
    if key.startswith("sb_secret_") or key == os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip():
        raise ValueError("SUPABASE_PUBLISHABLE_KEY에는 서버 전용 키를 사용할 수 없습니다.")
    return url, key


def get_admin_user_ids() -> frozenset[UUID]:
    """서버가 관리하는 운영자 목록. 비어 있으면 누구에게도 권한을 주지 않는다."""
    raw = os.getenv("ADMIN_USER_IDS", "").strip()
    if not raw:
        return frozenset()
    try:
        # 일부 잘못된 항목만 무시하면 설정 실수를 놓치므로 전체를 거부한다.
        return frozenset(UUID(item.strip()) for item in raw.split(","))
    except (ValueError, AttributeError):
        raise ValueError("ADMIN_USER_IDS에는 쉼표로 구분한 계정 UUID를 입력하세요.") from None


def is_admin_user(user_id) -> bool:
    # 잘못된 운영자 설정이 일반 회원의 /auth/me까지 중단시키지 않게 한다.
    try:
        return UUID(str(user_id)) in get_admin_user_ids()
    except ValueError:
        return False
