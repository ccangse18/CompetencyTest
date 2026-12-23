"""RAG 벡터·색인·검증된 인용·검색 실패 흐름을 외부 요청 없이 검증한다."""

import math
import os
import unittest
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
from uuid import UUID

from fastapi.testclient import TestClient
from postgrest.exceptions import APIError

from src.api.rag_api import RAGError, build_document_chunks, embed_texts, validate_vector
from src.app.chat_app import retrieve_chat_sources, validate_citations, build_targeted_answer, quote_candidates, requested_evidence_fields
from src.app.main import app
from src.db import document as document_db
from src.model.chat_model import ChatAIDraft
from src.model.document_model import DocumentSource


USER_ID = "11111111-1111-4111-8111-111111111111"
PID = "22222222-2222-4222-8222-222222222222"
SID = "33333333-3333-4333-8333-333333333333"
CID = "44444444-4444-4444-8444-444444444444"
VERSION = "2026-12-23T00:00:00Z"
PROGRAM = {"id": PID, "title": "부산 창업 교육", "description": "예비창업자에게 교육을 제공합니다.", "eligibility": "예비창업자", "region": "부산", "updated_at": VERSION}
DOC = DocumentSource(source_id=SID, program_id=PID, content="공고명: 부산 창업 교육\n신청대상 요약: 예비창업자\n교육을 제공합니다.", title="부산 창업 교육", source_url="https://www.bizinfo.go.kr/notice", similarity=0.8)
DRAFT_DATA = {"answer": "공고 요약에 예비창업자를 대상으로 교육을 제공한다고 안내합니다. 원문 자격을 확인하세요.", "follow_up_questions": [], "profile_updates": [], "citations": [{"source_id": SID, "quote": "신청대상 요약: 예비창업자"}]}
DRAFT = ChatAIDraft.model_validate(DRAFT_DATA)
VECTOR = [1.0] + [0.0] * 767


class EmbeddingTests(unittest.TestCase):
    def test_vectors_validate_dimension_finiteness_and_norm(self):
        result = validate_vector([2.0] + [0.0] * 767)
        self.assertEqual(result, VECTOR)
        for value in [[0.0] * 768, [1.0], [float("nan")] + [0.0] * 767, [float("inf")] + [0.0] * 767, [True] + [0.0] * 767]:
            with self.assertRaises(RAGError):
                validate_vector(value)

    def test_chunks_are_bounded_and_report_truncation(self):
        short, truncated = build_document_chunks(PROGRAM)
        self.assertFalse(truncated)
        self.assertIn("신청대상", short[0])
        long, truncated = build_document_chunks({**PROGRAM, "description": "긴 내용" * 5000})
        self.assertTrue(truncated)
        self.assertEqual(len(long), 8)
        self.assertTrue(all(len(chunk) <= 1200 for chunk in long))
        self.assertTrue(build_document_chunks({**PROGRAM, "description": "x" * 9000})[1])
        self.assertEqual(build_document_chunks({}), ([], False))

    @patch("src.api.rag_api.genai.Client")
    def test_embedding_uses_correct_task_and_dimension(self, factory):
        client = factory.return_value.__enter__.return_value
        client.models.embed_content.return_value = SimpleNamespace(embeddings=[SimpleNamespace(values=VECTOR)])
        with patch.dict(os.environ, {"GEMINI_API_KEY": "private-key", "GEMINI_EMBEDDING_MODEL": "test-embedding-model"}):
            self.assertEqual(embed_texts(["공고"], "RETRIEVAL_DOCUMENT"), [VECTOR])
        kwargs = client.models.embed_content.call_args.kwargs
        self.assertEqual(kwargs["model"], "test-embedding-model")
        self.assertEqual(kwargs["config"].task_type, "RETRIEVAL_DOCUMENT")
        self.assertEqual(kwargs["config"].output_dimensionality, 768)

    @patch("src.api.rag_api.genai.Client")
    def test_invalid_inputs_do_not_call_provider(self, factory):
        for texts in [[], [""], ["x" * 4001], ["a"] * 9]:
            with self.assertRaises(ValueError):
                embed_texts(texts, "RETRIEVAL_QUERY")
        with patch.dict(os.environ, {"GEMINI_API_KEY": ""}):
            with self.assertRaises(RAGError) as error:
                embed_texts(["query"], "RETRIEVAL_QUERY")
            self.assertEqual(error.exception.code, "rag_embedding_not_configured")
        factory.assert_not_called()

    @patch("src.api.rag_api.genai.Client")
    def test_bad_response_and_provider_error_are_sanitized(self, factory):
        client = factory.return_value.__enter__.return_value
        with patch.dict(os.environ, {"GEMINI_API_KEY": "private-key"}):
            client.models.embed_content.return_value = SimpleNamespace(embeddings=[])
            with self.assertRaises(RAGError) as error:
                embed_texts(["query"], "RETRIEVAL_QUERY")
            self.assertEqual(error.exception.code, "rag_invalid_embedding")
            client.models.embed_content.side_effect = Exception("private-key")
            with self.assertRaises(RAGError) as error:
                embed_texts(["query"], "RETRIEVAL_QUERY")
            self.assertEqual(str(error.exception), "rag_embedding_unavailable")


