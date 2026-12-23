# 지원ON 적용 기준과 기존 프로젝트 참고 자료

## 현재 지원ON 작업 기준

아래 기존 프로젝트 분석은 의류 카탈로그 프로젝트의 기록이며 지원ON의 구현 완료 상태를 의미하지 않는다. 기존 분석 본문은 참고용으로 보존한다.

지원ON의 기능과 6개 테이블은 `지원ON_개인실습과제_요약서.md`와 `sql/schema.sql`을 따른다. Backend 구조는 기존 프로젝트의 네 계층을 적용한다.

| 경로 | 역할 |
|---|---|
| `src/api/` | DB·Supabase Auth·Gemini·기업마당·임베딩 연결 및 호출 |
| `src/db/` | 테이블별 CRUD와 문서 DB 검색. `src/api/db_api.py`에서 연결 사용 |
| `src/app/` | HTTP 요청·인증과 기능 처리 순서 조합. `main.py`가 통합 진입점 |
| `src/model/` | Pydantic 요청·응답 검증. 실제 테이블 정의는 SQL에서 관리 |

- 설정: `src/api/config.py`, DB 연결: `src/api/db_api.py`, AI 호출: `src/api/llm_api.py`.
- 추천·RAG 기능은 app에서 외부 호출과 DB 처리를 조합하며 별도 services 계층은 두지 않는다.
- templates/, static/, sql/, tests/는 저장소 루트에 유지한다.
- 예: `app/chat_app.py` → `db/chat.py`(이전 상담 조회) → `api/llm_api.py`(응답 생성) → `db/chat.py`(상담 저장).
- 상담 데이터는 `chat_history`를 사용한다. 아래 기존 예제의 `aichat`, `board`, `item`, `item_variant`는 지원ON 테이블이 아니다.
- 환경 설정·인증·프로필·공고 수집/조회·추천 및 대화형 프로필 보완 상담을 구현했다. 상담은 본인 기록/프로필을 참고하고 사용자가 별도로 확인한 변경안만 저장한다. chat_history.profile_proposal 컬럼 추가를 적용했다. 실제 Gemini 가상 상담과 자동 테스트를 확인했으며 개인 상담 저장/승인은 사용자 테스트 대상이다. 수집된 공고 요약 기반 RAG를 연결했다. 실제 임베딩·검색·인용을 검증했고 첨부 PDF 원문·화면 연결은 후속 작업이다.
- Backend·Frontend 작업 전 각 계획서를 갱신하고 DB 작업은 schema.sql을 먼저 반영한다. 기존 스키마 변경은 최소화한다.
- 구체적인 전체 폴더 트리는 요약서와 README.md를 기준으로 한다.
- 현재 홈·회원가입·로그인 화면을 layout.html + pages_app.py + 공통 CSS/JS로 제공한다. 기존 Auth API에 연결하고 현재 탭에서 인증을 유지한다. AI 상담·프로필·공고 화면 연결은 다음 단계다.
- RAG 대상·기간 질문은 공고별 문서 필드에서 정리하고 실제 대상/기간 구절을 인용한다. 제목만 인용한 근거는 충분한 내용 근거로 처리하지 않는다. 변경안 승인 흐름과 기존 DB 스키마는 유지한다.

---

## 기존 프로젝트 분석 원문

아래 내용은 다른 Codex에 그대로 전달할 수 있는 프로젝트 분석 자료입니다. src의 Python 파일 13개, 총 554줄을 모두 확인했고, 의존성·DB 스키마·프론트엔드 연결 코드도 함께 확인했습니다.

분석은 현재 소스 코드 기준입니다. 실제 Supabase 연결이나 유료 LLM 호출은 실행하지 않았으며, Python 파일 전체의 구문 분석은 통과했습니다. 프로젝트 파일은 수정하지 않았습니다.

———

1. 프로젝트 개요

이 프로젝트는 FastAPI와 Supabase를 사용하는 의류 상품 카탈로그 웹 애플리케이션이다.

현재 구현된 주요 기능은 다음과 같다.

