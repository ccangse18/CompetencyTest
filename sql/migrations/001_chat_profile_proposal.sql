-- 기존 Supabase 프로젝트의 SQL Editor에서 이 파일 전체를 실행하세요.
-- 상담 내용으로부터 만든 프로필 변경안을 보관하는 컬럼 하나만 추가합니다.
-- 기존 행은 NULL로 유지되며 기존 데이터/테이블/정책은 삭제하지 않습니다.
begin;
alter table public.chat_history
    add column if not exists profile_proposal jsonb;
comment on column public.chat_history.profile_proposal is
    '사용자 확인이 필요한 프로필 변경안과 근거·기준 버전·처리 상태';
commit;
