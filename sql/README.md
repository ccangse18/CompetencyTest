# 초기 스키마 적용

1. Supabase 프로젝트를 준비한다.
2. SQL Editor에 schema.sql 전체를 붙여넣고 실행한다.
3. 6개 테이블과 RLS 정책을 확인한다.
4. 서로 다른 로그인 사용자와 비로그인 요청의 접근 범위를 검증한다.

auth.users는 Supabase Auth가 관리하므로 이 SQL에서 생성하지 않는다.
pgvector 확장을 extensions 스키마에 설치한다. 이미 다른 스키마에 설치되어 있으면 적용 전 설치 위치를 확인한다.
임베딩 모델이 정해지지 않아 embedding은 차원 없는 vector이며 검색 함수·벡터 인덱스는 후속 작업이다.
이 SQL은 초기 구축용이다. 기존 테이블의 구조를 자동 변경하지 않는다.
사용자가 SQL 전체 적용 성공을 확인했으며 support_programs의 실제 읽기 조회 [] 반환도 확인했다. 사용자별 RLS 동작은 별도 검증이 필요하다.

RLS 참고: https://supabase.com/docs/guides/database/postgres/row-level-security

## 대화형 프로필 상담 변경

기존 프로젝트에는 migrations/001_chat_profile_proposal.sql 전체를 실행한다.
chat_history.profile_proposal JSONB 컬럼 하나를 추가하며 기존 행은 NULL로 유지한다.
새 프로젝트에는 최신 schema.sql을 실행하면 된다.
사용자가 적용 성공을 보고했고 실제 컬럼 읽기도 확인했다.