- 공개 상품 목록 및 상세 조회
- 상품 카테고리 필터
- 상품 등록·부분 수정·삭제
- 상품 공개·비공개 관리
- 색상·사이즈별 상품 옵션과 재고 관리
- 게시판 CRUD
- 사용자별 대화 기록을 참고하는 Gemini AI 채팅
- HTML 페이지 및 CSS·JavaScript 정적 파일 제공
- Swagger API 문서 및 서버 상태 확인

장바구니·주문·결제·회원가입·로그인은 현재 src에 구현되어 있지 않다.

2. 사용 기술과 적용 위치

| 기술 | 실제 사용 방식 |
|---|---|
| Python | 백엔드 전체 구현. README는 Python 3.12 실행을 안내 |
| FastAPI | HTTP API, 요청 검증 연동, 의존성 주입, API 문서 생성 |
| Uvicorn | FastAPI 실행 서버. requirements.txt에 선언 |
| Pydantic v2 방식 | BaseModel, Field, ConfigDict, model_dump()로 요청 검증·직렬화 |
| Supabase Python SDK | create_client()와 .table()을 이용한 DB 접근 |
| PostgreSQL | Supabase DB의 실제 스키마와 제약 조건 |
| PostgREST 클라이언트 | Supabase 데이터 조회·변경 및 DB 오류 코드 처리 |
| Google Gen AI SDK | 실제 채팅 API의 Gemini 호출 |
| OpenAI Python SDK | 공통 LLM 함수의 OpenAI 분기에서 Responses API 호출 |
| Ollama HTTP API | Qwen·KT·LG 로컬 모델 호출 분기 |
| python-dotenv | .env 환경 변수 로드 |
| Python urllib.request | 별도 HTTP 라이브러리 없이 Ollama에 POST 요청 |
| Python string.Template | 공통 HTML 레이아웃에 페이지 내용 삽입 |
| Python decimal.Decimal | 상품 rate의 소수 정밀도 검증 |
| Python uuid.UUID | 상품 옵션 ID의 UUID 형식 검증 |
| Python hmac.compare_digest | 상품 관리 API 키 비교 |
| HTML·CSS·Vanilla JavaScript | 별도 frontend 디렉터리의 화면과 API 호출 |

직접 선언된 의존성 범위는 다음과 같다.

fastapi>=0.115,<1
uvicorn>=0.30,<1
openai>=1.66,<3
google-genai>=1.0,<3
python-dotenv>=1.0,<2
supabase>=2.16,<3

Pydantic과 PostgREST는 코드에서 직접 import하지만 requirements.txt에는 개별 항목으로 선언되어 있지 않다. 설치된 패키지의 정확한 버전은 이번 분석에서 확인하지 않았다.

3. 코드 구조와 계층별 책임

src/
├─ api/
│  ├─ db_api.py          # Supabase 연결, 시간·ID 유틸리티
│  └─ llm_api.py         # LLM 제공자별 호출 통합
├─ app/
│  ├─ main.py            # 통합 FastAPI 앱, HTML·정적 파일 제공
│  ├─ aichat_app.py      # AI 채팅 API
│  ├─ board_app.py       # 게시판 API
│  └─ item_app.py        # 상품·옵션·재고 API, 관리자 인증
├─ db/
│  ├─ aichat.py          # 대화 기록 저장·조회
│  ├─ board.py           # 게시판 DB CRUD
│  └─ item.py            # 상품·옵션 DB 처리
├─ model/
│  ├─ AiChatModel.py     # 채팅 요청 모델
│  ├─ BoardModel.py      # 게시판 요청 모델
│  └─ itemModel.py       # 상품·옵션 요청 모델
└─ test/
   └─ app.py             # 터미널 대화 실행 프로그램

기본 요청 처리 흐름은 다음과 같다.

브라우저 요청
  → FastAPI 라우트(src/app)
  → Pydantic 요청 검증(src/model)
  → DB 함수(src/db) 또는 LLM 함수(src/api)
  → Supabase / 외부 AI / 로컬 Ollama
  → 응답 반환

API·검증 모델·DB 접근 코드가 분리되어 있다. 별도의 서비스 계층이나 ORM은 없으며, 기능 처리 순서는 라우트 함수에서 직접 조합한다.

