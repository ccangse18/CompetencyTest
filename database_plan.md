# 데이터베이스 작업 계획

## 기준과 현재 상태
- 저장소에 기존 sql/schema.sql 원본이 없어 요약서의 6개 테이블을 초기 기준으로 작성했다.
- reference.md의 의류 카탈로그 테이블은 지원ON 요구사항과 달라 복제하지 않는다.
- 테이블/컬럼은 요약서를 유지하며 PK·FK·기본값·중복 제약·RLS와 필요한 인덱스만 추가한다.
- 향후 변경은 schema.sql을 먼저 수정하고 기존 테이블 구조 변경은 최소화한다.

## 적용 순서
- [x] sql/schema.sql 작성
- [x] Supabase SQL Editor에서 schema.sql 전체 실행 (사용자 성공 보고)
- [ ] 6개 테이블, FK, UNIQUE, RLS 및 권한 확인
- [ ] 서로 다른 두 로그인 사용자와 비로그인 요청으로 접근 범위 검증
- [x] 기본 gemini-embedding-001 및 768차원 결정
- [x] 모델·차원·공고 버전 검증 검색/교체 함수 추가
- [ ] 데이터 규모에 따라 근사 벡터 인덱스 검토

## 초기 정책
- 공고: 비로그인·로그인 사용자 조회 허용, 수정은 서버에서만 처리
- 프로필·즐겨찾기: 로그인 사용자의 본인 데이터 CRUD
- 추천·상담: 본인 조회·삭제, 생성은 서버에서만 처리
- RAG 문서: 서버에서만 접근
- 서버는 사용자 및 관리자 권한을 별도로 검증한다.

## 적용 주의
- 초기 구축용 SQL이며 기존 DB의 컬럼 변경을 자동으로 수행하는 마이그레이션이 아니다.
- 재실행 시 같은 이름의 이 프로젝트 정책은 재생성한다. 다른 이름의 기존 정책은 변경하지 않는다.
- 기존 테이블이 있다면 구조와 정책을 먼저 비교한다. 데이터 삭제 SQL은 포함하지 않는다.
- RAG 함수에서 768차원을 검증한다. 테이블의 기존 vector 형식은 유지한다. updated_at은 서버 코드에서 갱신한다.
- 실제 support_programs 읽기 조회 [] 반환으로 연결을 확인했다. 테이블 전체 제약·RLS 동작 검증은 아직 남아 있다.
- 프로필 CRUD는 기존 profiles 컬럼을 사용하므로 이번 작업에서 schema.sql은 변경하지 않았다.

## 기업마당 수집 DB 검토
- support_programs의 기존 컬럼과 (source, external_id) UNIQUE를 그대로 사용한다.
- source는 bizinfo, external_id는 기업마당 공고 ID로 저장한다.
- upsert 입력에서 id를 제외해 기존 UUID와 연결된 추천·즐겨찾기를 유지한다.
- 재수집 시 updated_at은 수집 시각(UTC)으로 갱신한다. 원본 등록일을 뜻하지 않는다.
- 신청기간 원문은 description에 보존한다. 지역 태그가 없으면 region은 null이다.
- 테이블·컬럼·RLS 변경이나 SQL 재적용은 필요하지 않다.

## 맞춤 추천 DB 검토
- 기존 recommendations(user_id, program_id, match_score, reason, created_at)를 그대로 사용한다.
- profiles와 공고를 조회하여 Python으로 순위를 계산하고 상위 결과만 단일 insert로 저장한다.
- program_id는 DB의 support_programs UUID, user_id는 검증된 로그인 사용자 UUID다.
- 추천 이력은 매 생성 요청마다 추가한다. 후보가 없으면 빈 추천 행을 만들지 않는다.
- 생성 시의 점수와 이유를 이력에 저장한다. 공고 관계 조회는 최신 공고 내용을 반환한다.
- 서비스 키가 RLS를 우회하므로 저장·조회 모두 서버가 검증한 user_id를 적용한다.
- 스키마·RLS·인덱스 변경 없이 진행한다. SQL 재적용은 필요하지 않다.

