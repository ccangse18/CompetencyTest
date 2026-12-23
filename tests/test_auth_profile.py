"""모의 Supabase로 인증·프로필 동작을 검증한다. 실제 회원/프로필은 만들지 않는다."""

import os
import unittest
from datetime import date
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
from uuid import UUID

from fastapi.testclient import TestClient
from postgrest.exceptions import APIError
from supabase_auth.errors import AuthApiError

from src.api.config import get_auth_settings
from src.app.main import app
from src.db import profile as profile_db
from src.db.support import list_support_programs


USER_ID = "11111111-1111-4111-8111-111111111111"
OTHER_ID = "22222222-2222-4222-8222-222222222222"
USER = SimpleNamespace(id=USER_ID, email="learner@example.com")
AUTH_HEADER = {"Authorization": "Bearer test-access-token"}
PROFILE = {"user_id": USER_ID, "region": "서울", "created_at": "2026-01-01T00:00:00Z", "updated_at": "2026-01-01T00:00:00Z"}


class AuthRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)

    def test_missing_token_is_401(self):
        self.assertEqual(self.client.get("/auth/me").status_code, 401)
        self.assertEqual(self.client.get("/profile/me").status_code, 401)

    @patch("src.app.auth_app.auth_api.get_user", return_value=USER)
    def test_me_verifies_token_on_server(self, verify):
        response = self.client.get("/auth/me", headers=AUTH_HEADER)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["id"], USER_ID)
        verify.assert_called_once_with("test-access-token")

    @patch("src.app.auth_app.auth_api.get_user", side_effect=AuthApiError("private-token", 403, "bad_jwt"))
    def test_bad_token_is_401_without_secret(self, verify):
        response = self.client.get("/profile/me", headers=AUTH_HEADER)
        self.assertEqual(response.status_code, 401)
        self.assertNotIn("private-token", response.text)

    @patch("src.app.auth_app.auth_api.sign_up")
    def test_signup_can_require_email_confirmation(self, signup):
        signup.return_value = SimpleNamespace(user=USER, session=None)
        response = self.client.post("/auth/signup", json={"email": " learner@example.com ", "password": "good-password"})
        self.assertEqual(response.status_code, 201)
        self.assertIsNone(response.json()["session"])
        self.assertEqual(response.headers["cache-control"], "no-store")
        signup.assert_called_once_with("learner@example.com", "good-password")

    @patch("src.app.auth_app.auth_api.sign_in")
    def test_login_returns_only_declared_session_fields(self, signin):
        session = SimpleNamespace(access_token="access", refresh_token="refresh", token_type="bearer", expires_in=3600, extra_secret="do-not-return")
        signin.return_value = SimpleNamespace(user=USER, session=session)
        response = self.client.post("/auth/login", json={"email": USER.email, "password": "good-password"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["session"]["access_token"], "access")
        self.assertNotIn("do-not-return", response.text)
        self.assertNotIn("good-password", response.text)

    @patch("src.app.auth_app.auth_api.sign_in", side_effect=AuthApiError("private-password", 400, "invalid_credentials"))
    def test_bad_credentials_are_401(self, signin):
        response = self.client.post("/auth/login", json={"email": USER.email, "password": "private-password"})
        self.assertEqual(response.status_code, 401)
        self.assertNotIn("private-password", response.text)

    @patch("src.app.auth_app.auth_api.sign_up", side_effect=AuthApiError("private", 429, None))
    def test_auth_rate_limit_is_429(self, signup):
        self.assertEqual(self.client.post("/auth/signup", json={"email": USER.email, "password": "good-password"}).status_code, 429)

    def test_signup_errors_explain_known_causes_without_raw_message(self):
        cases = [
            ("email_address_invalid", 400, "email_address_invalid"),
            ("email_address_not_authorized", 400, "email_address_not_authorized"),
            ("weak_password", 400, "weak_password"),
            ("signup_disabled", 400, "signup_disabled"),
            ("email_provider_disabled", 400, "email_provider_disabled"),
            ("captcha_failed", 400, "captcha_failed"),
            ("validation_failed", 400, "validation_failed"),
            ("over_email_send_rate_limit", 429, "over_email_send_rate_limit"),
            ("over_request_rate_limit", 429, "over_request_rate_limit"),
            ("unexpected_failure", 500, "auth_service_unavailable"),
            (None, 400, "auth_request_failed"),
            ("user_already_exists", 400, "auth_request_failed"),
            ("unknown-private-value", 400, "auth_request_failed"),
        ]
        for code, upstream_status, expected in cases:
            with self.subTest(code=code), patch("src.app.auth_app.auth_api.sign_up", side_effect=AuthApiError("raw-email-token-password", upstream_status, code)):
                response = self.client.post("/auth/signup", json={"email": USER.email, "password": "good-password"})
                status = 502 if upstream_status == 500 else upstream_status
                self.assertEqual(response.status_code, status)
                self.assertEqual(response.json()["detail"]["code"], expected)
                self.assertNotIn("raw-email-token-password", response.text)
                self.assertNotIn("unknown-private-value", response.text)
                self.assertNotIn("good-password", response.text)

    def test_signup_errors_are_documented_in_swagger(self):
        responses = app.openapi()["paths"]["/auth/signup"]["post"]["responses"]
        for status in ["400", "401", "429", "502", "503"]:
            self.assertIn(status, responses)

    def test_validation_does_not_echo_password(self):
        response = self.client.post("/auth/signup", json={"email": USER.email, "password": "p4sS!"})
        self.assertEqual(response.status_code, 422)
        self.assertNotIn("p4sS!", response.text)
        self.assertNotIn('"input"', response.text)

    @patch("src.app.auth_app.auth_api.sign_in", side_effect=ValueError("private-config"))
    def test_configuration_error_is_safe(self, signin):
        response = self.client.post("/auth/login", json={"email": USER.email, "password": "good-password"})
        self.assertEqual(response.status_code, 503)
        self.assertNotIn("private-config", response.text)


class ProfileRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)
        self.auth = patch("src.app.auth_app.auth_api.get_user", return_value=USER)
        self.auth.start()
        self.addCleanup(self.auth.stop)

    @patch("src.app.profile_app.profile_db.create_profile", return_value=PROFILE)
    def test_create_uses_authenticated_user(self, create):
        response = self.client.post("/profile/me", headers=AUTH_HEADER, json={"region": " 서울 ", "birth_year": 2000})
        self.assertEqual(response.status_code, 201)
        args = create.call_args.args
        self.assertEqual(args[0], UUID(USER_ID))
        self.assertEqual(args[1]["region"], "서울")

    @patch("src.app.profile_app.profile_db.create_profile")
    def test_cannot_supply_other_user_id(self, create):
        response = self.client.post("/profile/me", headers=AUTH_HEADER, json={"user_id": OTHER_ID, "region": "서울"})
        self.assertEqual(response.status_code, 422)
        create.assert_not_called()

    @patch("src.app.profile_app.profile_db.create_profile", side_effect=APIError({"code": "23505", "message": "private"}))
    def test_duplicate_is_conflict(self, create):
        self.assertEqual(self.client.post("/profile/me", headers=AUTH_HEADER, json={}).status_code, 409)

    @patch("src.app.profile_app.profile_db.get_profile", return_value=PROFILE)
    def test_get_uses_verified_user(self, get):
        response = self.client.get("/profile/me", headers=AUTH_HEADER)
        self.assertEqual(response.status_code, 200)
        get.assert_called_once_with(UUID(USER_ID))

    @patch("src.app.profile_app.profile_db.get_profile", return_value=PROFILE)
    @patch("src.app.profile_app.profile_db.update_profile", return_value=PROFILE)
    def test_patch_preserves_omitted_fields_and_clears_explicit_null(self, update, get):
        response = self.client.patch("/profile/me", headers=AUTH_HEADER, json={"region": None})
        self.assertEqual(response.status_code, 200)
        update.assert_called_once_with(UUID(USER_ID), {"region": None})

    def test_invalid_patch_and_dates_are_rejected(self):
        for body in [{}, {"birth_year": True}, {"birth_year": date.today().year + 1}, {"business_start_date": "2999-01-01"}, {"interests": [" "]}]:
            with self.subTest(body=body):
                self.assertEqual(self.client.patch("/profile/me", headers=AUTH_HEADER, json=body).status_code, 422)

    @patch("src.app.profile_app.profile_db.get_profile", return_value=None)
    @patch("src.app.profile_app.profile_db.update_profile", return_value=None)
    @patch("src.app.profile_app.profile_db.delete_profile", return_value=False)
    def test_missing_profile_is_404(self, delete, update, get):
        self.assertEqual(self.client.get("/profile/me", headers=AUTH_HEADER).status_code, 404)
        self.assertEqual(self.client.patch("/profile/me", headers=AUTH_HEADER, json={"region": None}).status_code, 404)
        self.assertEqual(self.client.delete("/profile/me", headers=AUTH_HEADER).status_code, 404)

    @patch("src.app.profile_app.profile_db.delete_profile", return_value=True)
    def test_delete_has_no_body(self, delete):
        response = self.client.delete("/profile/me", headers=AUTH_HEADER)
        self.assertEqual(response.status_code, 204)
        self.assertEqual(response.content, b"")
        delete.assert_called_once_with(UUID(USER_ID))

    @patch("src.app.profile_app.profile_db.get_profile", side_effect=APIError({"code": "42501", "message": "private-db"}))
    def test_db_error_does_not_leak_details(self, get):
        response = self.client.get("/profile/me", headers=AUTH_HEADER)
        self.assertEqual(response.status_code, 502)
        self.assertNotIn("private-db", response.text)