4. 통합 서버 및 페이지 제공

근거: src/app/main.py

FastAPI(title="Total API Server")를 통합 진입점으로 사용한다.

각 기능 파일에서도 별도 FastAPI 인스턴스를 만들고, 통합 앱은 해당 인스턴스의 .router를 include_router()로 포함한다.

| 구성 | URL 접두사 | Swagger 그룹 |
|---|---|---|
| AI 채팅 | /aichat | Ai Chat |
| 게시판 | /board | Board API |
| 상품 | /item | Item API |

별도 기능 앱을 mount()하는 구조가 아니라 라우터를 통합하는 구조다.

HTML 페이지는 다음과 같이 제공한다.

| 경로 | 기능 |
|---|---|
| / | 쇼핑몰 홈 |
| /chat | AI 채팅 화면 |
| /boards | 게시판 화면 |
| /items | 상품 화면 |
| /assets | CSS·JavaScript 정적 파일 |
| /health | {"status":"ok"} 반환 |

render_page()는 요청마다 다음 작업을 수행한다.

1. frontend/layout.html을 UTF-8로 읽는다.
2. 해당 페이지 HTML을 읽는다.
3. Template.substitute()로 page, title, content를 삽입한다.
4. HTMLResponse를 반환한다.

Jinja2나 React를 사용하지 않는다. /health는 앱 응답 여부만 확인하며 DB·LLM 연결을 검사하지 않는다.

5. AI 채팅 기능

근거: src/app/aichat_app.py

API:

POST /aichat/
Content-Type: application/json

요청 예시:

{
  "user_id": "browser-user-id",
  "question": "이전에 어떤 이야기를 했지?"
}

요청 모델:

class AiChatModel(BaseModel):
    user_id: str = Field(min_length=1)
    question: str = Field(min_length=1)

처리 순서:

1. user_id에 해당하는 최근 대화 최대 15개 조회
2. 한국어 도우미 지시문 작성
3. 현재 질문과 조회된 대화 기록을 문자열 프롬프트에 삽입
4. ask_llm(prompt, "gemini") 실행
5. 사용자 ID·질문·답변·모델명을 DB에 저장
6. 답변 문자열 반환

응답은 객체가 아닌 JSON 문자열이다.

"안녕하세요. 무엇을 도와드릴까요?"

대화 저장은 src/db/aichat.py가 담당한다.

| 함수 | 역할 |
|---|---|
| create_chat() | aichat 테이블에 대화 1건 저장 |
| list_chat() | 사용자별 대화 조회, 기본 최대 10건 |

기억해야 할 세부 동작:

- API에서는 15건, 터미널 프로그램에서는 10건을 조회한다.
- 대화는 created_at 내림차순으로 가져온다.
- 오래된 순서로 재정렬하지 않고 그대로 프롬프트에 넣는다.
- 대화 전체 행을 Python 리스트·딕셔너리의 문자열 표현으로 삽입한다.
- 역할별 메시지 배열이나 토큰 기반 히스토리 절삭은 구현되어 있지 않다.
- list_chat()에 빈 사용자 ID를 주면 전체 사용자의 최근 기록을 조회하지만, 이 함수 자체를 공개한 조회 API는 없다.
- 현재 AI는 상품 DB를 검색하지 않는다. 상품 추천용 RAG나 도구 호출 기능도 없다.
- user_id는 요청자가 전달하는 값이며 인증된 회원 ID가 아니다.

6. 공통 LLM 연동 코드

근거: src/api/llm_api.py

공통 인터페이스:

ask_llm(prompt, provider="openai")

공통 반환 형식:

{
  "model": "실제 사용 모델명",
  "answer": "응답 텍스트"
}

| provider | 호출 방식 | 모델 설정 |
|---|---|---|
| openai | client.responses.create() | OPENAI_MODEL |
| gemini | client.models.generate_content() | GEMINI_MODEL |
| qwen | Ollama /api/generate | qwen2.5:0.5b |
| kt | Ollama /api/generate | hf.co/mykor/Midm-2.0-Mini-Instruct-gguf:Q4_K_M |
| lg | Ollama /api/generate | hf.co/LGAI-EXAONE/EXAONE-4.0-1.2B-GGUF:Q4_K_M |

