# 지원ON (SupportON)

AI 기반 맞춤형 정부지원사업 추천 서비스다. 현재 인증·프로필·공고 수집/조회·맞춤 추천·RAG 상담 API와 홈·회원가입·로그인 화면을 구현했다.
요구사항은 [개인실습과제 요약서](지원ON_개인실습과제_요약서.md), 기존 구조 참고는 [reference.md](reference.md)를 따른다.

## 작업 규칙
1. Backend 구현 전 backend_plan.md를 갱신한다.
2. Frontend 구현 전 frontend_plan.md를 갱신한다.
3. DB 작업은 sql/schema.sql을 먼저 작성하고 구조 변경을 최소화한다.

## 현재 범위
환경 설정, 공고 제한 조회 함수, 회원가입·로그인·사용자 확인 API와 본인 프로필 CRUD를 구현했다.
SQL 적용 성공은 사용자가 확인했고, 실제 support_programs 조회 결과 []로 DB 읽기 연결을 확인했다.
회원가입·이메일 인증·로그인·프로필 등록은 사용자가 실제 성공을 확인했다.
기업마당 수집·정규화·중복 갱신과 공고 조회를 구현했으며 사용자가 실제 저장 성공을 확인했다. 초기 중복 의심 건의 확인은 사용자 요청에 따라 후속 점검으로 남긴다.
프로필 조건 기반 추천·Gemini 설명·추천 저장/이력 조회를 구현했다. 실제 DB 읽기와 사용자 추천 실행을 확인했다. 대화형 프로필 상담·변경안 확인/승인·선택적 추천을 구현했다. 가상 문장으로 실제 Gemini 상담을 확인했으며 실제 개인 프로필 수정은 자동 실행하지 않았다. 수집된 공고 요약 기반 RAG 검색을 연결했다. 첨부 PDF 원문·화면 연결은 후속 작업이다.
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
│   │   ├── pages_app.py        # 공통 HTML 페이지 제공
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
│   ├── layout.html            # 공통 머리말·본문·정적 파일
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
│   ├── migrations/
│   │   ├── 001_chat_profile_proposal.sql
│   │   └── 002_rag_search.sql
│   └── README.md
├── tests/
│   ├── __init__.py
│   ├── test_db_config.py
│   ├── test_auth_profile.py
│   ├── test_gov_support.py
│   ├── test_recommend.py
│   ├── test_chat.py
│   ├── test_rag.py
│   ├── test_pages.py
│   ├── frontend.test.cjs
│   └── frontend_preview.py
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
현재 `/`는 홈, `/login`은 로그인, `/signup`은 회원가입 화면이다. 다른 기능 화면은 이후 단계에서 연결한다.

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
ADMIN_USER_IDS=운영자_계정_UUID
```

`ADMIN_USER_IDS`에 등록된 Supabase 사용자 UUID만 공고 수집·색인 권한을 갖는다. 이메일이나 회원이 수정 가능한 메타데이터는 사용하지 않는다.
로컬에서 생성하려면 `.venv/Scripts/python.exe -c "import secrets; print(secrets.token_urlsafe(32))"`를 실행하고 출력값을 `.env`에 넣는다.
기존 `CATALOG_ADMIN_KEY`는 참고 프로젝트의 상품 관리용 변수이며 지원ON 수집에는 사용하지 않는다.
저장 후 서버를 재시작한다.

| 메서드 | 경로 | 기능 | 권한 |
|---|---|---|---|
| POST | /admin/support-programs/sync | 기업마당 공고 수집·저장 | 등록된 운영자의 로그인 토큰 필요 |
| GET | /support/ | 저장된 공고 목록·검색·필터 | 공개 |
| GET | /support/{program_id} | 저장된 공고 상세 | 공개 |

Swagger 실행 순서:

1. `/auth/login`으로 로그인하고 Authorize의 HTTPBearer에 access_token을 넣는다.
2. 로그인 계정의 UUID가 서버 `.env`의 ADMIN_USER_IDS에 등록되어 있어야 한다. 별도 관리자 키는 사용하지 않는다.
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

지역 필터는 공고의 지역 표기를 검색할 뿐 최종 지원자격을 판단하지 않는다. 사용자 맞춤 추천은 아래 API에서 별도로 생성한다.
외부 응답·HTTP·JSON 오류는 502와 bizinfo_* 코드, 필수 환경변수 누락은 503으로 안내한다.
관리자 로그인 누락은 401, 관리 키 불일치는 403이다. API 키가 없는 동안에도 저장된 공고 조회는 사용할 수 있다.

기존 스키마를 그대로 사용하므로 SQL 재적용은 필요하지 않다.
기업마당 수집·DB 저장은 사용자가 실제 성공을 확인했다. 중복 의심 데이터의 확인은 별도 후속 작업으로 남긴다.

## 프로필 기반 맞춤 추천

기존 SQL 스키마를 그대로 사용한다. 추가 SQL 실행은 필요하지 않다.

| 메서드 | 경로 | 기능 |
|---|---|---|
| POST | /recommend/ | 로그인한 본인의 프로필로 추천 생성·저장 |
| GET | /recommend/me | 로그인한 본인의 추천 이력 조회 |

먼저 /profile/me에 프로필이 등록되어 있고 support_programs에 공고가 있어야 한다.
프로필이 없으면 404다. 프로필 정보와 공고에서 관련도를 찾지 못하면 items가 빈 목록이 된다.
관리자 키는 필요하지 않으며 로그인 access_token만 Authorize의 HTTPBearer에 입력한다.

첫 테스트는 외부 AI 호출을 끄고 다음 내용으로 진행한다.

```json
{
  "limit": 5,
  "min_score": 1,
  "use_ai": false
}
```

1. 서버를 재시작하고 Swagger를 새로고침한다.
2. /auth/login 후 HTTPBearer에 access_token을 넣는다.
3. POST /recommend/를 위 내용으로 실행한다. 프로필 ID는 입력하지 않는다.
4. 응답 items의 공고·match_score·reason을 확인한다.
5. GET /recommend/me 및 Supabase recommendations 테이블에서 저장된 이력을 확인한다.
6. Gemini 설명을 보려면 .env의 GEMINI_API_KEY와 GEMINI_MODEL을 확인하고 use_ai를 true로 실행한다.

추천 요청을 다시 보내면 이력이 추가된다. 기존 추천을 덮어쓰거나 삭제하지 않는다.
추천 점수·이유는 생성 당시 값으로 저장하며 이력 안의 program은 현재 공고 내용이다.
공고가 삭제되면 기존 스키마의 ON DELETE CASCADE에 따라 해당 추천 이력도 삭제된다.

### 점수와 후보 범위

- KST 날짜 기준으로 마감일이 지난 공고와 명시적으로 다른 시·도 공고를 제외한다.
- 마감일·지역을 알 수 없는 공고는 제외하지 않고 확인 사항을 남긴다.
- 접수 시작 전 공고도 검토할 수 있도록 유지하되 시작 전이라고 표시한다.
- 최신 미마감/마감 미상 공고 최대 500건 중 상위 1~10건을 반환한다.
- 500건을 넘으면 candidate_limit_reached와 warnings로 제한을 알린다.
- 조건 점수는 시·도 일치 +30(전국 +15), 관심 키워드 각 +20(최대 40), 사업자 상태와 지원대상 관련 +20, 직업/업종 키워드 일치 +10이다.
- min_score 미만은 추천하지 않는다. score 100도 신청 가능이나 선정 확률 100%라는 뜻이 아니다.
- 지역은 시·도 단위 표기만 비교한다. 상세 거주지·사업장 주소 등 공고별 지역 기준은 별도 확인해야 한다.
- 현재 원본은 지원대상 요약이어서 연령·업력·소득·세부 업종 조건은 자동 판정하지 않는다.
- 추천 이유에 일치 근거, 확인 사항, 공식 공고 확인 안내를 함께 저장한다.

실제 지원자격은 항상 원문 공고로 확인한다. 추천은 관련 공고를 찾기 위한 참고 정보다.
적합한 결과가 없으면 공고를 더 수집하거나 실제 관심 분야·지역을 프로필에 보완한다. 점수를 임의로 올려 공고를 추천하지 않는다.

### AI 설명과 개인정보

Python이 후보와 점수를 정하고 Gemini는 정해진 근거의 설명만 보완한다.
사용자 ID·이메일·출생연도·원본 프로필·로그인 토큰을 Gemini에 보내지 않는다.
공개 공고 제목/분야와 개인정보를 제거한 일치 근거·확인 사항만 전달한다.
한 요청에서 최대 10개 공고를 한 번의 배치 호출로 보내며 타임아웃은 30초, 자동 재시도는 없다.
JSON 형식·공고 ID·설명 길이와 정상 종료 여부를 확인한다.
Gemini 설명은 오류가 있을 수 있으므로 선정 여부나 확정 자격 안내로 사용하지 않는다.

use_ai=true여도 설정 누락·서비스 장애·잘못된 응답이면 조건 기반 설명으로 생성한다.
응답 explanation_source는 rules 또는 gemini이며 실패 이유는 warnings의 안전한 코드로 안내한다.
Gemini 키/모델은 공식 제공자의 현재 사용 가능 모델을 설정한다. 모델명을 코드에 고정하지 않았다.
기준: [Google Gen AI SDK](https://googleapis.github.io/python-genai/).

검증: unittest 85개 통과. 실제 DB 후보/추천 관계 읽기를 확인했다. 실제 추천 insert와 Gemini 응답은 Swagger에서 추가 확인해야 한다.

## 대화형 프로필 보완 상담

프로필 보완 상담과 수집된 공고 요약 기반 RAG 검색을 제공한다. 첨부 PDF/웹 원문 전체의 수집과 신청 대행은 아직 구현하지 않았다.
기존 추천 API는 상담 승인 후 새 프로필로 실행할 수 있다.

### DB와 실행 준비

- 새 프로젝트: sql/schema.sql에 chat_history.profile_proposal JSONB 컬럼을 포함했다.
- 기존 프로젝트: sql/migrations/001_chat_profile_proposal.sql 전체를 SQL Editor에서 한 번 실행한다. 기존 데이터는 유지한다.
- 이번 작업에서 사용자가 마이그레이션 적용을 완료했고 실제 새 컬럼 읽기도 확인했다.
- GEMINI_API_KEY와 GEMINI_MODEL은 기존 설정을 사용한다. 서버 재시작 후 Swagger를 새로고침한다.
- 로그인 후 Authorize의 HTTPBearer에 access_token을 넣는다. 상담에는 관리자 키가 필요하지 않다.

| 메서드 | 경로 | 기능 |
|---|---|---|
| POST | /chat/ | 본인 프로필·최근 상담을 참고한 응답 및 변경안 제시·상담 저장 |
| GET | /chat/me | 본인 상담 기록·변경안 조회 (page, page_size) |
| POST | /chat/{chat_id}/profile/confirm | 사용자가 확인한 변경안을 프로필에 적용 |
| DELETE | /chat/{chat_id} | 본인 상담과 해당 변경안 삭제 |

### Swagger 테스트 순서

1. POST /chat/에서 현재 본인의 상황을 짧게 입력한다. 아래는 가상 예시이므로 실제 테스트할 때는 본인 정보를 사용한다.

```json
{
  "message": "부산으로 이사했습니다. 앞으로 관심 분야에 교육도 추가하고 싶습니다."
}
```

응답의 answer와 follow_up_questions를 읽고 profile_proposal.changes의 field, previous_value, proposed_value, evidence를 확인한다.
이 시점에는 chat_history에 상담과 변경안을 저장했을 뿐 profiles는 변경되지 않는다.
프로필이 없어도 상담할 수 있고 승인 시 프로필을 생성할 수 있다.
확실한 변경 후보가 없으면 profile_proposal은 null이다. 질문에 답해 새 상담을 보내거나 기존 /profile/me API로 직접 입력한다.

2. 변경안이 맞다면 응답의 chat_id를 POST /chat/{chat_id}/profile/confirm 경로에 넣는다.

```json
{
  "confirm": true,
  "fields": ["region", "interests"],
  "run_recommendations": true,
  "recommendation_limit": 5
}
```

fields에는 실제 제안에 있는 필드만 적는다. 위 예시와 다른 필드가 제안됐다면 그에 맞춘다.
fields를 생략하거나 null로 보내면 제안된 항목 전부를 승인한다.
부분 승인한 경우 해당 제안은 처리 완료(applied)로 기록되며 적용한 항목은 applied_fields에서 확인한다. 나머지는 자동 저장하지 않는다.
후속으로 더 바꾸려면 새 상담을 진행한다.
run_recommendations의 기본값은 false다. true이면 프로필 저장 후 기존 조건 기반 추천을 실행하며 추가 AI 호출은 하지 않는다.
추천을 별도로 실행하려면 POST /recommend/를 사용한다.

3. GET /profile/me와 Supabase profiles에서 변경 내용을 확인한다.
4. GET /chat/me에서 상담과 적용 상태를, GET /recommend/me에서 새 추천 이력을 확인한다.

### 변경안과 오류 처리

- AI 제안만으로 프로필을 수정하지 않는다. confirm=true라는 별도 요청이 있어야 한다.
- 제안에 없는 필드, 사용자 ID, 관리자 권한 등을 승인 입력으로 넣을 수 없다.
- 현재 메시지에 실제로 있는 evidence 문구와 기존 프로필 모델 검증을 통과한 후보만 남긴다.
- AI의 추출 결과가 잘못될 수 있으므로 previous_value/proposed_value를 직접 확인해야 한다.
- 이미 적용한 제안이나 제안 이후 프로필이 바뀐 경우 409로 차단한다.
- 프로필 수정의 WHERE에 user_id와 기준 updated_at을 함께 넣어 동시 덮어쓰기를 방지한다.
- 프로필 저장, 상담 적용 상태 기록, 추천 저장은 하나의 DB 트랜잭션이 아니다.
- 프로필 저장 후 후속 작업이 실패하면 프로필 저장 성공을 유지하고 warnings로 안내한다.
- 프로필 저장은 성공했으나 적용 표시가 실패해도 버전 변화로 같은 제안 재적용을 차단한다.
- 상담 삭제는 이미 저장된 프로필과 추천을 되돌리지 않는다.
- Gemini 설정 누락은 503, 모델 응답/외부 호출 오류는 502와 안전한 gemini_* 코드로 안내한다.
- DB 컬럼 미적용은 503으로 필요한 마이그레이션 경로를 안내한다.

### 개인정보와 상담 범위

프로필은 로그인한 사용자 ID로만 조회한다. 상담 기록·확인·삭제에도 같은 사용자 조건을 적용한다.
Gemini에는 사용자 ID·이메일·로그인 토큰·정확한 출생연도·세부주소를 제외한 프로필 요약을 보낸다.
연령은 출생연도 기준의 대략적인 연령대, 지역은 인식 가능한 시·도만 전달한다.
최근 상담 최대 6건을 오래된 순서로 전달하고 질문·답변별 문맥 길이를 제한한다. 전체 상담을 영구 기억하는 기능은 아니다.
현재 메시지와 최근 대화에서 이메일·일부 휴대폰/주민번호/키 형태를 기본 마스킹한다.
이는 모든 개인정보를 찾아내는 기능이 아니므로 주민번호·계좌·비밀번호·키 등은 대화에 입력하지 않는다.

Gemini에는 JSON Schema를 직접 전달하고 응답과 변경 후보를 검증한다.
실제 SDK의 response_schema 변환 오류를 확인해 상담과 기존 추천 설명 모두 response_json_schema 방식으로 수정했다.
검증: 자동 테스트 117개 통과, 실제 새 컬럼 읽기와 가상 문장 Gemini 상담 응답 생성 성공.
개인 상담 저장과 변경안 승인·추천 연계의 실제 사용자 테스트는 Swagger에서 확인해야 한다.

## 공고 요약 RAG 상담

RAG는 수집한 공고 내용을 검색해 답변의 근거로 제공하는 기능이다.
현재 자료는 support_programs의 제목·내용 요약·지원대상·지역·기간이다. 첨부 PDF나 원문 웹 페이지 전체를 읽은 결과가 아니다.

### SQL 및 모델

- 기존 DB: sql/migrations/002_rag_search.sql 전체를 실행한다. 이번 작업에서 사용자가 실행했고 실제 RPC 동작을 확인했다.
- 새 DB: 최신 sql/schema.sql을 실행한다.
- 기존 Gemini 키를 그대로 사용한다. 생성 모델 GEMINI_MODEL과 별개로 GEMINI_EMBEDDING_MODEL을 설정할 수 있다.
- 임베딩 모델 기본값은 gemini-embedding-001, 차원은 768로 고정했다. 문서는 RETRIEVAL_DOCUMENT, 질문은 RETRIEVAL_QUERY 용도로 생성한다.
- 모델을 바꾸면 기존 모델의 문서를 섞어 검색하지 않는다. 새 모델로 다시 색인해야 한다.
- 벡터 열은 기존 형식을 유지하고 RPC에서 차원·모델·유효성을 검증한다. 현재는 소규모 정확 검색이며 근사 벡터 인덱스는 추가하지 않았다.

```dotenv
GEMINI_EMBEDDING_MODEL=gemini-embedding-001
```

### 관리자 문서 색인

POST /admin/support-documents/index는 ADMIN_USER_IDS에 등록된 운영자의 로그인 토큰이 필요하다.
먼저 공고 수집을 마친 뒤 아래와 같이 실행한다.

```json
{
  "limit": 5,
  "page": 1,
  "program_ids": null,
  "force": false
}
```

- 한 번에 공고 1~10건을 처리한다. page를 2, 3 등으로 올려 다음 공고들도 색인한다.
- program_ids에 support_programs의 UUID 목록을 넣으면 특정 공고만 선택할 수 있다. limit도 원하는 개수로 맞춘다.
- force=false이면 같은 모델과 같은 공고 버전은 건너뛴다. force=true는 다시 임베딩한다.
- indexed_programs/indexed_chunks는 저장한 공고/조각 수, skipped_programs는 이미 최신이거나 비어 있어 건너뛴 수다.
- truncated_programs는 긴 내용이 최대 8조각 범위에서 잘린 공고 수다.
- failed_programs가 있으면 해당 공고의 오류 코드를 확인한다. 전부 실패하면 502로 응답한다.
- 문서가 없는데 먼저 상담하면 공고 근거를 제공할 수 없다.

공고 내용을 재수집하면 updated_at이 갱신되므로 문서 색인도 다시 실행한다.
원본 공고와 source_updated_at이 다른 문서는 검색하지 않는다. stale 문서가 남아 있어도 근거로 사용하지 않는다.
문서 교체는 DB RPC 한 번에서 수행한다. 버전 충돌이나 잘못된 벡터가 있으면 트랜잭션을 롤백해 기존 문서를 유지한다.

### 상담 테스트

서버를 재시작하고 로그인·Authorize 후 POST /chat/에 질문한다.
처음에는 GET /support/에서 색인한 실제 공고 제목을 확인하고 그 공고의 대상·기간을 물어보면 된다.

```json
{
  "message": "색인한 실제 공고 제목을 넣고 지원대상과 신청기간을 알려주세요.",
  "use_rag": true
}
```

- use_rag는 기본 true다. false면 임베딩 검색 없이 기존 프로필 보완 상담만 한다.
- 질문과 시·도/관심 분야 맥락을 임베딩하고 모델·공고 버전·마감 조건이 맞는 문서 최대 5개를 검색한다.
- 코사인 유사도 기준값은 0.35다. 이는 관련성 기준이며 자격 판정이나 정확도 확률이 아니다.
- Gemini는 검색된 문서만 참고하고 인용 ID와 발췌문을 반환한다.
- 서버가 실제 문서의 ID와 발췌를 검증하고 DB의 원문 링크를 붙인다. 생성 모델이 쓴 URL은 그대로 제공하지 않는다.
- 공백/줄바꿈 차이는 원문 발췌로 복원할 수 있으나 의미를 바꾼 인용은 거부한다.
- sources에는 검증된 source_id, program_id, title, quote, source_url, similarity가 나온다.
- 근거와 링크는 chat_history.sources에도 저장되어 GET /chat/me에서 다시 확인할 수 있다.

rag_status는 matched(검증된 인용 있음), no_match(문서 없음/유사 결과 없음), unavailable(검색 실패), unverified(답변 인용 검증 실패), disabled(검색 끔) 중 하나다.
근거가 없거나 인용이 잘못되면 구체 공고 설명과 미검증 후속 질문을 그대로 내보내지 않고 프로필 보완 안내로 바꾼다.
검색 문서가 없다고 신청 가능한 사업이 없다는 뜻은 아니다. 수집·색인 범위와 검색 기준의 한계가 있다.
인용의 존재 확인이 답변의 모든 해석을 보장하지는 않는다. 최종 자격·기한은 공식 공고로 확인한다.

기존 프로필 변경안 승인 흐름은 동일하다. 공고에 적힌 대상 조건을 사용자 사실로 자동 저장하지 않는다.
AI 추출 변경안은 현재 사용자 메시지 근거와 기존 필드 검증을 통과해야 하고, 별도 확인 요청이 있어야 반영된다.

### 검증 결과

- 자동 테스트 139개 통과.
- 실제 DB 검색 RPC와 새 sources 컬럼 확인.
- 공개 공고 1건을 실제 Gemini 임베딩으로 저장하고 질문으로 검색 성공.
- 실제 Gemini 답변의 원문 인용 1건 검증 성공. 개인 상담·프로필은 자동 검증에서 저장/수정하지 않았다.
- 잘못된 차원으로 문서 교체가 실패할 때 기존 문서 ID 보존 확인.
- 변경 없는 공고 재색인 시 건너뛰기 확인.

기준: [Gemini 임베딩 작업 유형](https://docs.cloud.google.com/gemini/platform/models/embeddings/task-types), [Supabase 벡터 검색](https://supabase.com/docs/guides/ai/vector-columns).

## 대상·기간 질문의 항목별 근거

지원대상/자격, 신청기간/마감/시작일 등을 질문하면 해당 문서 라벨을 기준으로 공고별 내용을 정리한다.
대상·기간의 사실 문장은 생성 모델의 자유 답변 대신 저장 문서에서 직접 구성한다.

- 지원대상은 `신청대상 요약:` 문구를 인용한다. 공고마다 다른 대상을 한꺼번에 같다고 단정하지 않는다.
- 신청기간은 `신청기간(원문):`이 있으면 그대로 인용하고, 없으면 실제 접수 시작일·마감일을 각각 인용한다.
- 일부 날짜만 있으면 그 날짜만 안내하고 나머지는 수집 자료에 없다고 표시한다. 날짜 미상을 상시 접수로 해석하지 않는다.
- 같은 공고의 대상·기간이 다른 검색 조각에 있으면 하나의 공고로 묶되 각 인용의 source_id는 실제 해당 조각을 가리킨다.
- 질문한 필드가 모두 없고 제목만 있는 공고는 내용 근거로 안내하지 않는다.
- 일반 질문에서도 제목만 복사한 인용은 충분한 내용 근거로 인정하지 않는다.
- 같은 source_id에 서로 다른 발췌가 여러 개 있을 수 있다. 정확히 같은 인용을 중복해서 쓰는 것은 거부한다.
- sources의 선택적 `field`는 eligibility, period, description 등의 근거 항목을 뜻한다. 구 이력에는 없을 수 있다.

이 기능은 대상·기간 질문의 근거 연결을 강화한다. 일반 자유 답변의 모든 해석이나 실제 신청자격을 보장하는 것은 아니다.
프로필 변경안 추출과 사용자 승인 절차는 그대로 유지한다.

서버 재시작 후 같은 POST /chat/ 요청을 다시 실행하면 된다. 새 SQL 실행이나 재색인은 필요하지 않다.

```json
{
  "message": "검색된 공고들의 지원대상과 신청기간을 근거와 함께 알려주세요.",
  "use_rag": true
}
```

확인: answer에 공고별 대상·기간이 나오고 sources.quote에는 실제 대상 문구와 기간이 표시되어야 한다.
검증: 자동 테스트 148개 통과, 실제 공고 문서 5건에서 대상·기간 인용 10개가 원문과 일치함을 확인했다.

## 공통 화면과 회원가입·로그인

서버를 재시작하고 [지원ON 홈](http://127.0.0.1:8000/), [회원가입](http://127.0.0.1:8000/signup), [로그인](http://127.0.0.1:8000/login)을 연다.
HTML을 파일로 직접 열거나 Live Server로 실행하지 않는다. API와 같은 FastAPI 서버에서 제공한다.

- layout.html에 공통 헤더·메뉴·상태 안내·푸터를 두고 index/login/signup.html은 페이지별 본문 조각으로 사용한다.
- pages_app.py가 고정된 세 페이지를 string.Template로 렌더링하고 /static에서 CSS·JavaScript를 제공한다. Jinja2나 Node 빌드는 필요하지 않다.
- 회원가입은 이메일·8자 이상 비밀번호·비밀번호 확인을 입력한다. 확인 값은 브라우저에서만 비교하고 API에 보내지 않는다.
- 성공 후 인증 메일을 확인하고 로그인 화면으로 돌아온다. 화면의 안내는 실제 메일 수신이나 계정 신규 생성을 보장하는 문구가 아니다.
- Supabase의 인증 완료 후 복귀 주소(Site URL/Redirect URL)는 프로젝트의 실제 로그인 URL에 맞춰 관리한다. 이번 코드에서 외부 Supabase 설정은 바꾸지 않았다.
- 기존 계정이라면 새로 가입하지 말고 로그인한다.
- 로그인 성공 시 홈으로 이동하고 /auth/me를 통해 계정을 확인해 이메일을 표시한다.
- 제출 중에는 폼을 비활성화해 중복 요청을 막고 오류/네트워크 문제/메일 발송 제한을 화면에 안내한다.
- 비밀번호 보기, 자동완성 속성, 명시적 라벨, 키보드 포커스, 모바일 배치를 기본 제공한다.
- 프로필·AI 상담·공고·즐겨찾기 화면은 아직 연결하지 않았다. 다음은 AI 상담과 프로필 변경안 확인/승인 화면을 우선 연결한다.

### 브라우저 인증 유지 범위

현재 탭의 sessionStorage에 access_token과 expires_at만 저장한다. 비밀번호·refresh_token·서버용 키·관리자 키는 저장하지 않는다.
새로고침과 같은 탭의 페이지 이동에서는 유지하고 탭을 닫으면 브라우저 정책에 따라 세션이 종료된다.
만료 또는 /auth/me의 401 응답이면 저장된 토큰을 지우고 다시 로그인하도록 안내한다.
로그아웃 버튼은 현재 탭의 토큰을 삭제한다. 다른 탭/기기의 세션 폐기나 서버 refresh token 철회는 아직 구현하지 않았다.
자동 토큰 갱신은 없으므로 access_token이 만료되면 다시 로그인한다.
실제 배포에서는 HTTPS와 보안 헤더, 서버 세션/쿠키 도입 여부를 별도 검토한다.

### 검증

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -q
node --test tests/frontend.test.cjs
```