## 대화형 프로필 변경안
- 기존 6개 테이블을 유지하고 chat_history.profile_proposal JSONB (NULL 허용)만 추가한다.
- SQL 기준은 schema.sql이며 기존 DB 적용문은 sql/migrations/001_chat_profile_proposal.sql에 둔다.
- 변경안 JSON은 status, profile_version, changes(필드/이전값/제안값/근거)를 보관한다.
- 초기 상담은 question/answer에 저장하고 변경안 승인 전에는 profiles를 수정하지 않는다.
- 기존 profiles.updated_at과 user_id를 WHERE 조건에 넣어 조건부 갱신한다.
- 프로필 저장과 상담의 applied 표시, 추천 생성은 서로 별도 요청이다. 후속 실패를 응답 경고로 구분한다.
- applied 표시가 실패해도 프로필 버전 변화로 같은 변경안의 재적용을 차단한다.
- 기존 상담 행은 profile_proposal=NULL을 유지한다. 기존 데이터 삭제나 정책 변경 없음.
- 사용자가 마이그레이션 적용 완료를 보고했고 실제 새 컬럼 읽기 조회도 성공했다. 실제 개인 프로필 수정은 자동 실행하지 않았다.

## RAG 검색 문서
- 기존 support_documents 컬럼은 유지하고 embedding_model TEXT, chunk_index INTEGER, source_updated_at TIMESTAMPTZ를 추가한다.
- 기존 차원 없는 vector 컬럼을 유지하고 신규 RPC에서 768차원·유효 벡터를 검증한다. 기존 미확인 모델 문서는 검색 대상에서 제외한다.
- (program_id, embedding_model, chunk_index)에 NULL 모델을 제외한 UNIQUE 인덱스를 둔다.
- replace_support_documents는 공고 버전 확인·기존 모델 문서 교체를 하나의 트랜잭션으로 수행한다.
- match_support_documents는 모델·차원·공고 버전·마감 조건을 먼저 제한하고 코사인 유사도로 검색한다.
- 두 함수는 SECURITY INVOKER, search_path=''이며 service_role만 실행한다. 원래 RLS를 유지한다.
- chat_history.sources JSONB는 응답에 사용한 검증된 인용·발췌·원문 링크를 보관한다.
- 적용 SQL: sql/migrations/002_rag_search.sql. 초기 구축용 schema.sql에도 동일 내용을 반영한다.

RAG 실제 검증: 사용자 SQL 적용, RPC 읽기·공개 공고 1건 교체/검색 성공. 잘못된 차원 입력은 롤백되어 기존 문서 ID 유지. 미확인 구모델/버전 문서는 검색에서 제외한다.
## 생활·복지 지원 출처 확장
- 기존 support_programs.source는 제한 없는 text이고 (source, external_id)가 UNIQUE이므로 welfare_central을 그대로 저장 가능.
- 기존 category/description/eligibility/source_url 필드에 공식 제공 내용을 매핑한다.
- 날짜 미제공은 NULL 유지. 전국 서비스라는 조회 범위가 개인의 수급자격을 의미하지 않는다.
- 스키마 컬럼·제약·RLS 변경 및 추가 마이그레이션 불필요. schema.sql에 출처 의미 주석만 먼저 추가한다.
## 생활정보 선택 범위 확장
- [x] schema.sql을 먼저 갱신하고 003_profile_intake.sql에 기존 데이터를 유지하는 nullable 컬럼 추가와 CHECK 작성.
- [x] household_size(1~20), children_count(0~19), housing_type, household_income_band, asset_band, receiving_supports만 추가.
- [x] NULL은 미입력/삭제이며 정확 소득·재산·민감한 가구 신분을 저장하지 않는다. 기존 RLS/user_id 외래키 유지.
- [x] 가구원보다 자녀 수가 적도록 검사하며 부분 수정도 현재 정보와 합쳐 검증.

완료 검증: Python 203개/Node 27개 통과. 모의 Chrome으로 첫 문항 자동 표시·건너뛰기·검토→선택 승인·내 프로필 직접 편집·재질문 방지·로그아웃 제거 확인. 삭제는 모의 API/204 테스트 검증. Supabase에서 신규 컬럼 6개 준비됨을 limit=0으로 확인했고 실제 개인 정보는 변경하지 않았다. 신규 모바일 뷰포트는 이번 환경에서 미검증.
