# 지원ON (SupportON)

> **생활·복지부터 창업·기업 지원까지, 내 상황에 맞는 지원사업을 찾도록 돕는 서비스**

| 한눈에 보기 | 내용 |
|---|---|
| 프로젝트 | AI 기반 맞춤형 정부지원사업 탐색·추천 서비스 |
| 데이터 출처 | 기업마당 지원사업정보, 복지로 중앙부처 복지서비스 |
| 기술 구성 | FastAPI · Supabase · PostgreSQL/pgvector · Google Gemini |
| 현재 구현 | 회원·프로필 API, 공고 수집·검색, 추천, RAG 상담, 일부 웹 화면 |
| 공개 저장소 | [github.com/ccangse18/CompetencyTest](https://github.com/ccangse18/CompetencyTest) |

이 문서는 저장소의 코드와 SQL을 확인해 **현재 구현된 내용과 후속 작업을 구분**해 정리한 자료다. 기술 계층과 구조 원칙은 [reference.md](./reference.md)를 참고했다.

## 1. 주제

### 해결하려는 문제

정부·공공기관의 지원사업 정보는 여러 기관에 나뉘어 있어, 개인이 지원 분야와 신청 조건을 일일이 찾아 비교하기 어렵다. 지원ON은 공공 API에서 수집한 생활·복지 및 창업·기업 지원 정보를 한곳에서 검색하고, 사용자가 등록한 정보와 관심 분야를 바탕으로 관련 공고를 찾도록 돕는다.

### 주요 이용 흐름

1. 이메일로 가입하고 로그인한다.
2. 프로필을 등록하거나 AI 상담에서 내 상황과 관심 분야를 정리한다.
3. 저장된 공고를 검색하거나 조건 기반 맞춤 추천을 받는다.
4. AI 상담에서 공고 요약을 검색하고, 답변의 발췌문과 원문 링크를 확인한다.
5. 상담에서 제안한 프로필 변경은 사용자가 내용을 확인하고 승인한 경우에만 저장한다.

> **안내:** 추천 점수와 AI 답변은 정보 탐색을 돕기 위한 참고 자료다. 자격·선정 여부를 판정하지 않으며, 최종 신청 조건과 접수 기간은 반드시 해당 기관의 공식 공고에서 확인해야 한다.

## 2. 사용 기술

| 영역 | 적용 기술 | 프로젝트 내 역할 |
|---|---|---|
| 언어·API 서버 | Python, FastAPI, Uvicorn | REST API, 요청 처리, 웹 화면 제공 |
| 데이터 검증 | Pydantic v2 | 요청·응답 모델과 입력값 검증 |
| 데이터베이스 | Supabase, PostgreSQL, PostgREST | 사용자 프로필·공고·추천·상담 데이터 저장 |
| 벡터 검색 | pgvector | Gemini 임베딩을 이용한 공고 요약 검색 |
| 인증 | Supabase Auth, JWT Bearer | 회원가입·로그인·요청 사용자 확인 |
| 생성형 AI | Google Gemini API | 추천 설명, 상담 답변, 텍스트 임베딩 |
| 외부 데이터 | 기업마당 API, 복지로 중앙부처복지서비스 API, HTTPX | 지원사업 목록·상세 조회와 데이터 정규화 |
| 웹 화면 | HTML, CSS, Vanilla JavaScript | FastAPI가 제공하는 반응형 화면과 API 연결 |
| 설정 관리 | python-dotenv, 환경변수 | Supabase·Gemini·외부 API 설정 |
| 검증 | Python `unittest`, Node.js `node:test` | API·모델·프론트엔드 동작 테스트 |

**구현 범위에 포함되지 않는 항목:** 현재 저장소에는 Docker·Render 배포 설정이 확인되지 않았다. 화면은 별도 React/Vue 앱이나 Node 빌드가 아니라 FastAPI에서 제공하는 HTML·CSS·JavaScript로 구성된다.

## 3. 디렉토리 구조

```text
CompetencyTest/
├── src/
│   ├── api/          # 설정, Supabase, 인증, 외부 공고 API, Gemini·임베딩 호출
│   ├── app/          # FastAPI 라우트 및 기능 조합
│   ├── db/           # 프로필·공고·추천·상담·북마크·문서 DB 처리
│   └── model/        # 인증·프로필·공고·추천·상담 요청/응답 모델
├── templates/        # 공통 레이아웃, 홈, 인증, 상담, 추천, 공고, 관리자 화면
├── static/
│   ├── css/          # 공통 스타일
│   └── js/           # 인증·상담·추천·공고·북마크·관리자 화면 동작
├── sql/
│   ├── schema.sql    # Supabase 초기 스키마와 RLS 정책
│   └── migrations/   # 기존 DB용 단계별 변경 SQL
├── tests/            # Python API/DB 모의 테스트와 JavaScript UI 테스트
├── README.md         # 실행 방법, API 사용 및 현재 기능 안내
├── backend_plan.md
├── frontend_plan.md
├── database_plan.md
├── reference.md
└── 지원ON_개인실습과제_요약서.md
```

### 요청 처리 구조

```text
브라우저
  → src/app (라우트·인증·기능 흐름)
  → src/model (요청 검증)
  → src/db (Supabase 데이터 처리) / src/api (외부 API·Gemini 호출)
  → Supabase 또는 공공 API·Gemini
```

`src/app/main.py`가 API 라우터와 HTML·정적 파일을 등록하는 진입점이며, 로컬 실행 명령은 `uvicorn src.app.main:app`이다. 각 계층의 상세 역할과 API 사용 순서는 [README.md](./README.md)에 정리되어 있다.

## 4. 테이블 구조

인증 계정은 Supabase Auth의 `auth.users`가 관리한다. 서비스 데이터는 [sql/schema.sql](./sql/schema.sql)에 정의한 **6개 테이블**을 사용한다.

| 테이블 | 주요 컬럼 | 용도 |
|---|---|---|
| `profiles` | `user_id` (PK/FK), `birth_year`, `region`, `occupation`, `business_status`, `business_type`, `business_start_date`, `interests`, 가구·주거·소득/자산 구간, `created_at`, `updated_at` | 사용자별 추천에 필요한 선택 프로필 |
| `support_programs` | `id` (PK), `source`, `external_id`, `title`, `organization`, `category`, `region`, `description`, `eligibility`, `start_date`, `end_date`, `source_url`, `apply_url`, `updated_at` | 기업·복지 지원사업 원본 요약 및 링크 |
| `recommendations` | `id` (PK), `user_id` (FK), `program_id` (FK), `match_score`, `reason`, `created_at` | 사용자별 추천 결과와 생성 당시 설명 |
| `bookmarks` | `id` (PK), `user_id` (FK), `program_id` (FK), `created_at` | 사용자가 저장한 관심 공고 |
| `chat_history` | `id` (PK), `user_id` (FK), `question`, `answer`, `profile_proposal` (JSONB), `sources` (JSONB), `created_at` | 상담 기록, 승인 대기 프로필 변경안, 답변 근거 |
| `support_documents` | `id` (PK), `program_id` (FK), `content`, `embedding` (vector), `embedding_model`, `chunk_index`, `source_updated_at`, `created_at` | 공고 요약 조각과 RAG 검색용 임베딩 |

### 제약과 데이터 보호

- 공고 중복은 `(source, external_id)`, 관심 공고 중복은 `(user_id, program_id)`의 UNIQUE 제약으로 방지한다.
- 프로필·관심 공고는 본인 데이터만 접근하도록 RLS 정책을 둔다. 추천·상담 생성과 공고·문서 관리는 서버에서 권한을 확인한다.
- 소득·자산 정보는 정확한 금액이 아니라 선택 구간으로 저장한다. 주민등록번호 등 불필요한 개인정보는 수집하지 않는다.
- RAG는 현재 공공 API에서 가져온 **공고 요약 데이터**를 사용한다. 첨부 PDF나 원문 웹페이지 전체를 색인한 기능은 아니다.
- 기존 DB에 프로필 선택 정보 컬럼을 추가하는 [003_profile_intake.sql](./sql/migrations/003_profile_intake.sql)은 작업 폴더에 있으나, 계획서상 실제 DB 적용 확인이 남아 있다. 해당 컬럼을 사용하는 경우 DB 마이그레이션 상태를 먼저 확인해야 한다.

## 5. Git 주소 및 공개 상태

| 항목 | 현재 상태 |
|---|---|
| GitHub 주소 | [https://github.com/ccangse18/CompetencyTest](https://github.com/ccangse18/CompetencyTest) |
| 공개 여부 | **Public** — 저장소 정보를 확인함 |
| README | [README.md](./README.md)가 있으며 실행·API·기능 안내를 제공 |
| 배포 주소 | 현재 저장소에서 배포 URL 또는 배포 구성을 확인하지 못함 |

이 분석 시점에 로컬 작업 폴더에는 커밋되지 않은 수정과 미추적 파일이 있다. 따라서 **현재 작업 폴더의 코드·SQL이 공개 GitHub 저장소에 모두 반영된 상태라고 단정할 수 없다.** 공유 전 변경 사항을 검토하고 필요한 파일을 커밋·푸시해야 한다. `.env`는 `.gitignore` 대상이므로 실제 인증 키와 비밀번호를 커밋하거나 공유하지 않는다.

## 현재 구현 상태와 남은 작업

| 기능 | 확인된 상태 |
|---|---|
| 회원가입·로그인·사용자 확인 | Supabase Auth 연동 API 구현 |
| 프로필 | 본인 데이터 API 구현. 전체 프로필을 직접 편집하는 전용 화면은 후속 작업 |
| 공고 | 기업마당 및 중앙부처 복지서비스 수집·저장·검색 API 구현 |
| 추천 | 프로필·공고의 조건 기반 점수화, 선택적 Gemini 설명, 추천 이력 구현 |
| 상담·RAG | 프로필 변경안 확인/승인, 공고 요약 검색, 검증된 인용·링크 제공 구현 |
| 즐겨찾기·관리자 | 북마크와 관리자 권한 기반 수집·색인 기능 구현 |
| 후속 범위 | PDF·원문 전체 색인, 지자체 전체 자료, 자동 수집, 토큰 갱신/서버 로그아웃, 배포 |

### 검증 메모

2026-12-23 로컬 검증에서 Python 테스트 **190개 중 189개 통과, 1개 실패**했다. 실패한 테스트는 `test_patch_preserves_omitted_fields_and_clears_explicit_null`이며, PATCH 프로필 테스트가 기대한 200 대신 404를 반환했다. JavaScript 테스트는 실행 환경에 `node` 명령이 없어 이번 검증에서는 실행하지 못했다. 이 결과는 해당 시점의 로컬 작업 폴더 기준이며, 실제 Supabase·외부 API·Gemini 전체 연동 테스트와는 구분해야 한다.

---

**요약:** 지원ON은 Supabase 기반 회원·프로필·공고 데이터를 사용해 공공 지원정보를 검색하고, 조건 기반 추천과 근거를 제시하는 RAG 상담을 제공하는 Python 웹 API 프로젝트다. AI 결과는 신청 자격 판정이 아니며, 공식 공고 확인을 전제로 한다.
