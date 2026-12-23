"""상담과 승인 흐름을 실제 개인 대화·DB 변경·AI 호출 없이 검증한다."""

import json
import os
import unittest
from datetime import date
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
from uuid import UUID

import httpx
from fastapi.testclient import TestClient
from postgrest.exceptions import APIError
from pydantic import ValidationError

from src.api.llm_api import LLMError, consult_profile, redact_chat_text
from src.app.chat_app import build_chat_context, build_profile_proposal
from src.app.main import app
from src.db import chat as chat_db
from src.db.profile import update_profile_if_version
from src.model.chat_model import ChatAIDraft


USER_ID = "11111111-1111-4111-8111-111111111111"
CHAT_ID = "22222222-2222-4222-8222-222222222222"
OTHER_ID = "99999999-9999-4999-8999-999999999999"
VERSION = "2026-12-23T00:00:00Z"
PROFILE = {"user_id": USER_ID, "birth_year": 2000, "region": "서울특별시 강남구", "occupation": "예비창업자", "business_status": "미등록", "business_type": None, "interests": ["창업"], "created_at": VERSION, "updated_at": VERSION}
MESSAGE = "지역은 부산이고 관심 분야는 교육입니다."
DRAFT_DATA = {"answer": "정보를 확인했습니다. 변경안을 검토해 주세요.", "follow_up_questions": ["어떤 업종에 관심이 있나요?"], "profile_updates": [{"field": "region", "value": "부산", "evidence": "지역은 부산"}, {"field": "interests", "value": ["창업", "교육"], "evidence": "관심 분야는 교육"}]}
DRAFT = ChatAIDraft.model_validate(DRAFT_DATA)
PROPOSAL = {"status": "pending", "profile_version": VERSION, "changes": [{"field": "region", "previous_value": "서울특별시 강남구", "proposed_value": "부산", "evidence": "지역은 부산"}, {"field": "interests", "previous_value": ["창업"], "proposed_value": ["창업", "교육"], "evidence": "관심 분야는 교육"}]}
ROW = {"id": CHAT_ID, "user_id": USER_ID, "question": MESSAGE, "answer": "답변", "profile_proposal": PROPOSAL, "created_at": VERSION}
UPDATED = {**PROFILE, "region": "부산", "updated_at": "2026-12-23T00:01:00Z"}


class ChatContextTests(unittest.TestCase):
    def test_redacts_basic_sensitive_patterns_without_destroying_dates(self):
        value = "메일 learner@example.com, 전화 010-1234-5678, 주민번호 000101-3123456, 키 sb_secret_abcdef, 사업시작 2026-01-01"
        result = redact_chat_text(value)
        for secret in ["learner@example.com", "010-1234-5678", "000101-3123456", "sb_secret_abcdef"]:
            self.assertNotIn(secret, result)
        self.assertIn("2026-01-01", result)

    @patch("src.app.chat_app.today_kst", return_value=date(2026, 12, 23))
    def test_context_minimizes_profile_and_redacts_history(self, today):
        profile = {**PROFILE, "email": "not-sent@example.com", "access_token": "not-sent-token"}
        recent = [{"question": "메일 learner@example.com", "answer": "전화 010-1234-5678"}]
        context = build_chat_context(profile, recent, MESSAGE)
        data = json.dumps(context, ensure_ascii=False)
        for secret in [USER_ID, "not-sent@example.com", "not-sent-token", "learner@example.com", "010-1234-5678", "2000", "강남구", "updated_at"]:
            self.assertNotIn(secret, data)
        self.assertEqual(context["profile"]["region"], "서울")
        self.assertIn("20대", context["profile"]["age_band"])

    def test_valid_changes_do_not_mutate_profile(self):
        proposal, ignored = build_profile_proposal(PROFILE, DRAFT, MESSAGE)
        self.assertEqual(ignored, 0)
        self.assertEqual(proposal.profile_version, VERSION)
        self.assertEqual([item.field for item in proposal.changes], ["region", "interests"])
        self.assertEqual(PROFILE["region"], "서울특별시 강남구")

    def test_wrong_evidence_invalid_value_and_sensitive_value_are_dropped(self):
        draft = ChatAIDraft.model_validate({**DRAFT_DATA, "profile_updates": [
            {"field": "region", "value": "부산", "evidence": "과거의 발언"},
            {"field": "birth_year", "value": 2999, "evidence": "지역은 부산"},
            {"field": "business_type", "value": "learner@example.com", "evidence": "지역은 부산"},
            {"field": "occupation", "value": "null", "evidence": "지역은 부산"},
        ]})
        proposal, ignored = build_profile_proposal(PROFILE, draft, MESSAGE)
        self.assertIsNone(proposal)
        self.assertEqual(ignored, 4)

    def test_no_profile_can_receive_proposal(self):
        proposal, ignored = build_profile_proposal(None, DRAFT, MESSAGE)
        self.assertIsNone(proposal.profile_version)
        self.assertIsNone(proposal.changes[0].previous_value)

    def test_unchanged_value_is_not_a_proposal(self):
        draft = ChatAIDraft.model_validate({**DRAFT_DATA, "profile_updates": [{"field": "business_status", "value": "미등록", "evidence": "미등록"}]})
        proposal, ignored = build_profile_proposal(PROFILE, draft, "현재 미등록입니다")
        self.assertEqual((proposal, ignored), (None, 0))

    def test_ai_cannot_propose_auth_fields(self):
        with self.assertRaises(ValidationError):
            ChatAIDraft.model_validate({**DRAFT_DATA, "profile_updates": [{"field": "user_id", "value": OTHER_ID, "evidence": "지역은 부산"}]})