OpenAI 분기:

- API 키·모델명 필수
- 타임아웃 45초
- SDK 재시도 0회
- 최대 출력 1,200토큰
- store=False 전달
- 응답 상태가 incomplete이면 오류 처리

Gemini 분기:

- API 키·모델명 필수
- HTTP 타임아웃 30,000ms
- 최대 출력 1,200토큰
- MAX_TOKENS 종료 사유 검사
- 컨텍스트 관리자로 클라이언트 종료

Ollama 분기:

- 127.0.0.1로 접속
- 기본 포트 11434
- 포트가 ASCII 십진수이며 1~65535인지 검증
- JSON POST 요청
- stream=False
- num_predict=1200
- 타임아웃 180초
- done_reason == "length"이면 오류 처리

공통 검증:

- 공백뿐인 프롬프트 거부
- 미지원 제공자 거부
- 응답이 문자열인지 확인
- 비어 있거나 공백뿐인 답변 거부

실제 채팅 API와 터미널 프로그램은 모두 Gemini를 명시적으로 선택한다. 다중 제공자 연동 코드는 있지만 사용자가 HTTP 요청에서 제공자를 선택하는 기능은 없다.

또한 미지원 제공자 오류 문구에는 lg가 빠져 있다. 실제 분기에서는 lg를 지원한다.

7. 게시판 CRUD

근거: src/app/board_app.py

| 메서드 | 전체 경로 | 기능 |
|---|---|---|
| GET | /board/get/{board_id} | 게시글 상세 |
| GET | /board/getall | 전체 게시글 |
| GET | /board/ghetall | 목록 조회 호환 별칭, Swagger에서 숨김 |
| POST | /board/create | 게시글 등록 |
| PUT | /board/modify/{board_id} | 제목·내용 수정 |
| DELETE | /board/delete/{board_id} | 게시글 삭제 |

등록·수정 요청:

{
  "title": "공지사항",
  "content": "게시글 내용"
}

BoardModel은 제목과 본문을 필수 문자열로 받고 각각 최소 길이 1을 검사한다.

DB 처리 특징:

- 게시글 ID는 한국 시간 기반 날짜 문자열로 생성한다.
- 수정·삭제 모두 .eq("id", board_id)로 대상 행을 제한한다.
- 목록 조회에 정렬·검색·페이지네이션이 없다.
- 작성자·등록일·수정일 컬럼은 제공된 게시판 스키마에 없다.
- 게시판 API에는 인증·권한 검사가 없다.
- 상세 조회에서 게시글이 없으면 404를 반환한다.
- 수정·삭제는 결과의 [0]에 접근하므로 없는 ID에서 일관된 404 처리가 되지 않는다.
- DB 함수 일부는 광범위한 except:로 예외를 일반 메시지로 바꾼다.

게시판 등록은 별도 상태 코드를 선언하지 않아 기본 200을 사용한다.

8. 상품·옵션·재고 API

근거: src/app/item_app.py

| 메서드 | 전체 경로 | 기능 | 관리자 인증 |
|---|---|---|---|
| GET | /item/getall | 공개 상품 목록 | 불필요 |
| GET | /item/get/{item_id} | 공개 상품 상세와 옵션 | 불필요 |
| POST | /item/create | 상품 등록 | 필요 |
| PUT | /item/modify/{item_id} | 상품 부분 수정 | 필요 |
| DELETE | /item/delete/{item_id} | 상품 삭제 | 필요 |
| POST | /item/{item_id}/variants | 옵션 등록 | 필요 |
| PATCH | /item/{item_id}/variants/{variant_id} | 옵션 재고 설정 | 필요 |

상품 조회:

- is_published=True인 상품만 조회한다.
- 비공개 상품의 상세 조회도 404로 처리한다.
- 목록은 created_at 내림차순, id 오름차순으로 정렬한다.
- category를 전달하면 정확히 일치하는 카테고리로 필터링한다.
- 카테고리 요청값의 앞뒤 공백을 제거한다.
- 페이지네이션은 없다.

상품 상세에서는 다음 관계 조회를 사용한다.

