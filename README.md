# 지원ON (SupportON)

AI 기반 맞춤형 정부지원사업 추천 서비스의 초기 구조다.
요구사항은 [개인실습과제 요약서](지원ON_개인실습과제_요약서.md), 기존 구조 참고는 [reference.md](reference.md)를 따른다.

## 작업 규칙
1. Backend 구현 전 backend_plan.md를 갱신한다.
2. Frontend 구현 전 frontend_plan.md를 갱신한다.
3. DB 작업은 sql/schema.sql을 먼저 작성하고 구조 변경을 최소화한다.

## 현재 범위
기본 구조·계획·초기 SQL에 이어 환경 설정과 Supabase 클라이언트 생성 코드를 구현했다.
서버·HTTP API·CRUD·인증·AI 호출은 미구현이며 실제 Supabase 연결 및 DB 적용은 수행하지 않았다.
기존 SETUP.md는 다른 실습 프로젝트 안내이므로 지원ON 실행 안내로 사용하지 않는다.

## 데이터베이스 준비
새 Supabase 프로젝트의 SQL Editor에서 sql/schema.sql을 실행한다.
적용 전 database_plan.md와 sql/README.md를 확인한다.

## 구성

```text
CompetencyTest/
├── src/
│   ├── __init__.py
│   ├── api/                    # DB·Auth·외부 API 연결 및 호출
│   │   ├── __init__.py
│   │   ├── config.py           # 환경변수 설정
│   │   ├── db_api.py           # Supabase DB 연결
│   │   ├── auth_api.py         # Supabase Auth 호출
│   │   ├── llm_api.py          # Gemini 호출
│   │   ├── gov_api.py          # 기업마당 Open API 호출
│   │   └── rag_api.py          # 임베딩 모델 호출
│   ├── app/                    # HTTP 요청·인증·기능 조합
│   │   ├── __init__.py
│   │   ├── main.py             # FastAPI 통합 진입점
│   │   ├── auth_app.py
│   │   ├── profile_app.py
│   │   ├── support_app.py
│   │   ├── recommend_app.py
│   │   ├── bookmark_app.py
│   │   ├── chat_app.py
│   │   └── admin_app.py
│   ├── db/                     # 테이블별 CRUD 및 DB 검색
│   │   ├── __init__.py
│   │   ├── profile.py
│   │   ├── support.py
│   │   ├── recommend.py
│   │   ├── bookmark.py
│   │   ├── chat.py
│   │   └── document.py
│   └── model/                  # Pydantic 요청·응답 검증
│       ├── __init__.py
│       ├── account_model.py
│       ├── profile_model.py
│       ├── support_model.py
│       ├── recommend_model.py
│       ├── bookmark_model.py
│       ├── chat_model.py
│       └── document_model.py
├── templates/                  # HTML 화면
│   ├── index.html
│   ├── signup.html
│   ├── login.html
│   ├── profile.html
│   ├── support.html
│   ├── recommend.html
│   ├── bookmarks.html
│   ├── chat.html
│   └── admin.html
├── static/
│   ├── css/style.css
│   └── js/app.js
├── sql/
│   ├── schema.sql              # 실제 테이블·제약·RLS
│   └── README.md
├── tests/
│   └── __init__.py
├── AGENTS.md
├── backend_plan.md
├── frontend_plan.md
├── database_plan.md
├── reference.md
├── 지원ON_개인실습과제_요약서.md
├── .env.example
├── .gitignore
├── requirements.txt
├── SETUP.md                    # 기존 실습 안내 (지원ON 실행 안내 아님)
└── README.md
```

- `src/api`: 연결과 외부 호출, `src/db`: 테이블별 CRUD, `src/app`: HTTP·기능 조합, `src/model`: 요청·응답 검증.
- Pydantic 모델은 테이블 생성 코드가 아니다. 실제 DB 정의는 sql/schema.sql에서 관리한다.
- 상담 예제는 chat_history 테이블에 맞추며 참고 프로젝트의 aichat 테이블을 추가하지 않는다.
- Python import는 `src.api`, `src.db`, `src.app`, `src.model`을 기준으로 한다.
- main.py 구현 후 저장소 루트에서 `python -m uvicorn src.app.main:app --reload`로 실행할 예정이다. 현재는 app 객체가 없는 기본 파일이므로 실행할 수 없다.

배포 파일과 추가 의존성은 기능 구현 단계에서 확정한다. 현재 requirements.txt와 환경 파일은 유지한다.

## 환경 설정과 DB 클라이언트

1. 프로젝트 루트의 `.env.example`을 참고해 `.env`에 `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`를 설정한다. 이미 `.env`가 있으면 필요한 항목만 확인한다.
2. `src/api/config.py`가 루트 `.env`를 읽는다. 시스템 환경변수가 우선이며 설정 변경 후에는 실행 중인 Python 프로세스를 재시작한다.
3. 이후 `src/db/` 모듈에서 다음과 같이 클라이언트를 가져온다.

```python
from src.api.db_api import get_client

client = get_client()  # 클라이언트 생성이며 실제 DB 조회는 아직 하지 않는다.
```

반환된 클라이언트는 서버 DB 전용이다. 로그인에는 사용하지 않으며 테이블 CRUD는 `src/db/`에서 작성한다.
설정 누락·주소 형식 오류는 `ValueError`, SDK 생성 실패는 비밀값을 제외한 `RuntimeError`로 안내한다.
실제 연결 성공은 추후 SQL 적용 후 별도 조회로 확인해야 한다.

네트워크 없이 검사: `.venv/Scripts/python.exe -m unittest discover -s tests -v`

SDK 사용 기준: [Supabase Python 초기화 문서](https://supabase.com/docs/reference/python/initializing).
