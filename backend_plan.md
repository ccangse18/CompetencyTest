# Backend 작업 계획

## 작업 전제
- reference.md는 기존 FastAPI·Supabase 계층 분리 방식의 참고 자료다.
- 지원ON_개인실습과제_요약서.md의 서비스 요구사항과 6개 테이블을 기준으로 한다.
- Backend 작업은 이 계획서를 먼저 갱신하고 진행한다.
- DB 변경은 sql/schema.sql에 먼저 반영하고 기존 구조 변경을 최소화한다.
- 현재 단계는 DB 읽기 연결 확인, 이메일 인증 API 및 본인 프로필 CRUD 구현이다.

## 구조 개편 계획
- [x] 기존 자리 표시용 파일을 src/api, src/app, src/db, src/model로 재배치
- [x] 테이블별 DB 모듈과 모델 기본 파일 준비
- [x] 참고 문서·요약서·README·공통 규칙의 경로와 역할을 동기화
- [x] Python 구문, 문서 경로, 기존 SQL 보존 확인
- 이번 작업은 기본 구조 개편이며 API·DB·AI 기능을 구현하지 않는다.

## 구현 순서
- [x] 요약서 기준 기본 디렉토리와 파일 생성
- [x] sql/schema.sql 초기 테이블·제약·RLS 작성
- [x] Supabase SQL Editor에서 스키마 적용 (사용자 보고)
- [ ] 실제 두 계정으로 사용자별 접근·RLS 확인
- [x] src/api/config.py 환경변수 로드 및 src/api/db_api.py 클라이언트 생성 코드 구현 (support_programs 실제 읽기 연결 확인)
- [x] src/app/main.py FastAPI 진입점과 인증·프로필 라우터 등록
- [x] Supabase Auth 가입·로그인 및 JWT 사용자 검증 구현 (모의 테스트)
- [x] 실제 회원가입·이메일 인증·로그인 확인 (사용자 보고)
- [ ] 로그아웃·토큰 갱신 구현
- [x] 사용자 프로필 CRUD 구현 (인증된 사용자 ID 사용, 모의 테스트)
- [x] 실제 사용자로 프로필 등록 확인 (사용자 보고)
- [ ] 실제 사용자로 프로필 수정·삭제 확인
- [x] 기업마당 API 수집·정규화·중복 방지 upsert 및 관리자 권한 구현 (모의 테스트)
- [ ] 기업마당 키 발급 후 실제 공고 수집·DB upsert 확인
- [x] 지원사업 목록·상세·제목 검색·카테고리/지역 필터·페이지네이션 구현
- [ ] 프로필 조건 필터링과 Gemini 추천 이유 생성·추천 내역 저장
- [ ] 임베딩 모델·출력 차원 확정 후 RAG 검색 SQL과 문서 처리
- [ ] RAG 상담과 본인 상담 내역 조회·삭제
- [ ] 즐겨찾기 등록·조회·삭제
- [ ] 요청·응답 모델, 오류 처리, 권한 및 핵심 API 테스트

## 구조와 책임
- src/api/: DB·Supabase Auth·LLM·기업마당·임베딩 등 외부 연결 및 호출
- src/api/config.py: 환경변수 설정
- src/app/: HTTP 요청·인증·기능 처리 순서 조합, main.py에서 통합
- src/db/: 테이블별 조회·저장·수정·삭제 함수 (연결은 src/api/db_api.py 사용)
- src/model/: Pydantic 요청·응답 검증. 실제 테이블 정의는 sql/schema.sql에서 관리
- tests/: 이후 실제 기능 구현에 맞춘 테스트
- 별도 services/ 계층은 두지 않는다. 조건 필터·추천 흐름은 app에서 조합하고 외부 호출과 DB 처리는 각 담당 모듈에 둔다.
- 상담 흐름: app/chat_app.py → db/chat.py(기록 조회), api/llm_api.py(AI 호출), db/chat.py(저장).
- RAG 흐름: app에서 api/rag_api.py(임베딩), db/document.py(문서 저장·검색), api/llm_api.py(응답 생성)를 조합한다.
- 인증 흐름: app/auth_app.py에서 api/auth_api.py를 사용한다. auth.users를 직접 CRUD하지 않는다.
- Python import는 src.api, src.app, src.db, src.model을 기준으로 한다.

## DB 및 인증 기준
- auth.users는 Supabase Auth가 관리한다. 별도 비밀번호 테이블을 만들지 않는다.
- profiles와 bookmarks는 본인 CRUD, recommendations와 chat_history는 본인 조회·삭제를 허용한다.
- 추천·상담 생성 및 공고·검색 문서 변경은 서버에서 처리한다.
- 서비스 권한 키 사용 시 RLS를 우회하므로 서버에서 JWT와 관리자 권한을 검증한다.
- updated_at은 향후 수정·수집 로직에서 갱신한다. 현재 자동 갱신 트리거는 없다.
- embedding은 모델 미정으로 차원 없는 vector를 사용한다. 차원 제약·검색 함수·벡터 인덱스는 확정 후 추가한다.

## 완료 기준
- 사용자 간 데이터 격리, 중복 제약, 잘못된 입력 및 없는 ID 응답을 확인한다.
- 실제 DB·API·LLM 연결 전에는 기능 구현 완료로 표시하지 않는다.

