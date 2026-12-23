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