class DocumentDBTests(unittest.TestCase):
    @patch("src.db.document.get_client")
    def test_atomic_replacement_passes_source_version(self, factory):
        factory.return_value.rpc.return_value.execute.return_value.data = 1
        self.assertEqual(document_db.replace_documents(PROGRAM, "model", ["공고"], [VECTOR]), 1)
        name, params = factory.return_value.rpc.call_args.args
        self.assertEqual(name, "replace_support_documents")
        self.assertEqual(params["p_source_updated_at"], VERSION)
        self.assertEqual(params["p_program_id"], PID)
        self.assertEqual(params["p_chunks"][0]["embedding"], VECTOR)

    @patch("src.db.document.get_client")
    def test_search_passes_model_threshold_and_count(self, factory):
        factory.return_value.rpc.return_value.execute.return_value.data = [DOC.model_dump(mode="json")]
        result = document_db.search_documents(VECTOR, "model")
        self.assertEqual(result[0].source_id, UUID(SID))
        name, params = factory.return_value.rpc.call_args.args
        self.assertEqual(name, "match_support_documents")
        self.assertEqual(params["embedding_model_name"], "model")
        self.assertEqual(params["match_count"], 5)

    @patch("src.db.document.get_client")
    def test_index_pagination_is_bounded(self, factory):
        query = MagicMock()
        for name in ["select", "order", "range"]:
            getattr(query, name).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value.data = []
        document_db.get_index_programs(5, None, 3)
        query.range.assert_called_once_with(10, 14)


class CitationTests(unittest.TestCase):
    def test_exact_source_and_quote_are_required(self):
        verified, bad = validate_citations(DRAFT, [DOC])
        self.assertFalse(bad)
        self.assertEqual(verified[0].quote, "신청대상 요약: 예비창업자")
        self.assertEqual(verified[0].source_url, DOC.source_url)
        for citations in [[{"source_id": PID, "quote": "예비창업자"}], [{"source_id": SID, "quote": "지원금 1억원"}], DRAFT_DATA["citations"] * 2]:
            draft = ChatAIDraft.model_validate({**DRAFT_DATA, "citations": citations})
            self.assertEqual(validate_citations(draft, [DOC]), ([], True))

    def test_whitespace_only_changes_use_original_excerpt(self):
        draft = ChatAIDraft.model_validate({**DRAFT_DATA, "citations": [{"source_id": SID.upper(), "quote": "신청대상요약: 예비창업자"}]})
        sources, bad = validate_citations(draft, [DOC])
        self.assertFalse(bad)
        self.assertEqual(sources[0].quote, "신청대상 요약: 예비창업자")

    def test_model_cannot_set_source_url(self):
        unsafe = DOC.model_copy(update={"source_url": "javascript:alert(1)"})
        citations, _ = validate_citations(DRAFT, [unsafe])
        self.assertIsNone(citations[0].source_url)

    @patch("src.app.chat_app.embed_texts")
    @patch("src.app.chat_app.document_db.has_indexed_documents", return_value=False)
    def test_no_documents_avoids_embedding_cost(self, exists, embed):
        result = retrieve_chat_sources({"profile": {}, "current_message": "질문"})
        self.assertEqual(result[1], "no_match")
        embed.assert_not_called()

    @patch("src.app.chat_app.document_db.search_documents", return_value=[DOC])
    @patch("src.app.chat_app.embed_texts", return_value=[VECTOR])
    @patch("src.app.chat_app.document_db.has_indexed_documents", return_value=True)
    def test_question_uses_query_embedding(self, exists, embed, search):
        sources, status, warnings = retrieve_chat_sources({"profile": {"region": "부산", "interests": ["교육"]}, "current_message": "어떤 교육이 있나요?"})
        self.assertEqual(status, "matched")
        self.assertEqual(sources, [DOC])
        self.assertEqual(embed.call_args.args[1], "RETRIEVAL_QUERY")

    @patch("src.app.chat_app.document_db.has_indexed_documents", side_effect=APIError({"code": "PGRST204", "message": "private"}))
    def test_missing_schema_falls_back_without_raw_error(self, exists):
        sources, status, warnings = retrieve_chat_sources({"profile": {}, "current_message": "질문"})
        self.assertEqual(status, "unavailable")
        self.assertIn("rag_schema_not_ready", warnings[0])
        self.assertNotIn("private", warnings[0])