class DatabaseScopeTests(unittest.TestCase):
    @patch("src.db.profile.get_client")
    def test_every_read_update_delete_filters_user_id(self, factory):
        table = factory.return_value.table.return_value
        query = MagicMock()
        query.eq.return_value = query
        query.limit.return_value = query
        query.execute.return_value.data = [PROFILE]
        table.select.return_value = query
        table.update.return_value = query
        table.delete.return_value = query
        for action in [lambda: profile_db.get_profile(UUID(USER_ID)), lambda: profile_db.update_profile(UUID(USER_ID), {"region": None}), lambda: profile_db.delete_profile(UUID(USER_ID))]:
            query.eq.reset_mock()
            action()
            query.eq.assert_called_once_with("user_id", USER_ID)
        update = table.update.call_args.args[0]
        self.assertIn("updated_at", update)
        self.assertIsNone(update["region"])
        self.assertNotIn("created_at", update)

    @patch("src.db.profile.get_client")
    def test_cannot_overwrite_user_id_in_db_function(self, factory):
        with self.assertRaises(ValueError):
            profile_db.create_profile(UUID(USER_ID), {"user_id": OTHER_ID})
        factory.assert_not_called()

    @patch("src.db.support.get_client")
    def test_support_limit_is_validated_before_db_access(self, factory):
        for limit in [0, 101, True, "1"]:
            with self.assertRaises(ValueError):
                list_support_programs(limit)
        factory.assert_not_called()


