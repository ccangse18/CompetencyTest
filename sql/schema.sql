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
    -- 선택 입력: 금액 자체가 아니라 사용자가 고른 넓은 범위만 저장한다.
    household_size smallint check (household_size between 1 and 20),
    children_count smallint check (children_count between 0 and 19),
    housing_type text check (housing_type in ('자가','전세','월세','공공임대','기타')),
    household_income_band text check (household_income_band in ('under_100','100_200','200_300','300_500','over_500')),
    asset_band text check (asset_band in ('under_5000','5000_10000','10000_30000','over_30000')),
    receiving_supports text[] check (cardinality(receiving_supports) <= 20),
    constraint profiles_children_household_check check (children_count < household_size),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.support_programs (
    id uuid primary key default gen_random_uuid(),
    -- bizinfo: 창업·기업 공고, welfare_central: 중앙부처 생활·복지 서비스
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
    sources jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create table if not exists public.support_documents (
    id uuid primary key default gen_random_uuid(),
    program_id uuid not null references public.support_programs(id) on delete cascade,
    content text not null,
    -- 기존 vector 컬럼을 유지하고 RAG 함수에서 모델·768차원을 확인한다.
    embedding extensions.vector,
    embedding_model text,
    chunk_index integer not null default 0,
    source_updated_at timestamptz,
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

-- RAG 함수·권한은 아래 migration과 동일하게 유지한다.
-- 기존 DB: 이 파일 전체를 Supabase SQL Editor에서 실행하세요.
-- 문서 검색용 메타데이터와 검증된 상담 근거 저장 컬럼을 추가합니다.
begin;
alter table public.support_documents add column if not exists embedding_model text;
alter table public.support_documents add column if not exists chunk_index integer not null default 0;
alter table public.support_documents add column if not exists source_updated_at timestamptz;
alter table public.chat_history add column if not exists sources jsonb not null default '[]'::jsonb;

create unique index if not exists support_documents_program_model_chunk_key
    on public.support_documents(program_id, embedding_model, chunk_index)
    where embedding_model is not null;

-- 교체 중 실패하면 이전 문서를 유지합니다. 공고가 바뀌었으면 재시도해야 합니다.
create or replace function public.replace_support_documents(
    p_program_id uuid, p_source_updated_at timestamptz,
    p_embedding_model text, p_chunks jsonb
) returns integer
language plpgsql security invoker set search_path = '' as $$
declare
    current_version timestamptz;
    chunk jsonb;
    vector_value extensions.vector;
    position integer := 0;
begin
    if p_embedding_model is null or length(p_embedding_model) = 0
       or jsonb_typeof(p_chunks) is distinct from 'array'
       or jsonb_array_length(p_chunks) not between 1 and 8 then
        raise exception 'Invalid document batch' using errcode = '22023';
    end if;
    select updated_at into current_version from public.support_programs
        where id = p_program_id for update;
    if not found or current_version is distinct from p_source_updated_at then
        raise exception 'Program changed; index again' using errcode = '40001';
    end if;
    delete from public.support_documents
        where program_id = p_program_id and embedding_model = p_embedding_model;
    for chunk in select value from jsonb_array_elements(p_chunks) loop
        if coalesce(length(chunk->>'content'), 0) not between 1 and 2000 then
            raise exception 'Invalid document content' using errcode = '22023';
        end if;
        vector_value := (chunk->'embedding')::text::extensions.vector;
        if vector_value is null or extensions.vector_dims(vector_value) <> 768
           or (vector_value operator(extensions.<#>) vector_value) >= 0 then
            raise exception 'Expected a nonzero 768-dimensional vector' using errcode = '22023';
        end if;
        insert into public.support_documents
            (program_id, content, embedding, embedding_model, chunk_index, source_updated_at)
        values (p_program_id, chunk->>'content', vector_value, p_embedding_model, position, p_source_updated_at);
        position := position + 1;
    end loop;
    return position;
end;
$$;

create or replace function public.match_support_documents(
    query_embedding extensions.vector, embedding_model_name text,
    match_count integer default 5, match_threshold double precision default 0.35
) returns table (
    source_id uuid, program_id uuid, content text, title text,
    source_url text, similarity double precision, end_date date
)
language plpgsql stable security invoker set search_path = '' as $$
begin
    if query_embedding is null or extensions.vector_dims(query_embedding) <> 768
       or (query_embedding operator(extensions.<#>) query_embedding) >= 0
       or match_count is null or match_count not between 1 and 10
       or match_threshold is null or match_threshold not between -1 and 1 then
        raise exception 'Invalid search input' using errcode = '22023';
    end if;
    return query
    with eligible as materialized (
        select d.id as document_id, d.program_id as pid, d.content as body,
            d.embedding as vector_value, p.title as program_title,
            p.source_url as url, p.end_date as deadline
        from public.support_documents d
        join public.support_programs p on p.id = d.program_id
        where d.embedding_model = embedding_model_name
          and d.source_updated_at = p.updated_at
          and d.embedding is not null and extensions.vector_dims(d.embedding) = 768
          and (p.end_date is null or p.end_date >= (current_timestamp at time zone 'Asia/Seoul')::date)
    ), scored as (
        select e.*, 1 - (e.vector_value operator(extensions.<=>) query_embedding) as score
        from eligible e
    )
    select s.document_id, s.pid, s.body, s.program_title, s.url, s.score, s.deadline
    from scored s where s.score >= match_threshold
    order by s.score desc, s.document_id limit match_count;
end;
$$;

revoke all on function public.replace_support_documents(uuid,timestamptz,text,jsonb) from public, anon, authenticated;
grant execute on function public.replace_support_documents(uuid,timestamptz,text,jsonb) to service_role;
revoke all on function public.match_support_documents(extensions.vector,text,integer,double precision) from public, anon, authenticated;
grant execute on function public.match_support_documents(extensions.vector,text,integer,double precision) to service_role;
commit;
