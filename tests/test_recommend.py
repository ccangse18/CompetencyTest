"""추천 규칙·AI 응답·사용자 격리·저장 흐름을 실제 외부 호출 없이 검증한다."""

import json
import os
import unittest
from datetime import date
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
from uuid import UUID

from fastapi.testclient import TestClient

from src.api.llm_api import LLMError, explain_recommendations
from src.app.main import app
from src.app.recommend_app import _ai_input, rank_programs
from src.db.recommend import create_recommendations, list_recommendations
from src.db.support import list_recommendation_candidates


TODAY = date(2026, 12, 23)
USER_ID = "11111111-1111-4111-8111-111111111111"
OTHER_USER = "99999999-9999-4999-8999-999999999999"
PROGRAM_ID = "22222222-2222-4222-8222-222222222222"
SECOND_ID = "33333333-3333-4333-8333-333333333333"
REC_ID = "44444444-4444-4444-8444-444444444444"
PROFILE = {"user_id": USER_ID, "birth_year": 2000, "region": "서울특별시 강남구", "occupation": "예비창업자", "business_status": "미등록", "business_type": None, "interests": ["창업", "교육"]}
PROGRAM = {"id": PROGRAM_ID, "source": "bizinfo", "external_id": "PBLN_1", "title": "창업 교육 지원", "category": "창업", "region": "서울", "description": "예비창업자 교육", "eligibility": "예비창업자", "start_date": "2026-12-01", "end_date": "2026-12-31", "source_url": "https://www.bizinfo.go.kr/notice", "updated_at": "2026-12-23T00:00:00Z"}
SAVED = {"id": REC_ID, "user_id": USER_ID, "program_id": PROGRAM_ID, "match_score": 100, "reason": "조건 기반 설명", "created_at": "2026-12-23T00:00:00Z"}


class RankingTests(unittest.TestCase):
    def test_all_explicit_signals_score_100(self):
        rows, excluded = rank_programs(PROFILE, [PROGRAM], TODAY)
        self.assertEqual(excluded, 0)
        self.assertEqual(rows[0]["match_score"], 100)
        self.assertEqual(len(rows[0]["matched_conditions"]), 4)

    def test_closed_and_explicit_different_region_excluded(self):
        rows, excluded = rank_programs(PROFILE, [
            {**PROGRAM, "end_date": "2026-12-22"},
            {**PROGRAM, "region": "부산"},
        ], TODAY)
        self.assertEqual((rows, excluded), ([], 2))

    def test_today_deadline_and_future_start(self):
        rows, _ = rank_programs(PROFILE, [{**PROGRAM, "end_date": "2026-12-23"}], TODAY)
        self.assertEqual(len(rows), 1)
        future, _ = rank_programs(PROFILE, [{**PROGRAM, "start_date": "2026-12-25"}], TODAY)
        self.assertTrue(any("아직 시작 전" in text for text in future[0]["checks"]))

    def test_nationwide_unknown_and_partial_regions_are_retained(self):
        for region in [None, "전국", "서울,경기", "부산,알수없음"]:
            rows, excluded = rank_programs(PROFILE, [{**PROGRAM, "region": region}], TODAY)
            self.assertEqual((len(rows), excluded), (1, 0))
        rows, _ = rank_programs(PROFILE, [{**PROGRAM, "region": "전국"}], TODAY)
        self.assertEqual(rows[0]["match_score"], 85)

    def test_region_aliases_and_combined_region(self):
        for profile_region, program_region in [("경기도 성남시", "경기"), ("전라남도", "전남광주"), ("광주광역시", "전남광주"), ("전북특별자치도", "전북")]:
            rows, excluded = rank_programs({**PROFILE, "region": profile_region}, [{**PROGRAM, "region": program_region}], TODAY)
            self.assertEqual(excluded, 0)
            self.assertEqual(rows[0]["match_score"], 100)

    def test_interests_deduplicated_and_score_is_bounded(self):
        rows, _ = rank_programs({**PROFILE, "interests": ["창업", " 창 업 ", "교육", "지원"]}, [PROGRAM], TODAY)
        self.assertEqual(rows[0]["match_score"], 100)
        self.assertTrue(any("3개" in x for x in rows[0]["matched_conditions"]))

    def test_unregistered_is_not_mistaken_for_registered(self):
        program = {**PROGRAM, "eligibility": "소상공인"}
        unregistered, _ = rank_programs(PROFILE, [program], TODAY)
        registered, _ = rank_programs({**PROFILE, "business_status": "등록", "occupation": "소상공인"}, [program], TODAY)
        self.assertEqual(unregistered[0]["match_score"], 80)
        self.assertEqual(registered[0]["match_score"], 100)

    def test_no_age_or_business_duration_inference(self):
        a, _ = rank_programs(PROFILE, [PROGRAM], TODAY)
        b, _ = rank_programs({**PROFILE, "birth_year": 1950, "business_start_date": "2026-01-01"}, [PROGRAM], TODAY)
        self.assertEqual(a[0]["match_score"], b[0]["match_score"])
        self.assertTrue(any("연령·업력" in text for text in b[0]["checks"]))

    def test_no_signal_yields_zero_and_missing_deadline_is_unknown(self):
        rows, _ = rank_programs({}, [{**PROGRAM, "region": None, "end_date": None}], TODAY)
        self.assertEqual(rows[0]["match_score"], 0)
        self.assertTrue(any("마감일" in text for text in rows[0]["checks"]))

    def test_ties_use_deadline_then_id(self):
        programs = [{**PROGRAM, "id": SECOND_ID, "end_date": None}, PROGRAM]
        rows, _ = rank_programs(PROFILE, programs, TODAY)
        self.assertEqual(rows[0]["program"]["id"], PROGRAM_ID)

    def test_ai_payload_excludes_identity_and_raw_profile(self):
        rows, _ = rank_programs(PROFILE, [PROGRAM], TODAY)
        payload = _ai_input(rows)
        data = json.dumps(payload, ensure_ascii=False)
        for private in [USER_ID, "birth_year", "business_start_date", "user_id", "서울특별시 강남구", "email", "access_token"]:
            self.assertNotIn(private, data)
        self.assertEqual(payload[0]["program_id"], PROGRAM_ID)


