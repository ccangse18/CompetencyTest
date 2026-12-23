# 초기 스키마 적용

1. Supabase 프로젝트를 준비한다.
2. SQL Editor에 schema.sql 전체를 붙여넣고 실행한다.
3. 6개 테이블과 RLS 정책을 확인한다.
4. 서로 다른 로그인 사용자와 비로그인 요청의 접근 범위를 검증한다.

auth.users는 Supabase Auth가 관리하므로 이 SQL에서 생성하지 않는다.
pgvector 확장을 extensions 스키마에 설치한다. 이미 다른 스키마에 설치되어 있으면 적용 전 설치 위치를 확인한다.
embedding은 기존 차원 없는 vector 열을 유지한다. 현재 검색 함수는 gemini-embedding-001 기본 모델과 768차원을 사용하며 모델/차원/버전을 확인한다. 근사 벡터 인덱스는 아직 추가하지 않았다.
이 SQL은 초기 구축용이다. 기존 테이블의 구조를 자동 변경하지 않는다.
사용자가 SQL 전체 적용 성공을 확인했으며 support_programs의 실제 읽기 조회 [] 반환도 확인했다. 사용자별 RLS 동작은 별도 검증이 필요하다.

RLS 참고: https://supabase.com/docs/guides/database/postgres/row-level-security

## 대화형 프로필 상담 변경

기존 프로젝트에는 migrations/001_chat_profile_proposal.sql 전체를 실행한다.
chat_history.profile_proposal JSONB 컬럼 하나를 추가하며 기존 행은 NULL로 유지한다.
새 프로젝트에는 최신 schema.sql을 실행하면 된다.
사용자가 적용 성공을 보고했고 실제 컬럼 읽기도 확인했다.

## RAG 검색 변경

기존 프로젝트에는 migrations/002_rag_search.sql 전체를 실행한다.
support_documents에 embedding_model/chunk_index/source_updated_at을 추가하고 chat_history에 sources를 추가한다.
문서 교체와 검색 RPC는 service_role만 실행할 수 있다. 기존 테이블과 RLS는 유지한다.
적용 후 관리자 문서 색인을 실행해야 검색할 자료가 만들어진다. 코드의 README RAG 절차를 따른다.
이번 작업에서 실제 SQL/RPC와 공개 공고 1건의 색인·검색·인용 검증까지 확인했다.

생활·복지 지원 추가: 기존 support_programs.source의 text 컬럼에 welfare_central을 사용한다. 컬럼·제약·정책 변경이 없어 이 기능을 위한 추가 SQL 실행은 없다. 기존 데이터와 UUID는 유지한다.

질문형 상담 선택 정보: 기존 DB에는 migrations/003_profile_intake.sql 전체를 적용한다. 6개 선택 컬럼과 CHECK를 추가하며 기존 프로필/RLS는 유지한다. 현재 개발 DB는 컬럼 준비가 읽기 전용(limit=0)으로 확인됐다.
