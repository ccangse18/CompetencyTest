"""테이블별 DB 함수에서 사용할 Supabase 클라이언트를 생성한다."""

from supabase import Client, ClientOptions, create_client

from src.api.config import get_supabase_settings


def get_client() -> Client:
    # config.py에서 검증한 프로젝트 주소와 서버 전용 키를 받는다.
    # 설정 누락은 ValueError로 전달되어 어떤 변수 문제인지 알 수 있다.
    url, key = get_supabase_settings()

    try:
        # Client는 Supabase에 요청을 보내는 도구다.
        # 서버 DB 전용이므로 로그인 세션 저장과 자동 토큰 갱신은 사용하지 않는다.
        # 호출마다 새 객체를 만들어 사용자 로그인 상태를 공유하지 않도록 한다.
        return create_client(
            url,
            key,
            options=ClientOptions(
                persist_session=False,
                auto_refresh_token=False,
            ),
        )
    except Exception:
        # SDK 오류에는 연결 정보가 섞일 수 있어 외부로는 일반 메시지만 전달한다.
        # from None은 원래 오류 내용을 이어서 출력하지 않도록 한다.
        raise RuntimeError("Supabase 클라이언트를 생성하지 못했습니다. 서버 설정과 설치 패키지를 확인하세요.") from None


# 사용 예시 (이 파일에서는 실행하지 않는다):
# from src.api.db_api import get_client
# client = get_client()
# result = client.table("support_programs").select("id, title").limit(1).execute()
# 위와 같은 테이블 조회·저장 코드는 src/db/에 작성한다.
# get_client()가 성공해도 실제 키 유효성이나 테이블 존재까지 확인한 것은 아니다.
# 서버 전용 키는 RLS를 우회하므로 app에서 사용자·관리자 권한을 확인해야 한다.
# 회원 로그인은 별도 auth_api.py에서 처리하며 이 클라이언트로 로그인하지 않는다.