.select("*,variants:item_variant(id,color,size,stock)")

상품 데이터에 variants 배열을 포함시키는 Supabase 관계 조회다.

상품 등록:

- 요청의 id가 없거나 null이면 날짜 기반 문자열 ID 생성
- 등록·수정 시각은 DB 기본값 사용
- 공개 여부를 생략하면 DB 기본값인 false 적용
- 명시적으로 is_published: true를 보내면 공개 상태로 등록 가능
- 성공 상태 코드 201

상품 수정:

- PUT 메서드를 사용하지만 실제 동작은 부분 수정이다.
- model_dump(mode="json", exclude_unset=True)로 전달된 필드만 추출한다.
- 생략한 필드는 유지하고, 명시적으로 보낸 null은 수정값에 포함한다.
- 빈 객체 {}는 422로 거부한다.
- 수정 시 updated_at을 UTC 현재 시각으로 갱신한다.
- 수정 대상이 없으면 404다.

상품 삭제:

- 실제 DB 행을 삭제한다.
- 옵션이 연결된 상품은 외래 키 제약으로 삭제가 막힌다.
- 해당 오류 코드 23503을 HTTP 409로 변환한다.
- 응답 메시지에서 상품 공개 해제를 안내한다.
- 옵션 삭제 API는 현재 없다.

옵션 등록:

{
  "color": "검정",
  "size": "M",
  "stock": 10
}

- 상품 ID는 URL에서 받는다.
- 색상·사이즈 필수
- 재고 생략 시 0
- 없는 상품의 외래 키 오류는 404
- 같은 상품의 같은 색상·사이즈 중복은 409
- 성공 상태 코드 201

옵션 재고 수정:

{
  "stock": 7
}

- 옵션 ID는 UUID 형식으로 검증한다.
- 상품 ID와 옵션 ID를 함께 조건으로 사용한다.
- 재고를 요청한 값으로 덮어쓴다.
- 증감 처리나 주문에 따른 재고 차감 기능은 없다.
- 수정 대상 옵션이 없으면 404다.

9. 상품 데이터 검증

근거: src/model/itemModel.py

| 필드 | 자료형·제약 |
|---|---|
| name | 문자열 또는 null, 생략 가능 |
| price | 정수 또는 null, -2,147,483,648~2,147,483,647 |
| rate | Decimal 또는 null, 전체 최대 5자리·소수 최대 2자리 |
| category | 문자열 또는 null |
| description | 문자열 또는 null |
| image_url | HTTP·HTTPS URL 또는 null |
| is_published | bool, 모델 기본값 false |
| id | 등록에서만 허용, 문자열 또는 null |
| color, size | 앞뒤 공백 제거 후 최소 1글자 |
| stock | 0~2,147,483,647 정수 |

모델 상속 구조:

ItemModel
  └─ ItemUpdateModel
       └─ ItemCreateModel

중요한 특성:

- 상품 및 옵션 모델은 extra="forbid"로 미정의 필드를 거부한다.
- 채팅·게시판 모델에는 같은 설정이 없다.
- 상품명은 필수값이 아니다.
- 가격은 현재 음수도 허용한다.
- rate의 비즈니스 의미나 0~100 범위 제한은 코드에 정의되어 있지 않다.
- strict 모드는 지정하지 않았으므로 Pydantic 기본 변환 규칙이 적용된다.
- 채팅·게시판의 min_length=1은 공백 문자열 자체를 막지는 않는다.

10. 상품 관리자 인증

근거: src/app/item_app.py

관리자 인증은 고정 API 키 방식이다.

X-Catalog-Admin-Key: 서버에 설정한 관리 키

동작:

1. APIKeyHeader(auto_error=False)로 헤더를 받는다.
2. CATALOG_ADMIN_KEY 환경 변수를 읽는다.
3. compare_digest()로 전달된 키를 비교한다.
4. Depends(require_catalog_admin)로 변경 API 실행 전에 검사한다.

상태 코드:

| 조건 | 응답 |
|---|---|
| 서버 관리자 키 미설정 | 503 |
| 요청 키 누락 또는 불일치 | 403 |
| 일치 | 요청 처리 진행 |