Python 테스트 153개와 JavaScript 테스트 10개가 통과했다.
별도 모의 인증 서버로 브라우저의 가입 안내·입력 오류·로그인 실패/성공·유지·로그아웃과 모바일 배치를 확인했다.
실제 가입이나 메일 발송, 개인 계정 로그인은 자동 테스트에서 수행하지 않았다.

브라우저 검증 전용 서버 (실제 인증과 연결되지 않으므로 사용자 테스트/실서비스 실행용으로 사용하지 않는다):

```powershell
.\.venv\Scripts\python.exe -m uvicorn tests.frontend_preview:create_preview_app --factory --host 127.0.0.1 --port 8766
```

테스트 전용 이메일 frontend@example.test와 비밀번호 frontend-test-only만 모의 처리한다. 실제 계정이나 인증 메일은 만들지 않는다.
실제 서비스 실행은 기존 src.app.main:app과 .env 설정을 사용한다.


### AI 상담과 프로필 변경안 승인 화면

서버 실행 후 `http://127.0.0.1:8000/chat`에서 이용한다. 공통 메뉴의 **AI 상담**으로도 이동할 수 있다.

1. 로그인한 뒤 상담 내용을 입력하고 **상담 보내기**를 누른다.
2. 답변과 **공고 근거 보기**에서 발췌 및 원문 링크를 확인한다.
3. 변경안의 이전 값·새 값·대화 근거를 검토하고 저장할 항목을 선택한다.
4. 내용 확인에 동의하고 **선택한 정보 저장**을 누른다. 선택한 항목만 저장되며 일부 승인 후에도 해당 변경안의 승인은 종료된다.
5. **저장 후 맞춤 추천도 받기**는 선택 사항이다. 추천이 없어도 프로필 저장은 완료될 수 있다.