class ChatLLMTests(unittest.TestCase):
    def setUp(self):
        env = patch.dict(os.environ, {"GEMINI_API_KEY": "private-key", "GEMINI_MODEL": "test-model"})
        env.start()
        self.addCleanup(env.stop)
        factory = patch("src.api.llm_api.genai.Client")
        self.factory = factory.start()
        self.addCleanup(factory.stop)
        self.client = self.factory.return_value.__enter__.return_value
        self.response = SimpleNamespace(candidates=[SimpleNamespace(finish_reason="STOP")], text=json.dumps(DRAFT_DATA, ensure_ascii=False))
        self.client.models.generate_content.return_value = self.response

    def test_valid_chat_schema_and_bounded_call(self):
        result = consult_profile({"current_message": MESSAGE})
        self.assertEqual(result.profile_updates[0].field, "region")
        kwargs = self.client.models.generate_content.call_args.kwargs
        self.assertEqual(kwargs["model"], "test-model")
        self.assertEqual(kwargs["config"].response_json_schema, ChatAIDraft.model_json_schema())
        self.assertEqual(self.factory.call_args.kwargs["http_options"].timeout, 30000)

    def test_duplicate_fields_rejected(self):
        self.response.text = json.dumps({**DRAFT_DATA, "profile_updates": [DRAFT_DATA["profile_updates"][0]] * 2})
        with self.assertRaises(LLMError) as error:
            consult_profile({})
        self.assertEqual(error.exception.code, "gemini_invalid_response")

    def test_truncated_malformed_and_missing_setting_fail_safely(self):
        self.response.candidates[0].finish_reason = "MAX_TOKENS"
        with self.assertRaises(LLMError) as error:
            consult_profile({})
        self.assertEqual(error.exception.code, "gemini_incomplete")
        self.response.candidates[0].finish_reason = "STOP"
        self.response.text = "private-key malformed"
        with self.assertRaises(LLMError) as error:
            consult_profile({})
        self.assertEqual(str(error.exception), "gemini_invalid_response")
        with patch.dict(os.environ, {"GEMINI_API_KEY": ""}):
            with self.assertRaises(LLMError) as error:
                consult_profile({})
            self.assertEqual(error.exception.code, "gemini_not_configured")

    def test_sdk_error_is_not_echoed(self):
        self.client.models.generate_content.side_effect = Exception("private-key personal-message")
        with self.assertRaises(LLMError) as error:
            consult_profile({})
        self.assertEqual(str(error.exception), "gemini_unavailable")