## 환경 설정·DB 연결 구현 계획
- [x] config.py: 프로젝트 루트 .env를 명시적으로 로드하고 기존 시스템 환경변수를 우선한다.
- [x] config.py: 필수 변수 누락·공백과 Supabase URL 형식을 확인하며 오류에 비밀값을 포함하지 않는다.
- [x] db_api.py: get_client()로 서버 전용 Supabase 클라이언트를 생성한다. 테이블 CRUD는 db에 둔다.
- [x] 초보자용 한국어 # 주석 및 사용 방법을 작성한다.
- [x] 실제 DB 호출 없이 설정 검증·SDK 호출·오류 처리를 테스트한다.
- 클라이언트 생성은 실제 네트워크/테이블 연결 성공을 뜻하지 않는다.
- 사용자 로그인은 후속 auth_api.py에서 별도 클라이언트로 처리한다.

검증 결과: unittest 7개 통과. 실제 환경변수 값 출력, 네트워크 요청 및 DB 변경은 수행하지 않았다.

## 인증·프로필 구현 계획
- 사용자 확인: SQL Editor에서 전체 schema.sql 적용 성공 (사용자 보고).
- [x] src/db/support.py의 제한된 공고 조회로 실제 읽기 연결 확인 (개인정보 출력 없음).
- [x] Publishable/anon 키를 사용하는 별도 Auth 클라이언트로 회원가입·로그인·get_user 구현.
- [x] FastAPI Bearer 인증 및 /auth/signup, /auth/login, /auth/me 라우터 등록.
- [x] /profile/me의 POST·GET·PATCH·DELETE 구현. 요청 본문의 user_id는 허용하지 않음.
- [x] 프로필은 검증된 토큰의 사용자 ID로만 DB 접근. 서버 전용 키의 RLS 우회는 ID 조건으로 보완.
- [x] 이메일 확인 대기와 인증 실패, 중복 프로필, 없는 프로필, 설정/외부 오류를 구분.
- [x] 비밀정보 없는 오류 응답과 초보자용 한국어 # 주석 작성.
- [x] 모의 Auth/DB로 API·권한·입력·오류 흐름 테스트 및 실행 안내 갱신.
- 스키마를 검토했으며 이번 기능에 필요한 변경은 없다. 프론트엔드 작업은 수행하지 않는다.
- 실제 회원가입·로그인·개인정보 변경은 자동 실행하지 않고 Swagger 테스트 방법을 제공한다.
- 로그아웃·토큰 갱신은 후속 작업이다. 현재 access_token 만료 시 다시 로그인한다.

검증 결과: 실제 support_programs 조회 [] 반환, unittest 30개 통과, OpenAPI 생성 확인. 실제 회원·프로필 변경은 수행하지 않았다. 인증 설정값의 로컬 파일 저장 여부를 사용자에게 확인 중이다.

## 회원가입 400 오류 진단 개선
- [x] Supabase의 알려진 Auth 오류 코드를 안전한 한국어 안내로 구분한다.
- [x] 비밀번호·이메일·토큰 원문을 노출하지 않고 알려진 코드만 응답한다.
- [x] Swagger에 인증 실패 응답 상태를 문서화한다.
- [x] 모의 가입 오류별 상태·코드·원문 비노출 테스트를 실행한다.
- 실제 가입 요청은 재실행하지 않는다. 현재 일반 메시지만으로는 원인을 확정할 수 없다.
- 스키마와 인증 정책은 변경하지 않는다.

검증: 테스트 32개 통과. 실제 가입 실패 원인은 아직 미확정이며 다음 요청의 detail.code로 구분한다.

## 기업마당 공고 수집 구현 계획
- [x] 공식 기업마당 API의 JSON 응답 형식·필드·인증 방식을 확인한다.
- [x] src/api/gov_api.py: HTTPS GET, 제한된 수집 건수, 타임아웃·실패 응답 처리·필드 정규화.
- [x] 날짜를 확정할 수 없는 신청기간은 원문을 description에 보존하고 날짜는 null로 둔다.
- [x] src/db/support.py: 기존 (source, external_id) UNIQUE를 사용한 upsert로 ID와 참조 관계 유지.
- [x] src/app/admin_app.py: JWT 로그인 및 별도 ADMIN_API_KEY를 모두 확인한 뒤 수집·저장.
- [x] src/model/support_model.py: 수집 입력·결과·공고 응답 검증 모델.
- [x] src/app/support_app.py: 저장된 공고 목록·상세 및 제목 검색·카테고리·지역 필터·페이지 처리.
- [x] src/app/main.py: 라우터 등록, 키를 포함하지 않는 기업마당 오류 응답.
- [x] .env.example와 README에 키 발급·관리자 설정·Swagger 테스트 절차 작성.
- [x] 모의 외부 API·DB로 정상/빈 응답/잘못된 형식/중복/권한/검색/오류 테스트.
- 실제 기업마당 호출과 DB 저장은 API 키가 없어 미검증으로 남긴다. 사용자는 아직 키가 없다고 확인했다.
- 현재 수집은 최신 공고 최대 100건의 수동 실행이다. 전체 수집·일정 실행·마감 공고 정리는 후속 작업이다.
- 기존 schema.sql의 support_programs 컬럼과 UNIQUE를 검토했으며 변경 없이 사용한다.
- 로그인·이메일 인증·프로필 저장은 사용자가 실제 성공을 확인했다.

기업마당 구현 검증: 자동 테스트 56개 통과. 실제 API 키가 없어 기업마당 실제 수집·저장은 실행하지 않았다. SQL 구조 변경 없음.