class AuthClientTests(unittest.TestCase):
    def test_auth_key_is_separate_from_server_key(self):
        values = {"SUPABASE_URL": "https://example.supabase.co", "SUPABASE_SERVICE_ROLE_KEY": "server-only", "SUPABASE_PUBLISHABLE_KEY": "public-key"}
        with patch.dict(os.environ, values, clear=True):
            self.assertEqual(get_auth_settings()[1], "public-key")
        for bad in ["server-only", "sb_secret_private"]:
            with patch.dict(os.environ, {**values, "SUPABASE_PUBLISHABLE_KEY": bad}, clear=True):
                with self.assertRaises(ValueError):
                    get_auth_settings()

    @patch("src.api.auth_api.create_client")
    @patch("src.api.auth_api.get_auth_settings", return_value=("https://example.supabase.co", "public-key"))
    def test_auth_wrappers_pass_expected_data(self, settings, create):
        from src.api import auth_api
        auth_api.sign_up(USER.email, "test-password")
        auth_api.sign_in(USER.email, "test-password")
        create.return_value.auth.get_user.return_value = SimpleNamespace(user=USER)
        self.assertIs(auth_api.get_user("jwt-token"), USER)
        create.return_value.auth.sign_up.assert_called_once_with({"email": USER.email, "password": "test-password"})
        create.return_value.auth.sign_in_with_password.assert_called_once_with({"email": USER.email, "password": "test-password"})
        create.return_value.auth.get_user.assert_called_once_with("jwt-token")
        self.assertEqual(create.call_count, 3)


if __name__ == "__main__":
    unittest.main()
