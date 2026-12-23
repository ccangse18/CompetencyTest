"""공고 조각/질문을 Gemini 768차원 임베딩으로 변환한다."""

import math
import os
from typing import Literal

from google import genai
from google.genai import types

from src.api.config import get_required_env


EMBEDDING_DIMENSIONS = 768
DEFAULT_EMBEDDING_MODEL = "gemini-embedding-001"
MAX_CHUNKS = 8


class RAGError(Exception):
    def __init__(self, code: str):
        self.code = code
        super().__init__(code)


def get_embedding_model() -> str:
    return os.getenv("GEMINI_EMBEDDING_MODEL", "").strip() or DEFAULT_EMBEDDING_MODEL


def build_document_chunks(program: dict) -> tuple[list[str], bool]:
    # API로 수집한 내용만 사용한다. 링크의 웹 페이지나 PDF 전체를 읽은 것은 아니다.
    fields = [
        ("공고명", "title"), ("지원분야", "category"), ("지원지역", "region"),
        ("소관기관", "organization"), ("신청대상 요약", "eligibility"),
        ("접수 시작일", "start_date"), ("접수 마감일", "end_date"),
        ("공고 내용 요약", "description"),
    ]
    text = "\n".join(f"{label}: {program[key]}" for label, key in fields if program.get(key))
    if not text.strip():
        return [], False
    size, overlap = 1200, 150
    chunks = []
    start = 0
    while start < len(text) and len(chunks) < MAX_CHUNKS:
        chunks.append(text[start:start + size])
        if start + size >= len(text):
            return chunks, False
        start += size - overlap
    # 마지막 조각으로 끝까지 읽었으면 위에서 반환하므로 여기서는 상한에 걸린 상태다.
    return chunks, True


def validate_vector(values) -> list[float]:
    # 잘못된 차원·무한대·NaN·0벡터를 DB에 보내지 않는다.
    if not isinstance(values, list) or len(values) != EMBEDDING_DIMENSIONS:
        raise RAGError("rag_invalid_embedding")
    if any(type(value) not in {int, float} or not math.isfinite(value) for value in values):
        raise RAGError("rag_invalid_embedding")
    norm = math.sqrt(sum(value * value for value in values))
    if not math.isfinite(norm) or norm <= 0:
        raise RAGError("rag_invalid_embedding")
    return [value / norm for value in values]


def embed_texts(texts: list[str], task: Literal["RETRIEVAL_DOCUMENT", "RETRIEVAL_QUERY"]) -> list[list[float]]:
    if not texts or len(texts) > MAX_CHUNKS or any(not isinstance(text, str) or not text.strip() or len(text) > 4000 for text in texts):
        raise ValueError("임베딩 문장 수와 길이를 확인하세요.")
    if task not in {"RETRIEVAL_DOCUMENT", "RETRIEVAL_QUERY"}:
        raise ValueError("임베딩 작업 유형을 확인하세요.")
    try:
        key = get_required_env("GEMINI_API_KEY")
    except ValueError:
        raise RAGError("rag_embedding_not_configured") from None
    try:
        with genai.Client(api_key=key, http_options=types.HttpOptions(
            timeout=30000, retry_options=types.HttpRetryOptions(attempts=1),
        )) as client:
            response = client.models.embed_content(
                model=get_embedding_model(), contents=texts,
                config=types.EmbedContentConfig(task_type=task, output_dimensionality=EMBEDDING_DIMENSIONS),
            )
        embeddings = response.embeddings
        if not embeddings or len(embeddings) != len(texts):
            raise RAGError("rag_invalid_embedding")
        return [validate_vector(item.values) for item in embeddings]
    except RAGError:
        raise
    except Exception:
        raise RAGError("rag_embedding_unavailable") from None
