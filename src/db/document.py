"""검색 문서 메타데이터와 문서 교체/유사도 검색 RPC를 호출한다."""

from src.api.db_api import get_client
from src.model.document_model import DocumentSource


def get_index_programs(limit=3, program_ids=None, page=1) -> list[dict]:
    query = get_client().table("support_programs").select("*")
    if program_ids:
        query = query.in_("id", [str(value) for value in program_ids])
    start = 0 if program_ids else (page - 1) * limit
    return query.order("updated_at", desc=True).order("id").range(start, start + limit - 1).execute().data


def indexed_versions(program_ids: list[str], model: str) -> dict[str, str]:
    if not program_ids:
        return {}
    rows = (
        get_client().table("support_documents").select("program_id,source_updated_at")
        .eq("embedding_model", model).eq("chunk_index", 0).in_("program_id", program_ids).execute().data
    )
    return {row["program_id"]: row["source_updated_at"] for row in rows}


def replace_documents(program: dict, model: str, chunks: list[str], vectors: list[list[float]]) -> int:
    if not chunks or len(chunks) != len(vectors) or len(chunks) > 8:
        raise ValueError("문서와 임베딩 개수를 확인하세요.")
    # 삭제와 삽입, 공고 버전 확인을 DB 함수 하나에서 원자적으로 처리한다.
    result = get_client().rpc("replace_support_documents", {
        "p_program_id": str(program["id"]),
        "p_source_updated_at": program["updated_at"],
        "p_embedding_model": model,
        "p_chunks": [{"content": text, "embedding": vector} for text, vector in zip(chunks, vectors)],
    }).execute()
    return int(result.data)


def has_indexed_documents(model: str) -> bool:
    # 문서가 없으면 질문 임베딩 비용부터 발생시키지 않는다.
    rows = get_client().table("support_documents").select("id").eq("embedding_model", model).limit(1).execute().data
    return bool(rows)


def search_documents(vector: list[float], model: str, top_k=5, threshold=0.35) -> list[DocumentSource]:
    rows = get_client().rpc("match_support_documents", {
        "query_embedding": vector, "embedding_model_name": model,
        "match_count": top_k, "match_threshold": threshold,
    }).execute().data
    return [DocumentSource.model_validate(row) for row in rows]
