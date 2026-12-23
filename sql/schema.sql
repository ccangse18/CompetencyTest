-- 지원ON 초기 구축용 스키마 (Supabase SQL Editor)
-- 기존 schema.sql 원본이 없어 개인실습과제 요약서의 6개 테이블을 기준으로 작성.
-- 기존 테이블의 컬럼을 변경하는 마이그레이션이 아니다.
begin;

create schema if not exists extensions;
create extension if not exists vector with schema extensions;

create table if not exists public.profiles (
    user_id uuid primary key references auth.users(id) on delete cascade,
    birth_year integer,
    region text,
    occupation text,
    business_status text,
    business_type text,
    business_start_date date,
    interests text[],
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.support_programs (
    id uuid primary key default gen_random_uuid(),
    source text not null,
    external_id text not null,
    title text not null,
    organization text,
    category text,
    region text,
    description text,
    eligibility text,
    start_date date,
    end_date date,
    source_url text,
    apply_url text,
    updated_at timestamptz not null default now(),
    constraint support_programs_source_external_id_key unique (source, external_id)
);

create table if not exists public.recommendations (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    program_id uuid not null references public.support_programs(id) on delete cascade,
    match_score integer check (match_score between 0 and 100),
    reason text,
    created_at timestamptz not null default now()
);

create table if not exists public.bookmarks (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    program_id uuid not null references public.support_programs(id) on delete cascade,
    created_at timestamptz not null default now(),
    constraint bookmarks_user_program_key unique (user_id, program_id)
);

create table if not exists public.chat_history (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    question text not null,
    answer text not null,
    -- 대화에서 제안한 프로필 변경안. 사용자 확인 전에는 profiles에 반영하지 않는다.
    profile_proposal jsonb,
    created_at timestamptz not null default now()
);

create table if not exists public.support_documents (
    id uuid primary key default gen_random_uuid(),
    program_id uuid not null references public.support_programs(id) on delete cascade,
    content text not null,
    -- 모델과 출력 차원 확정 후 vector(N) 및 검색 함수/인덱스를 추가한다.
    embedding extensions.vector,
    created_at timestamptz not null default now()
);

create index if not exists recommendations_user_created_idx
    on public.recommendations (user_id, created_at desc);
create index if not exists recommendations_program_idx on public.recommendations (program_id);
create index if not exists bookmarks_program_idx on public.bookmarks (program_id);
create index if not exists chat_history_user_created_idx
    on public.chat_history (user_id, created_at desc);
create index if not exists support_documents_program_idx on public.support_documents (program_id);

-- 전 테이블에서 RLS 활성화. 서버 서비스 권한은 RLS를 우회하므로 별도 인증 필수.
alter table public.profiles enable row level security;
alter table public.support_programs enable row level security;
alter table public.recommendations enable row level security;
alter table public.bookmarks enable row level security;
alter table public.chat_history enable row level security;
alter table public.support_documents enable row level security;

-- 기본 권한을 명시적으로 제한한 다음 필요한 권한만 부여한다.
revoke all on table public.profiles, public.support_programs, public.recommendations,
    public.bookmarks, public.chat_history, public.support_documents from anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.support_programs to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.bookmarks to authenticated;
grant select, delete on public.recommendations, public.chat_history to authenticated;
grant all on public.profiles, public.support_programs, public.recommendations,
    public.bookmarks, public.chat_history, public.support_documents to service_role;

-- 공개 공고는 조회만 허용한다. 공고·문서 관리는 인증된 관리자 서버에서 수행한다.
drop policy if exists support_programs_read on public.support_programs;
create policy support_programs_read on public.support_programs
    for select to anon, authenticated using (true);

drop policy if exists profiles_own_select on public.profiles;
create policy profiles_own_select on public.profiles
    for select to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists profiles_own_insert on public.profiles;
create policy profiles_own_insert on public.profiles
    for insert to authenticated
    with check ((select auth.uid()) = user_id);

drop policy if exists profiles_own_update on public.profiles;
create policy profiles_own_update on public.profiles
    for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

drop policy if exists profiles_own_delete on public.profiles;
create policy profiles_own_delete on public.profiles
    for delete to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists bookmarks_own_select on public.bookmarks;
create policy bookmarks_own_select on public.bookmarks
    for select to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists bookmarks_own_insert on public.bookmarks;
create policy bookmarks_own_insert on public.bookmarks
    for insert to authenticated
    with check ((select auth.uid()) = user_id);

drop policy if exists bookmarks_own_update on public.bookmarks;
create policy bookmarks_own_update on public.bookmarks
    for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

drop policy if exists bookmarks_own_delete on public.bookmarks;
create policy bookmarks_own_delete on public.bookmarks
    for delete to authenticated
    using ((select auth.uid()) = user_id);

-- AI가 생성하는 추천·상담은 서버가 저장하고 사용자는 본인 데이터만 조회·삭제한다.

drop policy if exists recommendations_own_select on public.recommendations;
create policy recommendations_own_select on public.recommendations
    for select to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists recommendations_own_delete on public.recommendations;
create policy recommendations_own_delete on public.recommendations
    for delete to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists chat_history_own_select on public.chat_history;
create policy chat_history_own_select on public.chat_history
    for select to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists chat_history_own_delete on public.chat_history;
create policy chat_history_own_delete on public.chat_history
    for delete to authenticated
    using ((select auth.uid()) = user_id);

-- support_documents는 클라이언트 정책 없이 서버에서만 접근한다.
commit;
