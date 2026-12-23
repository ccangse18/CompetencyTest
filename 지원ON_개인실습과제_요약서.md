# 3차 취업 준비 역량 테스트 — 개인 실습 과제

- 제출자: [이름 입력]
- 제출일: [제출일 입력]
- 프로젝트명: 지원ON (SupportON)

## 1. 주제

### AI 기반 맞춤형 정부지원사업 추천 서비스

정부 및 공공기관의 지원사업 공고를 Open API로 수집하여 검색할 수 있도록 하고, 회원가입 후 사용자가 등록한 연령, 거주 지역, 직업, 사업자등록 여부, 업종 및 관심 분야를 바탕으로 적합한 지원사업을 추천하는 웹 서비스를 개발한다.

사용자가 여러 기관의 홈페이지를 직접 방문하지 않고도 지원사업의 신청 조건, 지원 내용, 신청 기간 및 공식 공고를 확인할 수 있도록 한다. Python을 이용하여 명확한 신청 조건을 우선 필터링하고, Gemini API 및 RAG를 활용하여 추천 이유와 신청 시 확인해야 할 사항을 안내한다.

**주요 기능**

- 회원가입 및 로그인
- 사용자 프로필 등록, 조회, 수정, 삭제(CRUD)
- 기업마당 Open API를 통한 정부지원사업 공고 수집 및 저장
- 지원사업 목록, 상세 조회 및 검색·필터링
- 개인 프로필 기반 AI 맞춤형 지원사업 추천
- RAG 기반 지원사업 질의응답 및 상담 내역 저장
- 관심 지원사업 즐겨찾기
- 관리자 공고 데이터 관리

초기 MVP의 주요 대상은 소상공인과 예비창업자로 정하며, 이후 청년 및 취업준비생 등으로 지원 분야를 확대한다. AI 추천은 참고 정보이며 최종 신청 자격은 기관의 공식 공고를 확인하도록 안내한다.

## 2. 사용 기술

| 구분 | 사용 기술 | 활용 목적 |
|---|---|---|
| 개발 언어 | Python | 데이터 처리 및 비즈니스 로직 |
| 백엔드 | FastAPI, Uvicorn | REST API 구현 및 실행 |
| 데이터 검증 | Pydantic v2 | 요청 및 응답 데이터 검증 |
| 데이터베이스 | Supabase, PostgreSQL | 사용자 및 지원사업 정보 관리 |
| 사용자 인증 | Supabase Auth, JWT | 회원가입, 로그인, 인증 |
| AI | Google Gemini API | 추천 이유 분석 및 상담 응답 생성 |
| RAG | Embedding, pgvector | 지원사업 문서 검색 및 근거 기반 답변 |
| 외부 API | 기업마당 Open API, HTTPX | 공고 데이터 수집 |
| 프론트엔드 | HTML, CSS, JavaScript | 사용자 웹 화면 구현 |
| 환경 설정 | python-dotenv | API 키 및 환경변수 관리 |
| 버전 관리 | Git, GitHub | 소스 코드 관리 |
| 배포 | Docker, Render | 컨테이너 및 웹 서비스 배포 |
| 테스트 | Swagger UI, pytest | API 및 주요 기능 테스트 |

## 3. 디렉토리 구조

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

### 계층별 작업 기준

- `api`: DB 및 외부 서비스 연결·호출을 담당한다.
- `db`: `api/db_api.py`에서 연결을 받아 테이블별 조회·저장·수정·삭제를 담당한다.
- `app`: Pydantic 검증과 인증을 적용하고 `db`와 `api`를 조합해 기능을 처리한다.
- `model`: Pydantic 요청·응답 형식과 값 검증을 담당한다. DB 테이블 생성은 `sql/schema.sql`에서 관리한다.
- 예: `app/chat_app.py`에서 `db/chat.py`로 이전 상담 조회 → `api/llm_api.py`로 답변 생성 → `db/chat.py`로 상담 저장.
- 실제 상담 테이블은 `chat_history`이며, 기존 참고 예제의 `aichat` 테이블이나 `model` 컬럼을 추가하지 않는다.
- RAG의 지원대상·신청기간 답변은 해당 문서 필드와 직접 연결된 발췌를 공고별로 제공하고, 정보가 없으면 원문 확인이 필요하다고 표시한다. 제목만으로 자격/기간을 입증하지 않는다.
- Backend·Frontend는 각 계획서를 먼저 갱신하고, DB 변경은 스키마에 먼저 반영한다.
- 홈·회원가입·로그인 공통 화면을 구현하고 기존 인증 API에 연결했다. 현재 탭 로그인 유지·만료/오류 안내를 제공한다. 이후 AI 상담과 프로필 변경안 승인 화면을 우선 연결한다.
- 현재 인증·프로필·공고 수집/조회·맞춤 추천과 대화형 프로필 보완 상담을 구현했다. 상담에서 제안한 변경은 사용자 확인 후에만 반영하며 이후 추천을 실행할 수 있다. DB 컬럼 적용과 가상 Gemini 상담을 검증했다. 개인 상담 저장/승인 흐름은 실제 사용자 테스트 대상이다. 수집된 공고 요약 RAG 색인·검색·인용을 구현하고 실제 검증했다. 첨부 PDF 원문·화면 연결·배포는 후속 작업이다.

## 4. 테이블 구조