class LLMTests(unittest.TestCase):
    def setUp(self):
        env = patch.dict(os.environ, {"GEMINI_API_KEY": "private-key", "GEMINI_MODEL": "test-model"})
        env.start()
        self.addCleanup(env.stop)
        factory = patch("src.api.llm_api.genai.Client")
        self.factory = factory.start()
        self.addCleanup(factory.stop)
        self.client = self.factory.return_value.__enter__.return_value
        self.payload = [{"program_id": PROGRAM_ID, "title": "공고", "matched_conditions": ["관련 키워드"], "checks": ["공식 공고 확인"]}]

    def response(self, items, finish="STOP"):
        self.client.models.generate_content.return_value = SimpleNamespace(candidates=[SimpleNamespace(finish_reason=finish)], text=json.dumps({"items": items}, ensure_ascii=False))

    def test_valid_structured_response(self):
        self.response([{"program_id": PROGRAM_ID, "reason": "관련 정보입니다. 원문을 확인하세요."}])
        self.assertIn(PROGRAM_ID, explain_recommendations(self.payload))
        args = self.client.models.generate_content.call_args.kwargs
        self.assertEqual(args["model"], "test-model")
        self.assertEqual(args["config"].response_mime_type, "application/json")
        self.assertIsNotNone(args["config"].response_json_schema)
        self.assertIsNone(args["config"].response_schema)
        self.assertEqual(self.factory.call_args.kwargs["http_options"].retry_options.attempts, 1)

    def test_unknown_duplicate_missing_ids_and_blank_reasons_rejected(self):
        for items in [
            [{"program_id": SECOND_ID, "reason": "다른 공고"}],
            [{"program_id": PROGRAM_ID, "reason": "a"}, {"program_id": PROGRAM_ID, "reason": "b"}],
            [], [{"program_id": PROGRAM_ID, "reason": " "}],
        ]:
            self.response(items)
            with self.assertRaises(LLMError) as error:
                explain_recommendations(self.payload)
            self.assertEqual(error.exception.code, "gemini_invalid_response")

    def test_truncated_or_invalid_json_rejected(self):
        self.response([{"program_id": PROGRAM_ID, "reason": "잘린 설명"}], finish="MAX_TOKENS")
        with self.assertRaises(LLMError) as error:
            explain_recommendations(self.payload)
        self.assertEqual(error.exception.code, "gemini_incomplete")
        self.response([])
        self.client.models.generate_content.return_value.text = "not-json"
        with self.assertRaises(LLMError):
            explain_recommendations(self.payload)

    def test_missing_configuration_and_sdk_error_do_not_leak_secrets(self):
        with patch.dict(os.environ, {"GEMINI_API_KEY": ""}):
            with self.assertRaises(LLMError) as error:
                explain_recommendations(self.payload)
            self.assertEqual(error.exception.code, "gemini_not_configured")
        self.factory.assert_not_called()
        self.client.models.generate_content.side_effect = Exception("private-key and user prompt")
        with self.assertRaises(LLMError) as error:
            explain_recommendations(self.payload)
        self.assertEqual(str(error.exception), "gemini_unavailable")

    def test_no_call_for_empty_and_oversized_batch(self):
        self.assertEqual(explain_recommendations([]), {})
        with self.assertRaises(ValueError):
            explain_recommendations(self.payload * 11)
        self.factory.assert_not_called()