Swagger Authorize에서 키를 입력할 수 있도록 보안 스키마가 선언되어 있다.

이 인증은 상품·옵션 변경에만 적용된다. 회원 인증, JWT, OAuth, 사용자별 역할 관리 기능은 없다.

11. Supabase 연결과 공통 유틸리티

근거: src/api/db_api.py

get_client():

- SUPABASE_URL과 SUPABASE_SERVICE_ROLE_KEY를 환경 변수에서 읽는다.
- 필수 설정이 없으면 예외를 발생시킨다.
- create_client(url, key)로 클라이언트를 만든다.
- 코드상 캐싱이나 싱글턴 없이 호출할 때마다 생성한다.
- 클라이언트 생성 실패 메시지를 일반 설정 오류로 바꾼다.
- 클라이언트 생성만으로 실제 DB 연결 상태를 검증하지는 않는다.

시간 관련 함수:

| 함수 | 동작 |
|---|---|
| get_ko_time() | ISO 날짜를 UTC+9로 변환해 한국어 날짜 문자열 반환 |
| get_date_key() | KST 현재 시각을 YYYYMMDDHHMMSSffffff 형식으로 반환 |

get_date_key()는 게시글 ID와 자동 생성 상품 ID에 사용한다. UUID나 DB 시퀀스 기반 키는 아니다. get_ko_time()은 현재 확인한 src 내부에서 호출되지 않는다.

12. 데이터베이스 구조

기준: sql/schema.sql

| 테이블 | 주요 컬럼 |
|---|---|
| aichat | UUID id, user_id, question, answer, model, created_at |
| board | text PK id, 필수 title, 필수 content |
| item | text PK id, name, price, rate, created_at, updated_at, category, description, image_url, is_published |
| item_variant | UUID PK id, 상품 FK item_id, color, size, stock |

관계:

item 1 ─── N item_variant

옵션 테이블의 DB 제약:

- item_id는 존재하는 상품을 참조해야 한다.
- 같은 (item_id, color, size) 조합은 중복 불가
- 색상·사이즈는 빈 문자열 불가
- 색상·사이즈의 앞뒤 공백 불가
- 재고는 음수 불가
- 상품 삭제 시 옵션 자동 삭제 설정은 없음

Pydantic 검증과 DB 제약을 함께 사용한다.

스키마에서는 board, item, item_variant에 RLS를 활성화한다. 정책 생성문과 aichat RLS 활성화문은 포함되어 있지 않다. 서버는 서비스 권한용 키를 사용하므로, RLS 활성화만으로 서버 API의 사용자별 접근 권한이 구현되는 것은 아니다.

실제 운영 DB에 이 스키마가 적용되었는지는 이번 분석으로 확정할 수 없다.

13. 환경 변수

| 변수 | 용도 |
|---|---|
| SUPABASE_URL | Supabase 프로젝트 주소 |
| SUPABASE_SERVICE_ROLE_KEY | 백엔드 DB 접근 키 |
| CATALOG_ADMIN_KEY | 상품·옵션 변경 API 인증 |
| GEMINI_API_KEY | Gemini 인증 |
| GEMINI_MODEL | Gemini 모델 ID |
| OPENAI_API_KEY | OpenAI 인증 |
| OPENAI_MODEL | OpenAI 모델 ID |
| OLLAMA_PORT | 로컬 Ollama 포트, 기본 11434 |

load_dotenv()는 DB·LLM 공통 모듈에서 호출된다. 실제 비밀값은 확인하거나 문서에 포함하지 않았다.

14. 터미널 실행 코드와 테스트 현황

근거: src/test/app.py

이 파일은 자동화 테스트가 아닌 대화형 CLI 프로그램이다.

동작:

1. 사용자 ID를 "kim"으로 고정
2. while True에서 질문 입력
3. 최근 대화 10건 조회
4. Gemini 호출
5. 대화 저장
6. 모델명과 답변 출력

종료 명령, 예외 복구, 테스트 assertion은 없다.

현재 src에는 pytest 기반 자동화 테스트나 HTTP API 회귀 테스트가 없다. 이번 확인에서는 13개 Python 파일 모두 AST 구문 분석을 통과했다. API 실행 결과·외부 서비스 응답·실제 DB 제약 동작은 별도 검증이 필요하다.