회원 인증은 Supabase Auth의 기본 테이블(auth.users)을 사용하며, 서비스용 테이블은 다음 6개로 구성한다. PK는 기본키, FK는 외래키를 의미한다.

### 4.1 profiles — 사용자 프로필

| 컬럼명 | 자료형 | 설명 |
|---|---|---|
| user_id | UUID (PK, FK) | auth.users.id 참조 |
| birth_year | INTEGER | 출생연도 |
| region | TEXT | 거주 또는 사업 지역 |
| occupation | TEXT | 직업 |
| business_status | TEXT | 사업자등록 상태 |
| business_type | TEXT | 사업 업종 |
| business_start_date | DATE | 사업 시작일 (해당 시) |
| interests | TEXT[] | 관심 분야 |
| created_at | TIMESTAMPTZ | 생성일 |
| updated_at | TIMESTAMPTZ | 수정일 |

### 4.2 support_programs — 정부지원사업 공고

| 컬럼명 | 자료형 | 설명 |
|---|---|---|
| id | UUID (PK) | 지원사업 고유 ID |
| source | TEXT | 데이터 제공 기관 또는 서비스 |
| external_id | TEXT | 외부 API 공고 ID |
| title | TEXT | 지원사업 제목 |
| organization | TEXT | 담당 기관 |
| category | TEXT | 지원 분야 |
| region | TEXT | 지원 지역 |
| description | TEXT | 지원사업 내용 |
| eligibility | TEXT | 신청 자격 |
| start_date | DATE | 신청 시작일 |
| end_date | DATE | 신청 마감일 |
| source_url | TEXT | 원본 공고 주소 |
| apply_url | TEXT | 신청 주소 (제공 시) |
| updated_at | TIMESTAMPTZ | 데이터 갱신일 |

### 4.3 recommendations — AI 추천 내역

| 컬럼명 | 자료형 | 설명 |
|---|---|---|
| id | UUID (PK) | 추천 ID |
| user_id | UUID (FK) | auth.users.id 참조 |
| program_id | UUID (FK) | support_programs.id 참조 |
| match_score | INTEGER | 조건 기반 추천 적합도 (0~100) |
| reason | TEXT | 추천 이유 및 확인 필요 사항 |
| created_at | TIMESTAMPTZ | 추천 생성일 |

### 4.4 bookmarks — 관심 지원사업

| 컬럼명 | 자료형 | 설명 |
|---|---|---|
| id | UUID (PK) | 즐겨찾기 ID |
| user_id | UUID (FK) | auth.users.id 참조 |
| program_id | UUID (FK) | support_programs.id 참조 |
| created_at | TIMESTAMPTZ | 등록일 |

### 4.5 chat_history — AI 상담 내역

| 컬럼명 | 자료형 | 설명 |
|---|---|---|
| id | UUID (PK) | 상담 ID |
| user_id | UUID (FK) | auth.users.id 참조 |
| question | TEXT | 사용자 질문 |
| answer | TEXT | AI 답변 |
| profile_proposal | JSONB | 확인 전 프로필 변경안·근거·기준 버전·적용 상태 |
| sources | JSONB | 검증된 공고 인용·발췌·원문 링크 |
| created_at | TIMESTAMPTZ | 상담일 |

### 4.6 support_documents — RAG 검색 문서

| 컬럼명 | 자료형 | 설명 |
|---|---|---|
| id | UUID (PK) | 문서 ID |
| program_id | UUID (FK) | support_programs.id 참조 |
| content | TEXT | 검색용 문서 또는 문서 조각 |
| embedding | VECTOR | 검색 RPC에서 768차원 검증 |
| embedding_model | TEXT | 문서 임베딩 모델 구분 |
| chunk_index | INTEGER | 공고별 문서 조각 번호 |
| source_updated_at | TIMESTAMPTZ | 색인할 때 공고의 갱신 시각 |
| created_at | TIMESTAMPTZ | 등록일 |

**테이블 관계 및 보안**

- auth.users → profiles : 1:1
- auth.users → recommendations / bookmarks / chat_history : 각각 1:N
- support_programs → recommendations / bookmarks / support_documents : 각각 1:N
- 공고 중복 수집 방지를 위해 (source, external_id)에 UNIQUE 제약 설정
- 즐겨찾기 중복 방지를 위해 (user_id, program_id)에 UNIQUE 제약 설정
- Supabase RLS로 사용자별 데이터 접근을 제한하고 관리자 권한을 별도로 확인한다.
- 주민등록번호 등 불필요한 개인정보는 수집하지 않으며 AI에 전달하는 개인정보를 최소화한다.

## 5. GIT 주소

- GitHub Repository URL: [실제 GitHub 주소 입력]
- Repository 공개 여부: Public 설정 예정
- README.md: 초기 구조와 작업 규칙 작성 완료. 기능 구현 후 실행 방법과 API 안내 보완 예정
- Render 배포 URL: [배포 완료 후 주소 입력]

실제 API 키, Supabase 비밀키, 환경변수 파일 및 회원 개인정보는 GitHub에 업로드하지 않는다.

---

**개발 계획:** 기본 환경 구축 → 회원 인증 및 프로필 CRUD → 지원사업 API 연동 → 검색 및 AI 추천 → RAG 상담 및 즐겨찾기 → 화면 구현 및 테스트 → 배포

※ 본 문서는 개발 예정인 프로젝트 설계 요약서이며, 실제 구현 결과에 따라 사용 기술, 디렉토리 및 테이블 구조를 수정한다.