class RequestedEvidenceTests(unittest.TestCase):
    def test_question_intent(self):
        self.assertEqual(requested_evidence_fields("지원대상과 신청기간을 알려주세요"), ["eligibility", "period"])
        self.assertEqual(requested_evidence_fields("누가 신청하고 언제 마감하나요?"), ["eligibility", "period"])
        self.assertEqual(requested_evidence_fields("사업 내용을 설명해 주세요"), [])

    def test_per_program_targets_and_periods_use_actual_field_quotes(self):
        first = DOC.model_copy(update={"content": DOC.content + "\n접수 시작일: 2026-12-01\n접수 마감일: 2026-12-31"})
        second = DOC.model_copy(update={"source_id": UUID(CID), "program_id": UUID(USER_ID), "title": "다른 지원사업", "content": "공고명: 다른 지원사업\n신청대상 요약: 중소기업\n신청기간(원문): 상시 접수"})
        answer, sources, warnings = build_targeted_answer([first, second], ["eligibility", "period"])
        self.assertIn("지원대상(요약): 예비창업자", answer)
        self.assertIn("지원대상(요약): 중소기업", answer)
        self.assertIn("2026-12-01 ~ 2026-12-31", answer)
        self.assertIn("신청기간: 상시 접수", answer)
        self.assertEqual(len(sources), 5)
        self.assertEqual(warnings, [])
        for source in sources:
            self.assertIn(source.field, {"eligibility", "period"})
            self.assertFalse(source.quote.startswith("공고명:"))
            actual = first if source.source_id == first.source_id else second
            self.assertIn(source.quote, actual.content)

    def test_missing_period_is_not_inferred_as_open_ended(self):
        answer, sources, warnings = build_targeted_answer([DOC], ["eligibility", "period"])
        self.assertIn("신청기간: 수집된 자료에서 확인하지 못했습니다", answer)
        self.assertNotIn("상시 접수", answer)
        self.assertEqual(len(sources), 1)
        self.assertEqual(sources[0].field, "eligibility")
        self.assertTrue(warnings)

    def test_one_date_does_not_invent_the_other_date(self):
        for line in ["접수 시작일: 2026-12-01", "접수 마감일: 2026-12-31"]:
            doc = DOC.model_copy(update={"content": line})
            answer, sources, _ = build_targeted_answer([doc], ["period"])
            self.assertIn("수집 자료에 없습니다", answer)
            self.assertEqual(sources[0].quote, line)
            self.assertNotIn(" ~ ", answer)

    def test_unknown_period_raw_text_is_preserved(self):
        doc = DOC.model_copy(update={"content": "공고 내용 요약: 교육 지원\n신청기간(원문): 예산 소진 시까지"})
        answer, sources, _ = build_targeted_answer([doc], ["period"])
        self.assertIn("예산 소진 시까지", answer)
        self.assertEqual(sources[0].quote, "신청기간(원문): 예산 소진 시까지")

    def test_multiple_chunks_are_combined_without_duplicate_program(self):
        second = DOC.model_copy(update={"source_id": UUID(CID), "content": "접수 시작일: 2026-12-01\n접수 마감일: 2026-12-31"})
        answer, sources, warnings = build_targeted_answer([DOC, second], ["eligibility", "period"])
        self.assertEqual(answer.count(DOC.title), 1)
        self.assertEqual(len(sources), 3)
        self.assertEqual(str(sources[0].source_id), SID)
        self.assertEqual(str(sources[1].source_id), CID)
        self.assertEqual(warnings, [])

    def test_title_only_is_not_enough_for_any_content_answer(self):
        title_doc = DOC.model_copy(update={"content": "공고명: " + DOC.title})
        answer, sources, warnings = build_targeted_answer([title_doc], ["eligibility", "period"])
        self.assertEqual((answer, sources), ("", []))
        self.assertTrue(warnings)
        self.assertEqual(quote_candidates(title_doc, []), [])
        for quote in ["공고명: " + DOC.title, DOC.title, "창업 교육"]:
            draft = ChatAIDraft.model_validate({**DRAFT_DATA, "citations": [{"source_id": SID, "quote": quote}]})
            self.assertEqual(validate_citations(draft, [title_doc]), ([], True))

    def test_distinct_field_quotes_from_same_source_are_allowed(self):
        doc = DOC.model_copy(update={"content": DOC.content + "\n접수 마감일: 2026-12-31"})
        draft = ChatAIDraft.model_validate({**DRAFT_DATA, "citations": [{"source_id": SID, "quote": "신청대상 요약: 예비창업자"}, {"source_id": SID, "quote": "접수 마감일: 2026-12-31"}]})
        sources, bad = validate_citations(draft, [doc])
        self.assertFalse(bad)
        self.assertEqual([source.field for source in sources], ["eligibility", "period"])
        self.assertEqual(quote_candidates(doc, ["period"]), ["접수 마감일: 2026-12-31"])


class RAGRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)
        self.headers = {"Authorization": "Bearer token"}
        env = patch.dict(os.environ, {"ADMIN_USER_IDS": USER_ID})
        env.start()
        self.addCleanup(env.stop)
        targets = [
            ("src.app.auth_app.auth_api.get_user", SimpleNamespace(id=USER_ID, email="user@example.com")),
            ("src.app.chat_app.profile_db.get_profile", None),
            ("src.app.chat_app.chat_db.recent_chats", []),
            ("src.app.chat_app.consult_profile", DRAFT),
            ("src.app.chat_app.chat_db.create_chat", {"id": CID}),
            ("src.app.chat_app.retrieve_chat_sources", ([DOC], "matched", [])),
        ]
        mocks = []
        for target, result in targets:
            p = patch(target, return_value=result)
            mocks.append(p.start())
            self.addCleanup(p.stop)
        self.auth, self.profile, self.history, self.ai, self.save, self.retrieve = mocks

    def test_grounded_chat_persists_verified_quote_and_link(self):
        response = self.client.post("/chat/", headers=self.headers, json={"message": "지원대상을 알려주세요."})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["rag_status"], "matched")
        self.assertEqual(response.json()["sources"][0]["source_id"], SID)
        self.assertIn(DOC.source_url, response.json()["answer"])
        self.assertEqual(self.save.call_args.args[4][0]["quote"], "신청대상 요약: 예비창업자")

    def test_target_question_ignores_title_only_and_wrong_model_facts(self):
        self.ai.return_value = ChatAIDraft.model_validate({**DRAFT_DATA, "answer": "지원대상은 모두 중소기업이며 2020-01-01에 마감됩니다.", "citations": [{"source_id": SID, "quote": "공고명: " + DOC.title}]})
        response = self.client.post("/chat/", headers=self.headers, json={"message": "지원대상과 신청기간을 알려주세요"})
        self.assertEqual(response.status_code, 201)
        result = response.json()
        self.assertEqual(result["rag_status"], "matched")
        self.assertIn("지원대상(요약): 예비창업자", result["answer"])
        self.assertIn("신청기간: 수집된 자료에서 확인하지 못했습니다", result["answer"])
        self.assertNotIn("2020-01-01", response.text)
        self.assertNotIn("모두 중소기업", response.text)
        self.assertEqual(result["sources"][0]["field"], "eligibility")
        self.assertEqual(self.save.call_args.args[4][0]["field"], "eligibility")
        context = self.ai.call_args.args[0]
        self.assertEqual(context["requested_evidence_fields"], ["eligibility", "period"])
        self.assertNotIn("공고명:", " ".join(context["retrieved_documents"][0]["quote_candidates"]))

    def test_fabricated_quote_discards_specific_answer(self):
        self.ai.return_value = ChatAIDraft.model_validate({**DRAFT_DATA, "answer": "지원금 1억원을 받습니다.", "follow_up_questions": ["가짜사업 1억원을 받으시겠어요?"], "citations": [{"source_id": SID, "quote": "없는 인용문"}]})
        response = self.client.post("/chat/", headers=self.headers, json={"message": "지원금 얼마인가요?"})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["rag_status"], "unverified")
        self.assertNotIn("1억원", response.text)
        self.assertEqual(response.json()["sources"], [])

    def test_no_match_does_not_publish_model_claim(self):
        self.retrieve.return_value = ([], "no_match", [])
        self.ai.return_value = ChatAIDraft.model_validate({**DRAFT_DATA, "answer": "가짜사업 1억원 보장", "citations": []})
        response = self.client.post("/chat/", headers=self.headers, json={"message": "지원사업 추천"})
        self.assertNotIn("가짜사업", response.json()["answer"])
        self.assertEqual(response.json()["rag_status"], "no_match")

    def test_disabled_rag_preserves_profile_chat(self):
        response = self.client.post("/chat/", headers=self.headers, json={"message": "프로필을 바꾸고 싶어요.", "use_rag": False})
        self.assertEqual(response.status_code, 201)
        self.retrieve.assert_not_called()
        self.assertEqual(response.json()["rag_status"], "disabled")
        self.assertEqual(response.json()["sources"], [])

    @patch("src.app.admin_app.document_db.get_index_programs")
    def test_index_requires_both_admin_and_login(self, programs):
        self.assertEqual(self.client.post("/admin/support-documents/index", headers={"X-Admin-Key": "admin-secret"}, json={}).status_code, 401)
        with patch.dict(os.environ, {"ADMIN_USER_IDS": ""}):
            self.assertEqual(self.client.post("/admin/support-documents/index", headers={"Authorization": "Bearer token"}, json={}).status_code, 403)
        programs.assert_not_called()

    @patch("src.app.admin_app.document_db.replace_documents", return_value=1)
    @patch("src.app.admin_app.embed_texts", return_value=[VECTOR])
    @patch("src.app.admin_app.document_db.indexed_versions", return_value={})
    @patch("src.app.admin_app.document_db.get_index_programs", return_value=[PROGRAM])
    def test_index_then_skip_current_or_force(self, programs, versions, embed, replace):
        path = "/admin/support-documents/index"
        response = self.client.post(path, headers=self.headers, json={"limit": 1})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["indexed_programs"], 1)
        self.assertEqual(embed.call_args.args[1], "RETRIEVAL_DOCUMENT")
        versions.return_value = {PID: VERSION}
        embed.reset_mock()
        response = self.client.post(path, headers=self.headers, json={"limit": 1})
        self.assertEqual(response.json()["skipped_programs"], 1)
        embed.assert_not_called()
        response = self.client.post(path, headers=self.headers, json={"limit": 1, "force": True})
        self.assertEqual(response.json()["indexed_programs"], 1)
        embed.assert_called_once()

    @patch("src.app.admin_app.document_db.replace_documents")
    @patch("src.app.admin_app.embed_texts", side_effect=RAGError("rag_embedding_unavailable"))
    @patch("src.app.admin_app.document_db.indexed_versions", return_value={})
    @patch("src.app.admin_app.document_db.get_index_programs", return_value=[PROGRAM])
    def test_failed_embedding_does_not_delete_documents(self, programs, versions, embed, replace):
        response = self.client.post("/admin/support-documents/index", headers=self.headers, json={})
        self.assertEqual(response.status_code, 502)
        self.assertEqual(response.json()["detail"]["code"], "rag_index_failed")
        replace.assert_not_called()

    @patch("src.app.admin_app.document_db.get_index_programs")
    def test_invalid_index_request_does_not_read_db(self, programs):
        for body in [{"limit": 11}, {"limit": True}, {"page": 0}, {"url": "https://other.example"}]:
            self.assertEqual(self.client.post("/admin/support-documents/index", headers=self.headers, json=body).status_code, 422)
        programs.assert_not_called()


if __name__ == "__main__":
    unittest.main()