현재 프로필 요약과 상담 기록 페이지를 제공한다. 이전 기록 페이지에서는 전송할 수 없으며 최근 상담으로 돌아온 뒤 이어간다.
이미 적용한 변경안이나 프로필 수정 이전의 변경안은 다시 승인할 수 없다.
통신 실패로 결과가 불확실하면 자동으로 재전송하지 말고 상담 기록을 새로고침한다.
로그아웃·인증 만료 시 화면의 상담·프로필·추천 내용을 비운다.
별도 프로필 직접 편집 화면과 추천 이력 전용 화면은 후속 작업이다. DB/SQL 변경은 없다.

화면 코드는 `templates/chat.html`, `static/js/chat.js`, 공통 인증은 `static/js/app.js`에 있다.

```powershell
node --test tests/frontend.test.cjs tests/chat.test.cjs
```

현재 Python 153개·Node 14개 테스트가 통과했다. 모의 서버에서 상담/선택 승인/빈 추천/근거/모바일/로그아웃을 확인했다.
모의 데이터는 프로세스 메모리에서만 관리하며 실제 Supabase·Gemini를 호출하지 않는다.
실제 연동 확인은 기존 `.env`와 `src.app.main:app` 서버를 사용한다.


### 맞춤 추천·공고 상세 화면