15. 프론트엔드와 백엔드 연결

src의 페이지 제공 방식을 해석하기 위해 frontend/assets/site.js도 확인했다.

- 채팅은 /aichat/에 JSON POST
- 브라우저에서 생성한 사용자 식별값을 localStorage에 보관
- 이 식별값은 로그인 인증 수단이 아님
- 게시판 화면은 목록·상세 조회 사용
- 상품 화면은 목록·상세·옵션 재고 조회 사용
- 상품 카테고리는 현재 브라우저가 전체 목록을 받은 뒤 로컬 필터링
- 백엔드의 category 쿼리 기능과 프론트의 필터 방식은 별개
- 홈 화면은 전체 상품 목록을 받은 뒤 처음 4개만 표시
- 상품 관리 화면은 없으며 Swagger를 통한 관리 흐름을 문서에서 안내
- AI 응답은 스트리밍 없이 전체 답변을 받은 뒤 표시

16. 다음 Codex가 반드시 알아야 할 현재 한계

1. 외부 서비스 오류 처리가 통일되어 있지 않다.
   채팅의 DB 조회·LLM 호출·DB 저장 예외는 라우트 밖으로 전파된다. 공통 예외 핸들러나 단계별 오류 응답이 없다.
2. AI 응답 생성과 저장은 하나의 트랜잭션이 아니다.
   모델 호출이 성공해도 저장이 실패하면 사용자에게 답변이 반환되지 않을 수 있다.
3. 채팅 사용자 격리는 전달된 user_id에 의존한다.
   요청자가 다른 ID를 전달하는 것을 인증으로 막지 않는다.
4. 게시판 변경 API는 인증이 없다.
   현재 코드상 등록·수정·삭제를 제한하는 권한 검사가 없다.
5. 게시판 수정·삭제의 없는 ID 처리가 불완전하다.
   상세 조회와 달리 빈 DB 결과를 404로 변환하지 않는다.
6. 목록 API에 페이지네이션이 없다.
   상품과 게시판은 전체 결과를 조회한다.
7. 상품 재고는 단순 수량 설정 기능이다.
   주문·예약·동시 차감·재고 변경 이력 기능은 없다.
8. 응답 모델을 별도로 정의하지 않았다.
   대부분 DB 결과를 그대로 반환하며 response_model로 응답 필드를 제한하지 않는다.
9. 동기 호출 구조다.
   라우트는 def이며 DB와 LLM SDK도 동기 방식이다. 별도 작업 큐·백그라운드 처리·스트리밍은 없다.
10. 기존 설명 문서 일부가 현재 코드보다 오래됐다.
    PROJECT_REVIEW.md에 적힌 게시판 수정·삭제 필터 누락, 목록 URL, 스키마 누락 설명 일부는 현재 소스와 일치하지 않는다. 다음 작업에서는 현재 코드를 우선 기준으로 삼아야 한다.

17. Codex에 전달할 작업 기준

> 이 프로젝트는 FastAPI 통합 서버와 Supabase DB를 사용하는 의류 상품 카탈로그 애플리케이션이다. src/app은 HTTP 처리, src/model은 Pydantic 요청 검증, src/db는 Supabase 데이터 접근, src/api는 DB 연결과 LLM 연동을 담당한다.
>
> 실제 채팅 API는 Gemini로 고정되어 있지만 공통 LLM 함수에는 OpenAI·Gemini·Ollama 기반 Qwen·KT·LG 분기가 있다. 상품 조회는 공개 상품만 반환하고, 상품·옵션 변경은 별도 관리자 API 키를 요구한다. 게시판과 채팅에는 회원 인증이 없다.
>
> 기존 라우트와 부분 수정 동작, 상품 공개 정책, 옵션 중복·재고 제약을 이해한 상태에서 작업해야 한다. DB 변경은 sql/schema.sql과 함께 관리한다. 실제 DB 스키마 적용 여부와 외부 서비스 동작은 별도로 확인해야 하며, 과거 점검 문서보다 현재 소스 코드를 우선한다.