class RecommendationDBTests(unittest.TestCase):
    @patch("src.db.recommend.get_client")
    def test_insert_uses_verified_id_and_only_allowed_columns(self, factory):
        table = factory.return_value.table.return_value
        table.insert.return_value.execute.return_value.data = [SAVED]
        record = {"user_id": OTHER_USER, "program_id": PROGRAM_ID, "match_score": 70, "reason": "설명", "admin": True}
        self.assertEqual(create_recommendations(UUID(USER_ID), [record]), [SAVED])
        payload = table.insert.call_args.args[0][0]
        self.assertEqual(payload["user_id"], USER_ID)
        self.assertEqual(set(payload), {"user_id", "program_id", "match_score", "reason"})

    @patch("src.db.recommend.get_client")
    def test_invalid_score_and_empty_batch(self, factory):
        self.assertEqual(create_recommendations(UUID(USER_ID), []), [])
        for score in [-1, 101, True]:
            with self.assertRaises(ValueError):
                create_recommendations(UUID(USER_ID), [{"program_id": PROGRAM_ID, "match_score": score, "reason": "설명"}])
        factory.assert_not_called()

    @patch("src.db.recommend.get_client")
    def test_history_is_user_scoped_and_paginated(self, factory):
        query = MagicMock()
        for name in ["select", "eq", "order", "range"]:
            getattr(query, name).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value = SimpleNamespace(data=[SAVED], count=11)
        self.assertEqual(list_recommendations(UUID(USER_ID), 2, 10), ([SAVED], 11))
        query.eq.assert_called_once_with("user_id", USER_ID)
        query.range.assert_called_once_with(10, 19)
        query.select.assert_called_once_with("*,program:support_programs(*)", count="exact")

    @patch("src.db.support.get_client")
    def test_candidate_query_uses_end_date_and_limit(self, factory):
        query = MagicMock()
        for name in ["select", "or_", "order", "limit"]:
            getattr(query, name).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value.data = [PROGRAM]
        self.assertEqual(list_recommendation_candidates(TODAY), [PROGRAM])
        query.or_.assert_called_once_with("end_date.is.null,end_date.gte.2026-12-23")
        query.limit.assert_called_once_with(501)


class RecommendationRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)
        self.headers = {"Authorization": "Bearer test-token"}
        patches = [
            patch("src.app.auth_app.auth_api.get_user", return_value=SimpleNamespace(id=USER_ID, email="user@example.com")),
            patch("src.app.recommend_app.get_profile", return_value=PROFILE),
            patch("src.app.recommend_app.list_recommendation_candidates", return_value=[PROGRAM]),
            patch("src.app.recommend_app.create_recommendations", return_value=[SAVED]),
            patch("src.app.recommend_app.explain_recommendations", return_value={PROGRAM_ID: "일치 근거를 바탕으로 원문 확인을 권합니다."}),
            patch("src.app.recommend_app.today_kst", return_value=TODAY),
        ]
        self.auth, self.profile, self.candidates, self.save, self.ai, self.today = [p.start() for p in patches]
        for p in patches:
            self.addCleanup(p.stop)

    def test_auth_required_before_profile_lookup(self):
        self.assertEqual(self.client.post("/recommend/", json={}).status_code, 401)
        self.assertEqual(self.client.get("/recommend/me").status_code, 401)
        self.profile.assert_not_called()

    def test_generate_uses_profile_and_saves_rule_score(self):
        response = self.client.post("/recommend/", headers=self.headers, json={})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["explanation_source"], "gemini")
        self.profile.assert_called_once_with(UUID(USER_ID))
        user_id, records = self.save.call_args.args
        self.assertEqual(user_id, UUID(USER_ID))
        self.assertEqual(records[0]["match_score"], 100)
        self.assertIn("[Gemini 참고 설명]", records[0]["reason"])
        self.assertIn("선정 확률이나 자격 판정이 아닙니다", records[0]["reason"])

    def test_ai_off_and_ai_failure_keep_rule_recommendation(self):
        result = self.client.post("/recommend/", headers=self.headers, json={"use_ai": False})
        self.assertEqual(result.status_code, 201)
        self.assertEqual(result.json()["explanation_source"], "rules")
        self.ai.assert_not_called()
        self.ai.side_effect = LLMError("gemini_unavailable")
        response = self.client.post("/recommend/", headers=self.headers, json={"use_ai": True})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["explanation_source"], "rules")
        self.assertTrue(any("gemini_unavailable" in text for text in response.json()["warnings"]))
        self.assertEqual(self.save.call_args.args[1][0]["match_score"], 100)

    def test_missing_profile_stops_external_calls(self):
        self.profile.return_value = None
        response = self.client.post("/recommend/", headers=self.headers, json={})
        self.assertEqual(response.status_code, 404)
        self.candidates.assert_not_called()
        self.ai.assert_not_called()
        self.save.assert_not_called()

    def test_no_candidates_or_no_signals_does_not_call_ai_or_save(self):
        for programs in [[], [{**PROGRAM, "region": "부산"}]]:
            self.candidates.return_value = programs
            response = self.client.post("/recommend/", headers=self.headers, json={})
            self.assertEqual(response.status_code, 201)
            self.assertEqual(response.json()["items"], [])
        self.profile.return_value = {}
        self.candidates.return_value = [{**PROGRAM, "region": None}]
        self.assertEqual(self.client.post("/recommend/", headers=self.headers, json={}).json()["items"], [])
        self.ai.assert_not_called()
        self.save.assert_not_called()

    def test_minimum_score_and_limit(self):
        self.candidates.return_value = [PROGRAM, {**PROGRAM, "id": SECOND_ID, "region": "전국"}]
        response = self.client.post("/recommend/", headers=self.headers, json={"limit": 1, "min_score": 90, "use_ai": False})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(self.save.call_args.args[1]), 1)
        self.assertEqual(self.save.call_args.args[1][0]["program_id"], PROGRAM_ID)

    def test_candidate_bound_is_visible(self):
        self.candidates.return_value = [{**PROGRAM, "region": "부산"}] * 501
        response = self.client.post("/recommend/", headers=self.headers, json={})
        self.assertTrue(response.json()["candidate_limit_reached"])
        self.assertEqual(response.json()["candidate_count"], 500)
        self.assertEqual(response.json()["excluded_count"], 500)
        self.save.assert_not_called()

    def test_user_id_score_injection_and_invalid_inputs_rejected(self):
        for body in [{"user_id": OTHER_USER}, {"match_score": 100}, {"limit": 11}, {"min_score": 0}, {"use_ai": "false"}]:
            self.assertEqual(self.client.post("/recommend/", headers=self.headers, json=body).status_code, 422)
        self.save.assert_not_called()

    @patch("src.app.recommend_app.list_recommendations", return_value=([{**SAVED, "program": PROGRAM}], 1))
    def test_history_uses_authenticated_user(self, history):
        response = self.client.get("/recommend/me?page=2&page_size=10", headers=self.headers)
        self.assertEqual(response.status_code, 200)
        history.assert_called_once_with(UUID(USER_ID), 2, 10)
        self.assertEqual(response.json()["total"], 1)


if __name__ == "__main__":
    unittest.main()
