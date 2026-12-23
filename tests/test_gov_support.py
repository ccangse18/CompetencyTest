"""외부 요청과 DB를 모의 처리하여 공고 수집/조회 흐름을 검증한다."""

import os
import unittest
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
from uuid import UUID

import httpx
from fastapi.testclient import TestClient

from src.api.gov_api import GovAPIError, fetch_support_programs, normalize_program, normalize_programs
from src.app.main import app
from src.db.support import get_support_program, search_support_programs, upsert_support_programs


USER_ID = "11111111-1111-4111-8111-111111111111"
PROGRAM_ID = "22222222-2222-4222-8222-222222222222"
RAW = {
    "pblancId": "PBLN_TEST_1", "pblancNm": "<b>창업 &amp; 교육</b>",
    "jrsdInsttNm": "지원기관", "pldirSportRealmLclasCodeNm": "창업",
    "bsnsSumryCn": "<p>첫 문단</p><p>둘째 문단</p><script>secret script</script>",
    "reqstBeginEndDe": "20261201 ~ 20261231", "trgetNm": "예비창업자",
    "hashTags": "2026,서울,창업,경기,서울", "pblancUrl": "/notice?id=1",
    "rceptEngnHmpgUrl": "https://apply.example.com",
}
ROW = {"id": PROGRAM_ID, "source": "bizinfo", "external_id": "PBLN_TEST_1", "title": "창업 지원", "updated_at": "2026-12-23T00:00:00Z"}


class NormalizeTests(unittest.TestCase):
    def test_fields_html_dates_and_relative_url(self):
        result = normalize_program(RAW)
        self.assertEqual(result.title, "창업 & 교육")
        self.assertEqual(str(result.start_date), "2026-12-01")
        self.assertEqual(str(result.end_date), "2026-12-31")
        self.assertEqual(result.region, "서울,경기")
        self.assertEqual(result.description, "첫 문단 둘째 문단\n신청기간(원문): 20261201 ~ 20261231")
        self.assertEqual(result.source_url, "https://www.bizinfo.go.kr/notice?id=1")
        self.assertEqual(result.eligibility, "예비창업자")

    def test_legacy_names_are_supported(self):
        result = normalize_program({"seq": "old", "title": "공고", "author": "기관", "lcategory": "교육", "reqstDt": "2026-12-01 ~ 2026-12-31", "link": "/old"})
        self.assertEqual(result.external_id, "old")
        self.assertEqual(result.organization, "기관")
        self.assertIsNone(result.region)
        self.assertEqual(str(result.end_date), "2026-12-31")

    def test_unknown_invalid_and_reversed_dates_remain_null(self):
        for period in ["예산 소진 시까지", "상시 접수", "20260230 ~ 20260301", "20261231 ~ 20261201", "20261231"]:
            with self.subTest(period=period):
                result = normalize_program({**RAW, "reqstBeginEndDe": period})
                self.assertIsNone(result.start_date)
                self.assertIsNone(result.end_date)
                self.assertIn(period, result.description)

    def test_unsafe_links_are_not_stored(self):
        for link in ["javascript:alert(1)", "data:text/html,unsafe", "https://user:password@example.com"]:
            result = normalize_program({**RAW, "pblancUrl": link, "rceptEngnHmpgUrl": link})
            self.assertIsNone(result.source_url)
            self.assertIsNone(result.apply_url)

    def test_duplicate_rows_and_missing_fields(self):
        records, skipped, duplicates = normalize_programs([RAW, {**RAW, "pblancNm": "갱신 공고"}, {"title": "ID 없음"}])
        self.assertEqual((len(records), skipped, duplicates), (1, 1, 1))
        self.assertEqual(records[0].title, "갱신 공고")

    def test_empty_is_valid_but_all_malformed_is_not(self):
        self.assertEqual(normalize_programs([]), ([], 0, 0))
        with self.assertRaises(GovAPIError):
            normalize_programs([{"title": "ID 없음"}])


