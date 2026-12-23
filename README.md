# 지원ON (SupportON)

AI 기반 맞춤형 정부지원사업 추천 서비스다. 현재 인증·프로필·기업마당 공고 수집 및 공고 조회 API를 구현했다.
요구사항은 [개인실습과제 요약서](지원ON_개인실습과제_요약서.md), 기존 구조 참고는 [reference.md](reference.md)를 따른다.

## 작업 규칙
1. Backend 구현 전 backend_plan.md를 갱신한다.
2. Frontend 구현 전 frontend_plan.md를 갱신한다.
3. DB 작업은 sql/schema.sql을 먼저 작성하고 구조 변경을 최소화한다.

## 현재 범위
환경 설정, 공고 제한 조회 함수, 회원가입·로그인·사용자 확인 API와 본인 프로필 CRUD를 구현했다.
SQL 적용 성공은 사용자가 확인했고, 실제 support_programs 조회 결과 []로 DB 읽기 연결을 확인했다.
회원가입·이메일 인증·로그인·프로필 등록은 사용자가 실제 성공을 확인했다.
기업마당 수집·정규화·중복 갱신 및 공고 목록·상세 API를 구현했고 모의 서비스로 검증했다. 기업마당 키가 없어 실제 공고 수집·저장은 미검증이다. AI·화면 연결은 후속 작업이다.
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
│   ├── __init__.py
│   ├── test_db_config.py
│   ├── test_auth_profile.py
│   └── test_gov_support.py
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
- 실행 진입점은 `src.app.main:app`이다. 아래 명령으로 서버를 실행할 수 있다.

배포 설정은 후속 작업이다. 직접 사용하는 Pydantic과 HTTPX는 requirements.txt에 명시했다.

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
실제 DB 읽기 연결은 support_programs 조회 결과 []로 확인했다. 이 결과가 전체 RLS 정책 검증을 의미하지는 않는다.

네트워크 없이 검사: `.venv/Scripts/python.exe -m unittest discover -s tests -v`