class ChatDatabaseTests(unittest.TestCase):
    @patch("src.db.chat.get_client")
    def test_recent_history_is_user_scoped_and_chronological(self, factory):
        query = MagicMock()
        for name in ["select", "eq", "order", "limit"]:
            getattr(query, name).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value.data = [{"question": "최신"}, {"question": "이전"}]
        self.assertEqual(chat_db.recent_chats(UUID(USER_ID)), [{"question": "이전"}, {"question": "최신"}])
        query.eq.assert_called_once_with("user_id", USER_ID)
        query.limit.assert_called_once_with(6)

    @patch("src.db.chat.get_client")
    def test_get_delete_and_mark_all_filter_owner_and_chat_id(self, factory):
        query = MagicMock()
        for name in ["select", "eq", "limit", "delete", "update"]:
            getattr(query, name).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value.data = [ROW]
        actions = [lambda: chat_db.get_chat(UUID(USER_ID), UUID(CHAT_ID)), lambda: chat_db.delete_chat(UUID(USER_ID), UUID(CHAT_ID)), lambda: chat_db.mark_proposal_applied(UUID(USER_ID), UUID(CHAT_ID), PROPOSAL)]
        for action in actions:
            query.eq.reset_mock()
            action()
            self.assertEqual(query.eq.call_args_list[0].args, ("user_id", USER_ID))
            self.assertEqual(query.eq.call_args_list[1].args, ("id", CHAT_ID))

    @patch("src.db.chat.get_client")
    def test_insert_uses_fixed_user_and_keeps_proposal_separate(self, factory):
        query = factory.return_value.table.return_value
        query.insert.return_value.execute.return_value.data = [ROW]
        chat_db.create_chat(UUID(USER_ID), "질문", "답변", PROPOSAL)
        self.assertEqual(query.insert.call_args.args[0]["user_id"], USER_ID)
        self.assertEqual(query.insert.call_args.args[0]["profile_proposal"], PROPOSAL)

    @patch("src.db.profile.get_client")
    def test_conditional_profile_update_filters_owner_and_version(self, factory):
        query = MagicMock()
        for name in ["update", "eq"]:
            getattr(query, name).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value.data = [UPDATED]
        self.assertEqual(update_profile_if_version(UUID(USER_ID), {"region": "부산"}, VERSION), UPDATED)
        self.assertEqual(query.eq.call_args_list[0].args, ("user_id", USER_ID))
        self.assertEqual(query.eq.call_args_list[1].args, ("updated_at", VERSION))
        self.assertIn("updated_at", query.update.call_args.args[0])


class ChatRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)
        self.headers = {"Authorization": "Bearer test-token"}
        targets = [
            ("src.app.auth_app.auth_api.get_user", SimpleNamespace(id=USER_ID, email="user@example.com")),
            ("src.app.chat_app.profile_db.get_profile", PROFILE),
            ("src.app.chat_app.chat_db.recent_chats", []),
            ("src.app.chat_app.consult_profile", DRAFT),
            ("src.app.chat_app.chat_db.create_chat", ROW),
            ("src.app.chat_app.chat_db.get_chat", ROW),
            ("src.app.chat_app.profile_db.update_profile_if_version", UPDATED),
            ("src.app.chat_app.profile_db.create_profile", UPDATED),
            ("src.app.chat_app.chat_db.mark_proposal_applied", True),
        ]
        mocks = []
        for target, value in targets:
            p = patch(target, return_value=value)
            mocks.append(p.start())
            self.addCleanup(p.stop)
        self.auth, self.profile, self.recent, self.ai, self.save, self.get, self.update, self.create_profile, self.mark = mocks
        rag = patch("src.app.chat_app.retrieve_chat_sources", return_value=([], "no_match", []))
        rag.start()
        self.addCleanup(rag.stop)

    def confirm(self, body=None):
        return self.client.post(f"/chat/{CHAT_ID}/profile/confirm", headers=self.headers, json=body or {"confirm": True})

    def test_anonymous_and_user_id_injection_blocked(self):
        self.assertEqual(self.client.post("/chat/", json={"message": MESSAGE}).status_code, 401)
        self.assertEqual(self.client.post("/chat/", headers=self.headers, json={"message": MESSAGE, "user_id": OTHER_ID}).status_code, 422)
        self.ai.assert_not_called()

    def test_chat_persists_proposal_without_modifying_profile(self):
        response = self.client.post("/chat/", headers=self.headers, json={"message": MESSAGE})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["profile_proposal"]["status"], "pending")
        self.assertIn("프로필은 아직 변경되지 않았습니다", response.json()["answer"])
        self.profile.assert_called_once_with(UUID(USER_ID))
        self.save.assert_called_once()
        self.update.assert_not_called()
        self.create_profile.assert_not_called()

    def test_ai_error_does_not_save_fake_answer_or_modify_profile(self):
        self.ai.side_effect = LLMError("gemini_unavailable")
        response = self.client.post("/chat/", headers=self.headers, json={"message": MESSAGE})
        self.assertEqual(response.status_code, 502)
        self.save.assert_not_called()
        self.update.assert_not_called()

    def test_unconfigured_ai_is_503(self):
        self.ai.side_effect = LLMError("gemini_not_configured")
        self.assertEqual(self.client.post("/chat/", headers=self.headers, json={"message": MESSAGE}).status_code, 503)

    def test_sensitive_message_redacted_before_model_and_storage(self):
        self.client.post("/chat/", headers=self.headers, json={"message": MESSAGE + " 연락처 010-1234-5678"})
        self.assertNotIn("010-1234-5678", self.ai.call_args.args[0]["current_message"])
        self.assertNotIn("010-1234-5678", self.save.call_args.args[1])

    def test_missing_migration_is_explained(self):
        self.save.side_effect = APIError({"code": "PGRST204", "message": "private database detail"})
        response = self.client.post("/chat/", headers=self.headers, json={"message": MESSAGE})
        self.assertEqual(response.status_code, 503)
        self.assertIn("001_chat_profile_proposal.sql", response.text)
        self.assertNotIn("private database detail", response.text)

    def test_confirm_requires_explicit_true(self):
        for body in [{}, {"confirm": False}, {"confirm": "true"}, {"confirm": True, "changes": {"region": "제주"}}, {"confirm": True, "fields": []}]:
            self.assertEqual(self.client.post(f"/chat/{CHAT_ID}/profile/confirm", headers=self.headers, json=body).status_code, 422)
        self.update.assert_not_called()

    def test_confirm_can_apply_selected_field_only(self):
        response = self.confirm({"confirm": True, "fields": ["region"]})
        self.assertEqual(response.status_code, 200)
        self.update.assert_called_once_with(UUID(USER_ID), {"region": "부산"}, VERSION)
        self.assertEqual(self.mark.call_args.args[2]["applied_fields"], ["region"])
        self.assertEqual(response.json()["applied_fields"], ["region"])

    def test_unproposed_fields_rejected(self):
        self.assertEqual(self.confirm({"confirm": True, "fields": ["birth_year"]}).status_code, 400)
        self.update.assert_not_called()

    def test_other_user_chat_and_missing_proposal(self):
        self.get.return_value = None
        self.assertEqual(self.confirm().status_code, 404)
        self.get.assert_called_with(UUID(USER_ID), UUID(CHAT_ID))
        self.get.return_value = {**ROW, "profile_proposal": None}
        self.assertEqual(self.confirm().status_code, 409)
        self.update.assert_not_called()

    def test_already_applied_and_stale_profile_are_conflicts(self):
        self.get.return_value = {**ROW, "profile_proposal": {**PROPOSAL, "status": "applied"}}
        self.assertEqual(self.confirm().status_code, 409)
        self.get.return_value = ROW
        self.profile.return_value = UPDATED
        self.assertEqual(self.confirm().status_code, 409)
        self.update.assert_not_called()

    def test_simultaneous_update_loses_compare_and_set(self):
        self.update.return_value = None
        self.assertEqual(self.confirm().status_code, 409)
        self.mark.assert_not_called()

    def test_approve_without_profile_creates_one_and_handles_race(self):
        self.profile.return_value = None
        self.get.return_value = {**ROW, "profile_proposal": {**PROPOSAL, "profile_version": None}}
        self.assertEqual(self.confirm().status_code, 200)
        self.create_profile.assert_called_once()
        self.update.assert_not_called()
        self.create_profile.side_effect = APIError({"code": "23505", "message": "duplicate"})
        self.assertEqual(self.confirm().status_code, 409)

    @patch("src.app.chat_app.generate_recommendations")
    def test_recommendation_is_opt_in_and_rule_based(self, generate):
        self.assertEqual(self.confirm().status_code, 200)
        generate.assert_not_called()
        generate.return_value = {"items": [], "candidate_count": 0, "excluded_count": 0, "candidate_limit_reached": False, "explanation_source": "rules", "warnings": [], "message": "공고 없음"}
        response = self.confirm({"confirm": True, "run_recommendations": True, "recommendation_limit": 3})
        self.assertEqual(response.status_code, 200)
        self.assertFalse(generate.call_args.args[0].use_ai)
        self.assertEqual(generate.call_args.args[0].limit, 3)
        self.assertEqual(generate.call_args.args[1].id, UUID(USER_ID))

    @patch("src.app.chat_app.generate_recommendations", side_effect=httpx.ConnectError("private error"))
    def test_recommendation_failure_keeps_profile_success(self, generate):
        response = self.confirm({"confirm": True, "run_recommendations": True})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["profile"]["region"], "부산")
        self.assertTrue(any("추천 생성" in text for text in response.json()["warnings"]))
        self.assertNotIn("private error", response.text)

    def test_audit_failure_does_not_report_profile_save_failure(self):
        self.mark.side_effect = httpx.ConnectError("private")
        response = self.confirm()
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["warnings"])

    @patch("src.app.chat_app.chat_db.list_chats", return_value=([ROW], 1))
    @patch("src.app.chat_app.chat_db.delete_chat", return_value=True)
    def test_history_and_delete_are_user_scoped(self, delete, history):
        response = self.client.get("/chat/me?page=2&page_size=5", headers=self.headers)
        self.assertEqual(response.status_code, 200)
        history.assert_called_once_with(UUID(USER_ID), 2, 5)
        response = self.client.delete(f"/chat/{CHAT_ID}", headers=self.headers)
        self.assertEqual(response.status_code, 204)
        delete.assert_called_once_with(UUID(USER_ID), UUID(CHAT_ID))


if __name__ == "__main__":
    unittest.main()