class FetchTests(unittest.TestCase):
    def setUp(self):
        env = patch.dict(os.environ, {"BIZINFO_API_KEY": "private-key"})
        env.start()
        self.addCleanup(env.stop)
        client = patch("src.api.gov_api.httpx.Client")
        self.factory = client.start()
        self.addCleanup(client.stop)
        self.http = self.factory.return_value.__enter__.return_value

    def response(self, payload, status=200):
        self.http.get.return_value = httpx.Response(status, json=payload, request=httpx.Request("GET", "https://www.bizinfo.go.kr/api?crtfcKey=private-key"))

    def test_official_nested_array_flat_array_and_single_item(self):
        for payload in [{"jsonArray": {"item": [RAW]}}, {"jsonArray": [RAW]}, {"jsonArray": {"item": RAW}}]:
            with self.subTest(payload=payload):
                self.response(payload)
                self.assertEqual(fetch_support_programs(5, " 서울,창업 "), [RAW])
        self.assertEqual(self.http.get.call_args.kwargs["params"], {"crtfcKey": "private-key", "dataType": "json", "searchCnt": 5, "hashtags": "서울,창업"})

    def test_limit_and_empty(self):
        self.response({"jsonArray": [RAW, RAW]})
        self.assertEqual(len(fetch_support_programs(1)), 1)
        self.response({"jsonArray": {"item": []}})
        self.assertEqual(fetch_support_programs(), [])

    def test_unexpected_json_is_failure_not_empty(self):
        for payload in [{}, {"error": "private-key"}, {"jsonArray": None}, {"jsonArray": {"title": "feed only"}}, {"jsonArray": [1]}]:
            self.response(payload)
            with self.subTest(payload=payload), self.assertRaises(GovAPIError) as error:
                fetch_support_programs()
            self.assertNotIn("private-key", str(error.exception))

    def test_http_errors_are_sanitized(self):
        for status, code in [(401, "bizinfo_unauthorized"), (403, "bizinfo_unauthorized"), (429, "bizinfo_rate_limited"), (500, "bizinfo_unavailable"), (302, "bizinfo_unavailable")]:
            self.response({}, status)
            with self.subTest(status=status), self.assertRaises(GovAPIError) as error:
                fetch_support_programs()
            self.assertEqual(error.exception.code, code)
            self.assertNotIn("private-key", str(error.exception))

    def test_timeout_and_invalid_json(self):
        self.http.get.side_effect = httpx.ReadTimeout("URL contains private-key")
        with self.assertRaises(GovAPIError) as error:
            fetch_support_programs()
        self.assertEqual(error.exception.code, "bizinfo_timeout")
        self.assertNotIn("private-key", str(error.exception))
        self.http.get.side_effect = None
        self.http.get.return_value = httpx.Response(200, text="not JSON private-key", request=httpx.Request("GET", "https://example.com"))
        with self.assertRaises(GovAPIError) as error:
            fetch_support_programs()
        self.assertEqual(error.exception.code, "bizinfo_invalid_response")

    def test_missing_key_and_bad_limit_do_not_call_network(self):
        with patch.dict(os.environ, {"BIZINFO_API_KEY": ""}):
            with self.assertRaises(ValueError):
                fetch_support_programs()
        for limit in [0, 101, True, "20"]:
            with self.assertRaises(ValueError):
                fetch_support_programs(limit)
        self.http.get.assert_not_called()


class SupportDatabaseTests(unittest.TestCase):
    @patch("src.db.support.get_client")
    def test_upsert_conflict_key_and_uuid_excluded(self, factory):
        table = factory.return_value.table.return_value
        table.upsert.return_value.execute.return_value.data = [ROW]
        self.assertEqual(upsert_support_programs([normalize_program(RAW)]), 1)
        args = table.upsert.call_args
        self.assertEqual(args.kwargs["on_conflict"], "source,external_id")
        self.assertNotIn("id", args.args[0][0])
        self.assertEqual(args.args[0][0]["start_date"], "2026-12-01")
        self.assertIn("updated_at", args.args[0][0])

    @patch("src.db.support.get_client")
    def test_no_db_write_for_empty_or_oversized_batch(self, factory):
        self.assertEqual(upsert_support_programs([]), 0)
        with self.assertRaises(ValueError):
            upsert_support_programs([normalize_program(RAW)] * 101)
        factory.assert_not_called()

    @patch("src.db.support.get_client")
    def test_filters_order_and_pagination(self, factory):
        query = MagicMock()
        for method in ["select", "ilike", "eq", "like", "order", "range"]:
            getattr(query, method).return_value = query
        factory.return_value.table.return_value = query
        query.execute.return_value = SimpleNamespace(data=[ROW], count=30)
        self.assertEqual(search_support_programs(2, 10, " 50%_ ", " 창업 ", " 서울 "), ([ROW], 30))
        query.select.assert_called_once_with("*", count="exact")
        query.ilike.assert_called_once_with("title", "%50\\%\\_%")
        query.eq.assert_called_once_with("category", "창업")
        query.like.assert_called_once_with("region", "%서울%")
        query.range.assert_called_once_with(10, 19)

    @patch("src.db.support.get_client")
    def test_detail_uses_uuid_filter(self, factory):
        query = factory.return_value.table.return_value.select.return_value
        query.eq.return_value.limit.return_value.execute.return_value.data = []
        self.assertIsNone(get_support_program(UUID(PROGRAM_ID)))
        query.eq.assert_called_once_with("id", PROGRAM_ID)


class SupportRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)
        env = patch.dict(os.environ, {"ADMIN_USER_IDS": USER_ID})
        env.start()
        self.addCleanup(env.stop)
        auth = patch("src.app.auth_app.auth_api.get_user", return_value=SimpleNamespace(id=USER_ID, email="user@example.com"))
        auth.start()
        self.addCleanup(auth.stop)
        self.headers = {"Authorization": "Bearer test-token"}

    @patch("src.app.admin_app.fetch_support_programs")
    def test_admin_requires_login_and_registered_uuid(self, fetch):
        path = "/admin/support-programs/sync"
        self.assertEqual(self.client.post(path, json={}, headers={"X-Admin-Key": "admin-secret"}).status_code, 401)
        with patch.dict(os.environ, {"ADMIN_USER_IDS": ""}):
            self.assertEqual(self.client.post(path, json={}, headers=self.headers).status_code, 403)
            self.assertEqual(self.client.post(path, json={}, headers={**self.headers, "X-Admin-Key": "old-key"}).status_code, 403)
        fetch.assert_not_called()

    @patch("src.app.admin_app.fetch_support_programs")
    def test_invalid_admin_uuid_config_is_503(self, fetch):
        with patch.dict(os.environ, {"ADMIN_USER_IDS": "invalid-uuid"}):
            response = self.client.post("/admin/support-programs/sync", headers=self.headers, json={})
        self.assertEqual(response.status_code, 503)
        fetch.assert_not_called()

    @patch("src.app.admin_app.upsert_support_programs", return_value=1)
    @patch("src.app.admin_app.fetch_support_programs", return_value=[RAW, RAW, {"title": "ID 없음"}])
    def test_sync_deduplicates_before_write(self, fetch, save):
        response = self.client.post("/admin/support-programs/sync", headers=self.headers, json={"limit": 5, "hashtags": "서울"})
        self.assertEqual(response.status_code, 200)
        result = response.json()
        self.assertEqual([result[k] for k in ["received_count", "saved_count", "skipped_count", "duplicate_count"]], [3, 1, 1, 1])
        fetch.assert_called_once_with(5, "서울")
        self.assertEqual(len(save.call_args.args[0]), 1)

    @patch("src.app.admin_app.upsert_support_programs")
    @patch("src.app.admin_app.fetch_support_programs", side_effect=GovAPIError("bizinfo_invalid_response", "안전한 오류 안내"))
    def test_failed_fetch_never_writes_to_db(self, fetch, save):
        response = self.client.post("/admin/support-programs/sync", headers=self.headers, json={})
        self.assertEqual(response.status_code, 502)
        self.assertEqual(response.json()["detail"]["code"], "bizinfo_invalid_response")
        save.assert_not_called()

    @patch("src.app.admin_app.fetch_support_programs")
    def test_invalid_requests_do_not_fetch(self, fetch):
        for body in [{"limit": 0}, {"limit": 101}, {"limit": True}, {"url": "https://other.example"}]:
            self.assertEqual(self.client.post("/admin/support-programs/sync", headers=self.headers, json=body).status_code, 422)
        fetch.assert_not_called()

    @patch("src.app.support_app.search_support_programs", return_value=([ROW], 1))
    def test_list_public_with_filters(self, search):
        response = self.client.get("/support/", params={"keyword": "창업", "page": 2, "page_size": 5, "region": "서울"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["total"], 1)
        search.assert_called_once_with(2, 5, "창업", None, "서울")

    @patch("src.app.support_app.get_support_program", return_value=ROW)
    def test_detail_and_absent_or_bad_uuid(self, get):
        self.assertEqual(self.client.get(f"/support/{PROGRAM_ID}").status_code, 200)
        get.return_value = None
        self.assertEqual(self.client.get(f"/support/{PROGRAM_ID}").status_code, 404)
        get.reset_mock()
        self.assertEqual(self.client.get("/support/not-a-uuid").status_code, 422)
        get.assert_not_called()

    def test_bad_pagination_is_rejected(self):
        self.assertEqual(self.client.get("/support/?page=0").status_code, 422)
        self.assertEqual(self.client.get("/support/?page_size=101").status_code, 422)


if __name__ == "__main__":
    unittest.main()