서버 재시작 후 `http://127.0.0.1:8000/recommendations` 또는 상단 **맞춤 추천** 메뉴로 이동한다.
로그인하면 현재 프로필 요약과 추천 이력을 조회한다. 프로필이 없으면 AI 상담에서 변경안을 승인·저장한 뒤 돌아온다.
**맞춤 추천받기**로 현재 프로필 기반 추천을 생성·저장한다. 기본은 조건 기반 설명이며 **Gemini 설명도 함께 받기**를 선택하면 Gemini 설명을 요청한다.
외부 AI 설명을 사용할 수 없는 경우 기존 Backend 동작에 따라 조건 기반 설명과 경고를 표시할 수 있다.
점수는 관련도이고 선정 확률이나 자격 판정이 아니다. 결과가 없으면 관심 분야와 수집된 공고를 확인한다.

추천 결과·이력의 공고 제목을 누르면 `/programs/{공고 UUID}` 상세 화면으로 이동한다.
대상·기간·기관·분야·지역·내용과 제공된 공식 링크를 확인할 수 있다. 없는 날짜는 미확인으로 표시하며 상시 접수로 해석하지 않는다.
이력의 점수·이유는 생성 당시 값이고 상세 공고는 현재 저장된 자료다. 상담 승인 후 추천 카드에서도 상세 화면으로 이동한다.
공고 상세는 공개 조회이고 추천 결과·이력은 본인 로그인 상태에서만 표시한다.
추천 생성의 통신 결과가 불확실하면 자동 재요청하지 않고 이력 새로고침으로 확인한다.
북마크와 별도 프로필 직접 편집 화면은 후속 작업이며 이번 변경에는 DB/SQL 변경이 없다.

화면: `templates/recommend.html`, `templates/program_detail.html`, `static/js/recommend.js`.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -q
node --test tests/frontend.test.cjs tests/chat.test.cjs tests/recommend_frontend.test.cjs
```

현재 Python 154개·Node 17개 테스트 통과. 외부 연결 없는 모의 브라우저에서 추천·이력·상세·공고 없음·모바일·로그아웃을 확인했다.
실제 서비스는 `src.app.main:app`으로 실행하며, `tests.frontend_preview`는 실제 DB/AI를 호출하지 않는 개발 검증용이다.


### 관심 공고 (북마크)

서버를 재시작한 뒤 추천·추천 이력·공고 상세의 **관심 저장**을 누른다.
상담에서 프로필 승인 후 받은 추천 카드에서도 저장할 수 있다.
로그인한 계정의 저장 상태를 확인하고 **관심 해제**로 해제한다.
상단 **관심 공고** 또는 `http://127.0.0.1:8000/bookmarks`에서 저장 목록·페이지·공고 상세를 확인한다.
해제는 북마크만 제거하며 공고 원본·추천 이력은 유지한다. 프로필 미등록 상태에서도 관심 공고 저장은 가능하다.

기존 `public.bookmarks` 테이블과 UNIQUE(user_id, program_id)를 사용하므로 추가 SQL이나 마이그레이션은 없다.
저장 결과가 불확실하면 자동으로 다시 저장/해제하지 않고 다음 버튼 클릭에서 현재 저장 상태를 조회한다.
다른 탭에서 바꾼 상태는 페이지 새로고침/목록 새로고침으로 확인한다.

| API | 동작 |
|---|---|
| GET /bookmark/me?page=1&page_size=10 | 본인 관심 공고 목록 |
| GET /bookmark/{program_id} | 본인 저장 상태 |
| PUT /bookmark/{program_id} | 관심 저장 (중복 요청은 같은 결과) |
| DELETE /bookmark/{program_id} | 관심 해제 (이미 해제됐어도 같은 결과) |

모든 북마크 API는 Bearer 로그인이 필요하며 사용자 ID는 서버에서 검증한 로그인 계정으로만 정한다.
브라우저에 서비스 키를 전달하지 않는다. DB 조회/삭제에는 본인 user_id 조건을 적용한다.
DELETE 응답은 200 JSON `{ "program_id": "...", "saved": false }`다.

현재 Python 162개·Node 17개 테스트 통과. 모의 브라우저에서 저장·유지·목록·해제·모바일·로그아웃을 검증했다.
실제 연동은 `src.app.main:app` 서버와 본인 계정에서 확인한다. 모의 서버는 실제 Supabase/AI를 호출하지 않는다.


### 생활·복지 지원 추가 (중앙부처 복지서비스)