SDK 사용 기준: [Supabase Python 초기화 문서](https://supabase.com/docs/reference/python/initializing).

## 로컬 서버 실행

프로젝트 루트 PowerShell에서 실행한다.

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn src.app.main:app --reload
```

[Swagger API 테스트](http://127.0.0.1:8000/docs), [서버 상태](http://127.0.0.1:8000/health)를 연다.
현재 `/`에는 웹 화면이 없으므로 404가 정상이다.

## 인증과 프로필 직접 테스트

`.env`에는 `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_PUBLISHABLE_KEY`가 필요하다.
회원 인증용 키는 Supabase Settings → API Keys의 Publishable key 또는 기존 anon key다.
키를 `.env`에 저장한 뒤 서버를 재시작한다. 서버 전용 키는 로그인용으로 사용하지 않는다.

| 메서드 | 경로 | 기능 | 인증 |
|---|---|---|---|
| POST | /auth/signup | 이메일 회원가입 | 불필요 |
| POST | /auth/login | 로그인 및 토큰 발급 | 불필요 |
| GET | /auth/me | 토큰 검증 후 사용자 확인 | Bearer |
| POST | /profile/me | 본인 프로필 생성 | Bearer |
| GET | /profile/me | 본인 프로필 조회 | Bearer |
| PATCH | /profile/me | 보낸 항목만 수정 | Bearer |
| DELETE | /profile/me | 본인 프로필 삭제 | Bearer |

1. Swagger에서 `POST /auth/signup` → Try it out에 직접 사용할 이메일과 8자 이상 비밀번호를 입력한다. 실제 회원이 만들어지고 확인 메일이 전송될 수 있다.
2. 응답의 session이 null이면 이메일 확인 후 `POST /auth/login`으로 로그인한다. Supabase의 Confirm email 설정과 메일 발송 제한이 적용된다.
3. 로그인 응답의 `session.access_token`만 복사해 상단 Authorize에 입력한다. `Bearer ` 접두사는 Swagger가 붙인다. 서버 전용 키나 refresh_token을 넣지 않는다.
4. `GET /auth/me`로 사용자 정보를 확인한다.
5. `POST /profile/me`에 아래 예시를 입력한다. user_id는 서버가 토큰에서 정한다.
6. GET으로 확인하고 PATCH로 일부 수정한다. DELETE는 프로필만 삭제하며 회원 계정은 유지한다.

```json
{
  "birth_year": 2000,
  "region": "서울",
  "occupation": "예비창업자",
  "business_status": "미등록",
  "interests": ["창업", "교육"]
}
```

PATCH 예시: `{"region": "부산"}`. 생략한 항목은 유지하고 `{"business_type": null}`처럼 null을 보내면 해당 값을 초기화한다.
프로필 미등록은 404, 중복 생성은 409, 입력 오류는 422, 로그인 실패는 401로 응답한다.
서버 설정 오류는 503, 외부 서비스 오류는 502, 인증 요청 제한은 429로 응답한다.

로그아웃과 refresh_token을 사용하는 토큰 갱신 API는 아직 구현하지 않았다. access_token이 만료되면 다시 로그인한다.
실제 두 계정으로 사용자 격리 및 Supabase RLS 정책을 확인하는 작업은 별도로 남아 있다.

DB 읽기 재확인 (데이터 변경 없음):

```powershell
.\.venv\Scripts\python.exe -c "from src.db.support import list_support_programs; print(list_support_programs(limit=1))"
```

Auth 사용 기준: [회원가입](https://supabase.com/docs/reference/python/auth-signup), [로그인](https://supabase.com/docs/reference/python/auth-signinwithpassword), [서버 사용자 검증](https://supabase.com/docs/reference/python/auth-getuser).

## 회원가입 오류 확인

Auth API의 Supabase 오류는 `detail.code`와 `detail.message`로 구분한다. 원문 이메일·비밀번호·토큰은 반환하지 않는다.

- `email_address_invalid`: 실제 수신 가능한 이메일 주소인지 확인한다.
- `email_address_not_authorized`: 기본 메일 서비스의 발송 대상 제한이다. 프로젝트 조직 멤버 이메일로 테스트하거나 사용자 지정 SMTP를 설정한다.
- `weak_password`: 프로젝트의 비밀번호 길이·문자 조건을 확인한다.
- `signup_disabled` / `email_provider_disabled`: Authentication의 가입/이메일 제공자 설정을 확인한다.
- `over_email_send_rate_limit`: 메일 발송 제한이다. 반복 요청을 멈추고 발송 설정을 확인한다.
- `captcha_failed`: CAPTCHA 연동이 필요한 상태다.
- `auth_request_failed`: 원인 미확정이다. Supabase Authentication 로그에서 요청 시각의 오류 코드를 확인한다.

기존 일반 400 응답만으로는 원인을 확정할 수 없다. 변경된 코드로 서버를 재시작하고 Swagger 페이지를 새로고침하면 구체적인 오류를 확인할 수 있다.
`Undocumented`는 기존 OpenAPI에 오류 응답 설명이 빠졌다는 뜻이며 오류 원인 자체는 아니다.

기준: [Supabase Auth 오류 코드](https://supabase.com/docs/guides/auth/debugging/error-codes).

## 기업마당 공고 수집과 조회

기업마당의 [지원사업정보 API 공식 안내](https://www.bizinfo.go.kr/apiDetail.do?id=bizinfoApi)에서 사용 신청 후 인증키를 발급받는다.
현재 연동은 기업마당 직접 발급 키(`crtfcKey`)를 사용한다. 공공데이터포털 키나 Supabase 키를 대신 넣지 않는다.
해당 안내의 요청/응답 항목을 기준으로 API를 구현했으며, 실제 응답은 키 발급 후 확인해야 한다.

`.env`에 아래 두 항목을 추가한다. 실제 값은 Git이나 채팅에 공유하지 않는다.

```dotenv
BIZINFO_API_KEY=기업마당에서_발급받은_서비스_인증키
ADMIN_API_KEY=직접_생성한_긴_무작위_비밀값
```

`ADMIN_API_KEY`는 공고를 저장할 수 있는 관리자 전용 비밀값이다. 일반 회원에게 제공하지 않는다.
로컬에서 생성하려면 `.venv/Scripts/python.exe -c "import secrets; print(secrets.token_urlsafe(32))"`를 실행하고 출력값을 `.env`에 넣는다.
기존 `CATALOG_ADMIN_KEY`는 참고 프로젝트의 상품 관리용 변수이며 지원ON 수집에는 사용하지 않는다.
저장 후 서버를 재시작한다.

| 메서드 | 경로 | 기능 | 권한 |
|---|---|---|---|
| POST | /admin/support-programs/sync | 기업마당 공고 수집·저장 | 로그인 토큰 + X-Admin-Key 모두 필요 |
| GET | /support/ | 저장된 공고 목록·검색·필터 | 공개 |
| GET | /support/{program_id} | 저장된 공고 상세 | 공개 |

Swagger 실행 순서:

1. `/auth/login`으로 로그인하고 Authorize의 HTTPBearer에 access_token을 넣는다.
2. 같은 Authorize 창의 AdminKey에 `.env`의 ADMIN_API_KEY 값을 넣는다. Supabase 서버 키가 아니다.
3. `POST /admin/support-programs/sync`에서 아래 입력으로 실행한다. 실제 API 키가 있어야 한다.

```json
{
  "limit": 5,
  "hashtags": null
}
```

지역·분야 태그를 지정하려면 `"hashtags": "서울,창업"`처럼 입력한다.
최초에는 필터 없이 적은 건수로 확인하는 것이 좋다.
한 번에 최신 공고 1~100건을 수집하며, 여러 번 같은 요청을 보내도 전체 공고를 순회하는 기능은 아니다.
마감 공고의 자동 정리·자동 주기 실행·전체 페이지 순회는 아직 구현하지 않았다.

응답의 의미:

- received_count: API에서 받은 공고 수
- saved_count: 신규 삽입 또는 갱신된 공고 수 (둘을 구분한 신규 건수가 아님)
- skipped_count: 필수 ID·제목 등이 없어 저장하지 못한 수
- duplicate_count: 이번 응답 내부의 중복 ID 수 (DB에 이미 있는 공고 수가 아님)

기업마당 공고 ID를 external_id로 저장하고 `(source, external_id)` 기준으로 upsert한다.
같은 공고를 다시 받으면 기존 UUID를 유지하면서 값을 갱신한다. 제목과 날짜 등 값이 같더라도 updated_at은 수집 시각으로 갱신한다.
날짜로 확정할 수 없는 기간은 null로 두고 신청기간 원문은 description에 남긴다.
지역은 명시적인 해시태그만 저장하고 없으면 null이다. eligibility는 API의 지원대상 요약이며 상세 자격 전체가 아니다.

4. Supabase Table Editor의 support_programs에서 저장된 행을 확인한다.
5. `GET /support/`에서 목록을 확인한다. keyword(제목 부분 검색), category(정확히 일치), region(지역 태그 부분 검색), page, page_size를 사용할 수 있다.
6. 목록의 id(UUID)를 `GET /support/{program_id}`에 넣어 상세를 확인한다. 기업마당의 외부 공고 ID와 구분한다.

지역 필터는 공고의 지역 표기를 검색할 뿐 최종 지원자격을 판단하지 않는다. 사용자 맞춤 추천은 후속 구현이다.
외부 응답·HTTP·JSON 오류는 502와 bizinfo_* 코드, 필수 환경변수 누락은 503으로 안내한다.
관리자 로그인 누락은 401, 관리 키 불일치는 403이다. API 키가 없는 동안에도 저장된 공고 조회는 사용할 수 있다.

기존 스키마를 그대로 사용하므로 SQL 재적용은 필요하지 않다.
검증: 자동 테스트 56개 통과. 실제 기업마당 호출·upsert는 키 발급 후 검증한다.
