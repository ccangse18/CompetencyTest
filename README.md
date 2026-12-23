# 지원ON (SupportON)

AI 기반 맞춤형 정부지원사업 추천 서비스의 초기 구조다.
요구사항은 [개인실습과제 요약서](지원ON_개인실습과제_요약서.md), 기존 구조 참고는 [reference.md](reference.md)를 따른다.

## 작업 규칙
1. Backend 구현 전 backend_plan.md를 갱신한다.
2. Frontend 구현 전 frontend_plan.md를 갱신한다.
3. DB 작업은 sql/schema.sql을 먼저 작성하고 구조 변경을 최소화한다.

## 현재 범위
폴더, 자리 표시용 기본 파일, 작업 계획 및 초기 SQL만 작성했다.
서버 실행, API 기능, 외부 연결, 실제 DB 적용은 아직 구현·수행하지 않았다.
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