현재 기업마당(`bizinfo`) 외에 복지로 중앙부처복지서비스(`welfare_central`)의 목록·상세 수집을 추가했다.
공식 명세: [한국사회보장정보원_중앙부처복지서비스](https://www.data.go.kr/data/15090532/openapi.do).
확인한 호출 주소는 `https://apis.data.go.kr/B554287/NationalWelfareInformationsV001` 아래 `NationalWelfarelistV001` 및 `NationalWelfaredetailedV001`이다.

기존 `support_programs` 테이블에 출처·서비스 ID·이름·부처·관심주제·내용·대상·선정기준·신청방법·공식 링크를 저장한다.
기존 컬럼과 UNIQUE(source, external_id)를 그대로 사용한다. schema.sql에는 출처 설명 주석만 추가했으므로 **추가 SQL 실행은 필요 없다**.
중앙부처 목록의 조회 범위는 전국으로 표시하지만 개인의 자격이나 지역별 적용을 확정하는 의미는 아니다.
날짜가 제공되지 않으면 NULL로 두며 지원주기(예: 월)를 신청기간으로 변환하지 않는다.
공개 서비스의 대상 분류와 개인의 가구 신분을 구분한다. 이번에 개인 소득·다문화가정 여부·증빙·연락처 등의 프로필 컬럼은 추가하지 않았다.

#### 실제 수집 준비

1. 위 공식 공공데이터포털 페이지에서 **중앙부처복지서비스 활용신청**을 한다.
2. 발급된 일반 인증키(Decoding)를 루트 `.env`에 `WELFARE_API_KEY=...`로 저장한다. 기업마당·Supabase 키와 별개이며 채팅이나 Git에 공개하지 않는다.
3. 서버를 재시작한다. 현재 개발 검증에서는 이 키가 없어 실제 수집·응답 검증을 수행하지 않았다.
4. `/docs`의 HTTPBearer에 등록된 운영자의 로그인 토큰을 입력하고 **POST /admin/welfare-programs/sync**를 실행한다.

처음에는 적은 건수로 확인한다. 예:

```json
{"limit": 3, "page": 1, "keyword": "다문화"}
```

검색어 없이 수집하려면 `keyword`를 생략한다. 목록 1회 + 유효 서비스마다 상세 1회 API를 호출한다.
한 번에 1~20건이며 기본 10건, 페이지는 1~1000이다. 활용신청한 API의 허용량을 확인하고 `has_more`가 true이면 같은 limit/keyword로 page를 증가시킨다.
키·쿼리 URL·원본 오류 메시지를 로그/응답에 노출하지 않도록 안전한 오류로 바꾼다.
상세 조회 실패 건은 저장에서 제외해 기존 풍부한 자료를 목록 요약으로 덮어쓰지 않는다.
인증·호출 한도 오류 또는 상세가 전부 실패하면 작업을 오류로 처리하고 DB에 쓰지 않는다.
`received_count`, `saved_count`, `skipped_count`, `duplicate_count`, `detail_failed_count`, `warnings`를 확인한다.
`saved_count`는 신규와 갱신의 합이며, 재수집 시 같은 source/서비스 ID는 기존 UUID로 갱신한다.

#### 화면과 추천·상담 연결

- `/programs?source=welfare_central` 또는 상단 **지원사업 찾기** → **생활·복지 지원**에서 조회한다.
- 이름 검색으로 다문화·주거·생계·보육 등을 찾고 상세와 관심 저장을 사용할 수 있다. 수집 전 빈 목록은 지원사업이 존재하지 않는다는 의미가 아니다.
- 추천 화면에서 **지원 종류 → 생활·복지 지원**을 선택하면 추천 후보 조회 단계부터 복지 자료로 제한한다.
- API는 `GET /support/?source=welfare_central`, `POST /recommend/`의 선택적 `source` 필드를 사용한다. 기존 기본값은 전체 자료다.
- 기존 프로필의 `interests`에 관심 지원 분야를 사용자 확인 후 저장하면 관련도 추천에 반영한다. 관심 키워드가 가구 속성이나 수급자격을 입증하지 않는다.
- 지원사업 수집만으로 RAG 색인이 생성되지는 않는다. 복지 자료를 AI 상담의 검색 근거로 쓰려면 아래 기존 색인 API도 실행한다.

`GET /support/?source=welfare_central&page_size=10`에서 수집된 공고의 UUID를 확인한 다음,
`POST /admin/support-documents/index`에 최대 10개 UUID를 지정한다. 예시 UUID를 실제 공고 UUID로 바꾼다.

```json
{"limit": 3, "program_ids": ["55555555-5555-4555-8555-555555555555"], "force": false}
```

이후 AI 상담에서 주거·교육·다문화 지원 등을 질문하고 실제 복지서비스 인용을 확인한다.
상담은 창업을 전제로 질문하지 않도록 확장했으며, 민감한 개인 신분을 추측하지 않고 관심 분야만 확인·제안하도록 안내한다.
추천·상담은 참고 정보이며 소득·재산·가구·거주·체류 등 세부 기준과 접수 여부는 공식 기관이 판단한다.

현재 연결 범위는 **중앙부처 복지서비스 + 기업마당**이다. 지자체 복지·보조금24 전체 자료와 실시간 개인 수급자격 조회는 아직 구현하지 않았다.
공식 Swagger 응답 필드로 만든 합성 XML 테스트와 모의 브라우저를 검증했으며, 실제 인증키로 수집 성공 여부는 별도 확인이 필요하다.
검증: Python 181개·Node 18개(총 199개) 통과. 다문화 검색·출처 구분·빈 결과·상세·관심 저장·모바일 가로 넘침 없음을 모의 브라우저에서 확인했다.

실제 복지 API 연결 후속 검증: 인증키 설정 후 다문화 키워드 전체 21건 중 3건(아이돌봄서비스·온가족보듬사업·지역아동센터 지원)의 목록·상세 수집과 Supabase 저장/재조회를 확인했다. 한글 데이터도 정상이다. 전체 복지 자료 수집이나 신규 자료 RAG 색인은 이번 소량 검증에서 수행하지 않았다. 앞 절의 키 미설정/실제 수집 미검증 설명은 최초 구현 당시 상태다.


### 운영자 전용 관리자 화면

관리자 페이지: `http://127.0.0.1:8000/admin`.
서버 `.env`의 `ADMIN_USER_IDS`에 등록된 계정으로 로그인하면 **공고 관리** 메뉴가 표시된다.
이메일·비밀번호 로그인은 일반 회원과 동일하며, 서버가 Supabase에서 검증한 UUID로 운영자 여부를 판단한다.

```dotenv
ADMIN_USER_IDS=운영자_계정의_Supabase_UUID
```

UUID는 Supabase → Authentication → Users에서 해당 계정의 User UID를 복사한다.
여러 명이면 쉼표로 구분한다. 누구를 운영자로 할지는 서버 관리자가 정한다.
새 회원이나 첫 로그인 계정을 자동으로 운영자로 등록하지 않는다.
`.env` 변경 후 서버를 재시작한다. 권한 회수는 UUID 제거 후 재시작하며, 남아 있는 로그인 토큰도 다음 관리자 API 요청부터 거부된다.
사용자가 저장한 현재 설정은 형식 검사를 통과했고 운영자 UUID 1개가 등록된 것을 값 노출 없이 확인했다.
기존 `ADMIN_API_KEY`/`X-Admin-Key` 인증은 종료했다. `.env`에 과거 키가 남아 있어도 권한 판단에 사용하지 않으며 브라우저에 입력할 필요가 없다.

1. 서버 재시작 후 등록된 운영자 계정으로 로그인한다.
2. **공고 관리**에서 생활·복지 또는 창업·기업 수집 종류와 건수·검색 조건을 선택하고 **수집 실행**을 누른다.
3. 복지는 페이지 입력을 지원하며 **다음 페이지 조건 넣기**는 조건만 바꾼다. 실제 수집은 다시 실행 버튼을 눌러야 한다.
4. 저장 자료의 이름·출처·페이지를 확인하고, AI 상담 검색에 쓸 자료를 최대 10개 선택해 **선택한 자료 AI 색인**을 누른다.
5. 수집·색인의 성공/건너뜀/부분 실패 결과를 확인한다. 색인에는 Gemini 임베딩 사용량·비용이 발생할 수 있다.

기존처럼 복지는 최대 20건, 기업마당은 최대 100건이고, 색인은 선택한 공고 최대 10개만 실행한다.
목록에는 해당 출처의 최신 저장 자료가 표시되므로 이번에 수집한 자료만을 뜻하지 않는다.
목록 페이지를 바꾸면 선택이 초기화된다. 수집과 색인은 자동으로 이어서 실행하지 않는다.
오래 걸리는 관리자 작업은 최대 10분 응답을 기다리며, 통신 실패 후 자동 재요청하지 않는다.

`/auth/me`의 `is_admin`은 서버가 계산하며 브라우저 저장소에 역할 정보를 저장하지 않는다.
일반 회원과 비로그인 사용자는 관리자 메뉴가 보이지 않는다. 직접 `/admin`에 들어가도 로그인/권한 안내만 제공한다.
sessionStorage의 Bearer 토큰은 일반 페이지 이동에 자동 첨부되지 않으므로 `/admin` 자체는 진입 안내 틀이다.
실제 관리자 작업 폼은 **GET /admin/workspace**에서 검증된 운영자 요청에만 제공한다.
수집·색인 API도 같은 `require_admin` 의존성으로 매번 검증한다. 화면 숨김만으로 보호하지 않는다.
로그아웃·계정 변경·권한 확인 실패 시 작업 화면과 결과를 제거한다.

빈 ADMIN_USER_IDS는 모든 계정의 관리자 작업을 거부한다. 잘못된 UUID가 있으면 관리자 요청은 503으로 거부하고 /auth/me는 is_admin=false로 처리해 일반 회원 기능은 유지한다.
사용자 프로필/테이블/RLS 변경은 없으며 추가 SQL 실행은 필요 없다.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -q
node --test tests/frontend.test.cjs tests/chat.test.cjs tests/recommend_frontend.test.cjs tests/admin_frontend.test.cjs
```

검증: Python 190개·Node 23개(총 213개) 통과.
모의 브라우저에서 운영자 메뉴·권한 확인 후 폼 로드·키 없는 수집/색인·로그아웃 제거·일반회원 직접 진입 및 새로고침 차단을 확인했다.
자동 검증에서 실제 계정 로그인·공고 수집·Gemini 색인·DB 데이터 변경은 실행하지 않았다.


### 먼저 질문하는 상담·내 프로필 관리

이번 화면은 `/chat` 진입 시 사용자가 먼저 말하지 않아도 필요한 정보를 한 문항씩 묻는다.
첫 문항은 관심 지원 분야이며, 기존에 승인·저장된 정보는 다시 묻지 않는다.
지역·출생연도·가구원·자녀·주거·소득 범위·재산 범위·받는 지원·직업을 선택적으로 확인하고,
창업/사업에 관심을 선택했을 때만 사업자 상태를 묻는다.
모든 문항을 건너뛰거나 자유대화로 전환할 수 있다.
안정적인 첫 질문과 선택지는 서버가 제공하며, 문답 자체에는 Gemini 호출 비용이 발생하지 않는다.
기존 Gemini 자유대화·수집 자료 기반 RAG 상담은 함께 유지한다.

사용 순서:

1. `/chat`에서 질문에 답하거나 **모르겠어요·건너뛰기**를 선택한다.
2. **지금까지 답변 확인**에서 입력한 항목을 검토한다.
3. 답변의 상담 기록 저장을 확인하고 **이 답변으로 변경안 만들기**를 누른다.
4. 아래 변경안에서 저장할 항목을 선택하고 동의한 뒤 **선택한 정보 저장**을 누른다.
5. `/profile` 또는 **내 프로필**에서 직접 수정하거나 값을 비워 삭제한다.

문답 중 답변은 현재 탭 메모리에만 있다. 검토 요청 전에는 서버·브라우저 저장소에 저장하지 않는다.
검토 요청 시 선택한 답변과 변경안을 `chat_history`에 저장하지만, 프로필은 아직 바꾸지 않는다.
그 후 승인한 항목만 `profiles`에 반영한다. 일부 승인해도 해당 변경안의 승인은 종료된다.
다른 화면에서 프로필이 바뀌면 버전 충돌로 승인을 거부하므로 다시 불러온 뒤 확인한다.
직접 편집도 저장 동의와 기준 버전을 함께 보내며 다른 화면의 변경을 덮어쓰지 않게 한다.

소득·재산은 정확한 금액 대신 넓은 선택 범위만 사용한다. 입력 구간은 정부의 선정기준 구간을 뜻하지 않는다.
가구 월소득은 세전 전체 가구 참고 범위이고, 재산은 주택·보증금·예금 등을 대략 합친 참고 범위다.
부채·공제·차량·가구 인정 범위를 반영한 소득인정액 계산은 구현하지 않는다.
저소득 신분·다문화가정 신분·수급 여부를 AI가 추정하거나 자동 확정하지 않는다.
개인 금융 범위와 문답 검토 기록은 Gemini/임베딩 입력에서 제외한다.
자유대화의 금융 관련 문장은 저장과 외부 AI 전송 전에 가리는 보조 처리를 적용했다. 완전한 개인정보 탐지기는 아니므로 정확한 금액·증빙을 자유대화에 입력하지 않는다.

추천의 관련도 점수에는 기존 관심·지역 외에 공개 주거/아동·돌봄 주제와 사용자 주거·자녀 상황의 관련성을 반영한다.
확인된 입력과 공고 주제의 연결 근거 및 **추가 확인이 필요한 조건**을 별도 제목으로 표시한다.
소득·재산 범위로는 가점·제외·자격 판정을 하지 않는다. 입력 범위를 저장했음을 안내하고 공식 소득인정액·재산 환산·공제 확인이 필요하다고 표시한다.
받는 지원은 중복 수혜 확인이 필요하다는 안내에 사용하며 자동 중복 수급 판정은 하지 않는다.

삭제 범위:

- **내 프로필 → 프로필 전체 삭제**는 프로필만 지운다. 계정·상담 기록·추천 이력·관심 공고는 남는다.
- 상담의 **이 상담 기록 삭제**를 펼쳐 확인한 뒤 개별 기록과 저장된 변경안을 삭제할 수 있다. 이미 승인한 프로필은 유지된다.
- 과거 검토 답변까지 지우려면 관련 상담 기록도 별도로 삭제한다. 소득·재산 값을 프로필에서 비운 것만으로 과거 기록이 자동 삭제되지는 않는다.

DB: 먼저 `sql/schema.sql`에 6개 nullable 필드와 CHECK를 정의하고 `sql/migrations/003_profile_intake.sql`에 기존 DB 추가 SQL을 작성했다.
필드는 household_size, children_count, housing_type, household_income_band, asset_band, receiving_supports다. 기존 테이블·RLS·관계는 유지한다.
현재 연결된 Supabase에서 `limit=0` 조회로 이 6개 컬럼이 준비된 것을 확인했다. 개인 값은 읽지 않았고 테스트 중 실제 프로필을 수정하지 않았다.
다른 새 환경에는 `003_profile_intake.sql` 전체를 SQL Editor에서 적용한다.

추가 API: `GET /intake/me` 질문/현재 프로필, `POST /intake/review` 검토 기록/변경안 생성,
`PUT /profile/me` 확인·버전 검사 후 직접 편집. 기존 프로필 CRUD와 상담 승인·삭제 API도 유지한다.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -q
node --test tests/frontend.test.cjs tests/chat.test.cjs tests/recommend_frontend.test.cjs tests/admin_frontend.test.cjs tests/intake_frontend.test.cjs
```

검증: Python 203개·Node 27개(총 230개) 통과. 모의 Chrome에서 첫 질문 자동 표시·출생연도 건너뛰기·지역/가구원/소득 범위 답변·검토·선택 항목만 승인·직접 편집·재진입 시 저장 정보 재질문 방지·로그아웃 제거를 확인했다.
프로필/상담 삭제는 외부 호출 없는 API와 204 응답 테스트로 확인했다. 이번 환경에서는 새 화면의 모바일 뷰포트 검증은 수행하지 않았다.
알림·정확한 수급 판정·소득인정액 계산은 이번 구현 범위에 포함하지 않는다.


### 프로필 저장 이후에는 대화 우선

프로필이 있는 회원은 `/chat` 진입 및 변경안 승인 직후 **저장된 정보로 상담하기** 안내를 본다.
일부 정보가 비어 있어도 초기 질문 목록을 자동으로 다시 시작하지 않는다.
처음 프로필이 없는 회원만 초기 문답을 자동으로 시작하며, 기존 회원은 **선택 문답으로 정보 보완하기**를 직접 눌러야 문답을 연다.

AI는 저장된 지역·관심·직업·가구원 수·자녀 수·주거 형태와 최근 대화를 참고해 현재 문의한 지원을 설명한다.
빈 프로필 필드를 순서대로 채우라는 고정 질문 지시를 제거했다. 이미 답한 정보는 반복하지 말고 현재 지원 안내에 필요한 추가 정보만 한 번에 하나 물어보도록 했다.
명확한 본인 사실이 새로 들어오면 기존 프로필과 다른 항목만 변경안으로 제시한다. 저장할 항목 선택과 명시적 승인 전에는 프로필을 수정하지 않는다.
소득·재산 범위 및 수급 내역은 외부 AI 입력에 포함하지 않는다. 금융 범위는 필요할 때 내 프로필/선택 문답으로 입력하며 범위만으로 수급자격을 확정하지 않는다.
근거 공고가 확보되지 않은 때도 창업 질문이나 일괄 정보 수집으로 돌아가지 않는다. 지역·주거·자녀 등 현재 질문에 필요한 안전한 후속 질문만 제시하거나 질문 없이 원문 확인을 안내한다.

추가 DB/SQL 변경은 없다. 서버 재시작 후 브라우저 새로고침으로 새 스크립트를 적용한다.
검증: Python 206개·Node 30개(총 236개) 통과. 실제 intake.js를 DOM 대역에서 실행해 프로필 보유·승인 직후 문답 미재개/신규 문답/로그아웃 정리를 확인했다.
가구·주거 문맥 전달, 금융 값 제외, 문맥에 맞는 후속 질문, 변경된 사실만 제안 및 승인 전 미변경도 자동 테스트로 확인했다. 이 변경에서 실제 Gemini/개인 데이터 저장은 실행하지 않았다.


### 상담 페이지와 입력 모달

**AI 상담** 메뉴는 `/chat` 페이지로 이동한다. **AI와 상담하기** 페이지에는 나의 프로필·초기 문답·상담 기록·답변·프로필 변경안 승인이 그대로 표시된다.
**상담할 내용 입력하기**를 누를 때만 질문 입력 폼이 모달로 열린다. 다른 화면에서도 오른쪽 아래 입력 버튼으로 이 폼을 열 수 있다.
모달에서 보낸 질문과 AI 답변·후속 질문·공고 근거를 바로 확인한다. 전송 즉시 본인 질문과 응답 대기 상태를 표시하며 실패해도 질문과 입력 내용을 유지한다. 프로필 변경안 승인은 상담 페이지에서 진행한다.
상담 페이지에 들어왔다고 모달을 자동으로 열지 않는다. 저장된 프로필과 기록은 로그인 확인 후 바로 조회한다.

닫기·Esc·바깥 배경으로 모달을 닫고 원래 화면으로 돌아온다. 같은 페이지에서는 작성 중인 문장을 유지하며, 로그아웃하면 내용을 지운다.
서버를 재시작하고 브라우저를 새로고침한다. DB/SQL 변경 없음.
검증: Python 208개·Node 37개 통과. 상담 본문이 모달 밖에 있고 입력 폼만 안에 있는지, 자동 열기 제거와 기존 프로필 흐름을 검증했다. 이번 수정의 실제 브라우저 조작은 미검증.

### 별도 상담 기록 창

AI와 상담하기 페이지의 **상담 기록 보기**를 누르면 별도 기록창을 연다. 목록에서 질문을 선택하면 지난 질문·답변·후속 질문·공고 근거를 확인한다. 더 최근 기록/이전 기록으로 10개씩 이동하고 새로고침할 수 있다. 기록 조회는 현재 채팅 목록 및 입력 초안과 별도로 동작한다. 닫기·Esc로 돌아오며 로그아웃/계정 변경 시 창과 내용을 정리한다. 채팅창 안의 대화 표시는 유지한다. API/DB 변경 없음.

검증: Python 209개·Node 43개 통과. 실제 브라우저 조작은 미검증.

### 상담 페이지 중복 표시 정리

AI와 상담하기 페이지의 질문·답변 및 왼쪽 기록 목록을 제거했다. 페이지에는 상담 시작, 내 정보, 선택 문답과 프로필 변경안 승인을 표시한다. 지난 대화 확인 및 기록 삭제는 별도 **상담 기록 보기** 창에서 진행하고, 현재 채팅창의 대화 표시는 유지한다. DB/API 변경 없음. 검증: Python 209개·Node 44개 통과. 실제 브라우저 조작은 미검증.

### 동일 프로필 변경안 표시

현재 조회된 상담 기록 중 기준 프로필 버전·상태·변경 값이 같은 변경안은 최신 기록 하나의 승인 폼만 표시한다. 근거 문구/항목 순서만 다른 경우도 중복으로 표시하지 않는다. 서로 다른 변경안과 전체 상담/채팅 기록은 유지하며 DB 기록은 삭제하지 않는다. 실제 사용자 DB의 중복 여부는 조회하지 않았으며 표시 로직을 수정했다.

### 승인 후 추천 결과와 상담 안내

프로필 변경안에서 저장 후 추천을 선택하면 결과를 별도 **저장한 정보로 받은 추천** 창으로 연다. 변경안에는 추천 결과 보기 버튼을 표시해 같은 페이지에서 다시 열 수 있다. 새로고침 후에는 맞춤 추천 화면에서 추천 이력을 확인한다.
과거 상담 본문 끝에 붙은 고정 미저장 안내는 화면에서 분리하고 해당 변경안의 applied 상태에 따라 저장 완료를 표시한다. 일부 항목만 승인했을 때는 실제 저장한 항목을 표시한다. 최종 신청자격과 수집 요약의 한계 안내는 삭제하지 않고 접힌 안내 사항으로 제공한다. 원본 상담 및 DB/API는 변경하지 않는다. 실제 브라우저 검증은 미실행.

### 승인 목록에는 현재 변경안만 표시

로그인 시 프로필 변경안 확인에는 현재 프로필 버전에 맞고 저장할 값이 다른 항목만 표시한다. 저장 완료/이전 버전 변경안은 승인 목록에서 제외하며 상담 기록은 그대로 유지한다. 저장 직후에는 긴 승인 폼 대신 완료 안내와 추천 결과 보기 버튼을 표시한다. 프로필 조회 실패 시 임의로 값이 같다고 판단하지 않으며 기존 승인 제한을 유지한다. 실제 브라우저/사용자 DB 검증은 미실행.

### 자연스러운 AI 상담

인사·감사·일상 및 일반 질문에는 Gemini의 자연스러운 답변을 유지하며 공고 검색과 프로필 수집을 강제하지 않는다. 지원 질문과 직전 공고에 이어지는 조건 질문은 서버의 주제/문맥 규칙으로 검색을 적용하고 기존 인용 검증을 유지한다. 검색 문서가 없을 때는 구체 공고·금액·기한을 만들지 않고 친절히 확인할 사항을 안내한다. Gemini에는 먼저 말에 반응하기, 필요 없는 추가 질문 생략, AI 정체성 유지 등을 지시했다.
프로필 변경안이 있을 때만 미저장 안내를 붙이고 일반 인사에는 지원 자격/검색 한계 고정 문구를 붙이지 않는다. 개인정보 가림과 명시적 승인 저장은 유지한다. 자연어 주제 구분은 규칙 기반이므로 모호한 질문은 실제 상담으로 추가 확인이 필요하다. DB 변경 없음. 실제 Gemini 응답 품질/브라우저 검증은 미실행.

### 대출 질문 의도 유지

대출·소득 등의 단어만으로 문장 전체를 가리던 오류를 수정했다. 신청 방법과 서류 등 일반 질문은 유지하고 금액 및 개인 금융 상태 표현을 가린다. 버팀목/대출 질문은 공고 검색 대상으로 처리한다. 근거가 없으면 금리·한도·자격을 확정하지 않고 공식 안내에서 확인할 순서를 안내한다. 과거에 질문 전체가 가려져 저장된 내용은 복원하지 않는다. 서버 재시작 후 새 질문으로 확인한다. Python 216개 테스트 통과, 실제 외부 AI/DB 검증은 미실행.

### UI 디자인

공통 디자인은 `static/css/theme.css`에 모았다. 아이보리 바탕·짙은 초록·살구색 강조를 사용하고 홈에 주거/교육/가족/창업 검색 바로가기를 배치했다. 상담·추천·공고·프로필·인증 화면의 카드/글자/입력/버튼/모달을 통일했다. 외부 폰트나 이미지 요청 없이 시스템 한글 글꼴과 CSS 장식을 사용한다.
모바일은 단일 열과 분야 카드 2열, 전체 화면 모달을 적용하며 44px 이상 버튼·17px 본문·포커스 및 모션 감소 설정을 지원한다. 실제 모바일 표시 확인은 남아 있다. API/권한/DB 변경은 없다. 서버 재시작 후 Ctrl+F5로 디자인을 확인한다. Python 216개 통과. 브라우저는 사용자 입력 충돌로 시각 검증을 완료하지 못했다.


### React + Tailwind 벤토 랜딩

홈 `/`는 지원ON 소개용 React 랜딩이다. 비대칭 벤토·얇은 테두리·은은한 그라데이션 제목을 적용했다. 현재 색상은 아래 전체 페이지 공통 디자인을 따른다. CSS/SVG와 예시 상담 UI만 사용하며 외부 스톡 이미지/폰트를 요청하지 않는다. 분야 탭은 검색 링크를 바꾸고 FAQ는 펼쳐 볼 수 있다. 로그인 상태에서는 시작 버튼이 상담으로 연결된다. 기존 기능 화면과 API는 유지하며 모든 화면의 시각 스타일은 공통 테마로 통일했다.

- 소스: `static/landing-src/Landing.jsx`, `landing.css`, `main.jsx`
- 빌드 설정: `vite.config.mjs`, `package.json`, `package-lock.json`
- 산출물: `static/landing/landing.js`, `landing.css`, `templates/index.html`

산출물이 포함되어 있으므로 기존 Python 서버를 실행하고 Ctrl+F5만 눌러도 새 홈을 볼 수 있다. `templates/index.html`은 생성 파일이므로 직접 수정하지 않고 React 소스를 수정한 뒤 재빌드한다.

Node.js/npm이 설치된 개발 환경에서는:

```powershell
npm ci
npm run build
npm run test:landing
```

현재 작업 환경에는 npm 명령이 없어 공식 npm 패키지를 `.tools/npm`에 준비했다(개발 도구 폴더는 Git 제외). 이 환경에서는 `node .tools/npm/package/bin/npm-cli.js run build`로도 빌드할 수 있다. 빌드에는 키/`.env`가 포함되지 않는다. Tailwind는 런타임 CDN 대신 CSS를 로컬로 생성하며, React는 빌드 시 생성한 HTML에 hydration을 연결한다. 사용한 공식 안내: [Tailwind Vite 설치](https://tailwindcss.com/docs/installation/using-vite), [React hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot).

검증: 프로덕션 빌드 성공, Python 216개·Node 59개 통과(총 275개). React 탭/검색 링크/인증 CTA 및 실제 생성 HTML hydration 확인. 모의 Chrome에서 다크 히어로와 데스크톱 벤토 렌더링 확인. 전체 모바일·hover·브라우저 클릭 확인은 사용자 입력 충돌로 미완료. 기존 상담 탭은 유지하고 테스트용 탭/모의 서버는 종료했다. DB/API 변경 없음.


### 현재 전체 페이지 디자인 — 차분한 밝은 슬레이트

`static/css/theme.css`의 공통 색상 토큰을 모든 페이지가 사용한다. 배경은 회백색(`#f0f3f4`), 본문은 짙은 남색(`#253a49`), 강조 버튼은 차분한 초록(`#246a57`)이다. 밝은 반투명 카드·얇은 테두리·부드러운 그림자·작은 초록 포인트로 진지하면서 편안한 분위기를 유지한다.

홈 전용 다크 색상/헤더/모달 덮어쓰기를 제거해 메뉴 이동 시 테마가 달라지지 않게 했다. React 랜딩의 벤토 구조·SVG/CSS 목업·FAQ·분야 선택은 유지한다. 로그인·회원가입·상담·공고 검색/상세·추천·관심 공고·프로필·관리자 화면, 채팅/기록/추천 모달도 같은 팔레트와 버튼·입력·카드 스타일을 사용한다.

React 소스를 변경한 경우 `npm run build`로 정적 산출물을 다시 만들고, 일반 서버에서는 Ctrl+F5로 새 CSS를 적용한다. 외부 폰트/이미지 요청이나 DB/API 변경은 없다. 빌드 성공·Python 216개·Node 59개 통과. 모의 Chrome에서 홈/공고 검색/로그인 간 일관성 확인. 전체 모바일와 인증 후 모든 화면·모달의 실제 시각 확인은 남아 있다.

### Awwwards 참고 편집형 UI

큰 제목·여백·번호형 섹션과 CSS/SVG 연결선으로 지원ON의 고유한 탐색 보드를 구성했다. 홈에서 주거/생계/교육/창업을 선택하면 실제 검색으로 이어진다. 일반 페이지에도 같은 메뉴 밑줄·제목·카드·입력·모달 스타일을 적용한다. 밝고 진지한 세이지/그린 분위기를 유지하며 외부 작품 이미지/코드는 사용하지 않았다. 참고 분석과 검증 범위는 `docs/ui_design_review.md`에서 확인한다. 정적 산출물을 포함하므로 서버를 실행한 뒤 Ctrl+F5로 적용한다. DB/API 변경 없음.

### 카드·항목 경계

공통 그림자 토큰(--shadow-card/--shadow-card-hover/--shadow-inset-card)을 추가했다. 패널·공고·벤토·탐색 보드·FAQ는 배경보다 밝은 표면과 두 겹 그림자로 구분하며, 변경안/프로필/관리자 입력 항목 및 대화/기록 내부 항목은 더 약한 그림자로 층을 나눴다. 모바일은 그림자 범위를 줄이고 Hover 없이도 기본 경계가 보이게 했다. 빌드·Python 216개·React 2개 검증 통과. 실제 브라우저에서 그림자 강도는 미확인.


### 디자인 스킬 적용 — 모바일 중심 UI

사용자가 선택한 `ui-ux-pro-max`, `frontend-design`을 Codex 전역 스킬 폴더에 설치하고 지침을 읽어 적용했다. 원본은 각각 [NextLevelBuilder UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)이다. 설치된 스킬은 다음 대화부터 자동 검색 대상에도 나타난다. 프로젝트의 최종 선택·팔레트·화면 구성은 `design-system/supporton/MASTER.md`에 기록했다. 기존 사용자 선호와 저장소 규칙을 우선한다.

모바일에서는 브랜드와 메뉴 버튼을 먼저 표시하고 기존 모든 메뉴는 펼쳐서 사용할 수 있다. 화면 아래에는 홈/지원 찾기/AI 채팅/맞춤 추천/내 정보 다섯 동선을 제공한다. **AI 채팅**은 기존 공통 모달을 열며, AI 상담 페이지는 펼친 메뉴에서 이동한다. 일반 데스크톱 메뉴와 상담 버튼은 유지한다. JavaScript가 없으면 접이식 버튼을 감추고 기존 메뉴 링크를 표시한다.

첫 화면은 짧은 한글 설명과 하나의 주 CTA를 중심으로 정리했다. 모바일에서 큰 연결선 장식은 감추고 관심 분야를 아이콘과 큰 버튼으로 선택한다. 카드/입력/FAQ/모달의 그림자·간격·대비는 공통 토큰으로 통일했다. 기본 글꼴은 외부 요청 없이 시스템 한글 글꼴을 사용한다. 하단 안전영역, 키보드 포커스, Esc 닫기와 모션 감소를 지원한다.

검증: `npm run build`, `npm run test:frontend` (Node 61개), Python unittest 216개 통과. Chrome DevTools 375×812에서 첫 화면과 하단 메뉴 표시 확인. 실제 iOS/Android·가로 모드·전체 로그인 후 모바일 흐름은 아직 별도 확인이 필요하다. 주요 색상 토큰 대비는 본문 12.04:1/보조 4.99:1/주 버튼 6.41:1이며 모든 화면의 합성 대비를 인증한 것은 아니다. 테스트 탭과 서버는 정리했다. 사용자 데이터·Gemini·DB/API 변경 없음.

기존 Python 서버 실행 후 Ctrl+F5로 새 화면을 적용한다. 소스를 바꾸면 재빌드하고, 생성된 `templates/index.html`과 `static/landing/`도 함께 반영한다.


### 확정 브랜드: 2번 ‘지원을 켜다’ 워드마크

사용자가 선택한 2번 시안을 바탕으로 글자 중심 지원ON 로고를 SVG로 제작했다. 한글 이름과 굵은 ON, O 위 살구색 활성점으로 구성한다. 기존 잎사귀 심벌은 제거했다. 공통 헤더를 통해 모든 페이지에 같은 로고를 제공하며 파비콘도 ON 모노그램으로 교체했다.

- 기본 워드마크: `static/brand/wordmark.svg`
- 어두운 배경용 워드마크: `static/brand/wordmark-reverse.svg`
- 브라우저 아이콘: `static/brand-mark.svg`

주 색상은 #164D49, 회백색 #F3F6F5, 세이지 #E1ECE8, 작은 포인트는 살구색 #E5B38E다. 로고 한글은 시스템 한글 글꼴을 사용하고 ON은 벡터 도형으로 제작해 외부 폰트를 요청하지 않는다. SVG는 브라우저에서 열거나 다른 크기로 사용할 수 있다. 사용자 선택 방향을 구현한 버전이며 별도 문 모양 심벌은 사용하지 않는다.

빌드·Python 216개·Node 61개 통과. 기본 헤더 표시를 모의 브라우저에서 확인했고, 마지막으로 O의 작은 크기 가독성을 보정했다. 최종 모바일/역상 로고 시각 확인은 남아 있다. DB/API 변경 없음. 서버 재시작 후 Ctrl+F5로 새 로고를 확인한다. 파비콘이 남아 있으면 탭을 다시 연다.

### 브랜드 색상의 전체 화면 반영 보강

로고/작은 포인트 외에 메인의 회백·청록 소개 영역, 짙은 청록 추천 카드, 살구색 근거 카드/CTA와 로그인·회원가입 소개에도 팔레트를 적용했다. 기능 화면의 입력·안내·변경안·모달·메뉴는 같은 색상 역할을 사용한다. 기존 초록색 하드코딩을 정리하고 오류 색상의 의미는 보존한다. Tailwind 유틸리티를 CSS layer로 분리해 홈의 공통 레이아웃 덮어쓰기를 방지했다. 테마/랜딩 자산 URL의 버전을 갱신해 일반 새로고침에도 새 스타일을 요청한다. 빌드·테스트 277개 통과, 모의 Chrome 메인 카드/로그인 소개 시각 확인. 전체 모바일 시각 확인은 남아 있다.
