"""실제 비밀키나 네트워크 없이 설정과 클라이언트 생성 동작을 확인한다."""

import os
import unittest
from unittest.mock import patch

from src.api.config import get_supabase_settings
from src.api.db_api import get_client


class SupabaseSettingsTests(unittest.TestCase):
    def test_missing_or_blank_settings(self):
        for values in ({}, {"SUPABASE_URL": " "}, {"SUPABASE_URL": "https://example.supabase.co"}):
            with self.subTest(values=values), patch.dict(os.environ, values, clear=True):
                with self.assertRaises(ValueError):
                    get_supabase_settings()

    def test_normalizes_settings(self):
        values = {"SUPABASE_URL": " https://example.supabase.co/ ", "SUPABASE_SERVICE_ROLE_KEY": " test-key "}
        with patch.dict(os.environ, values, clear=True):
            self.assertEqual(get_supabase_settings(), ("https://example.supabase.co", "test-key"))

    def test_invalid_urls_do_not_disclose_values(self):
        for url in ["not-a-url", "http://example.com", "https://user:secret@example.com", "https://example.com?key=secret", "https://example.com:bad", "https://example.com/path", "https://bad host"]:
            with self.subTest(url=url), patch.dict(os.environ, {"SUPABASE_URL": url, "SUPABASE_SERVICE_ROLE_KEY": "private-value"}, clear=True):
                with self.assertRaises(ValueError) as error:
                    get_supabase_settings()
                self.assertNotIn(url, str(error.exception))
                self.assertNotIn("private-value", str(error.exception))

    def test_local_http_is_allowed(self):
        with patch.dict(os.environ, {"SUPABASE_URL": "http://127.0.0.1:54321", "SUPABASE_SERVICE_ROLE_KEY": "test-key"}, clear=True):
            self.assertEqual(get_supabase_settings()[0], "http://127.0.0.1:54321")


class SupabaseClientTests(unittest.TestCase):
    @patch("src.api.db_api.create_client")
    @patch("src.api.db_api.get_supabase_settings", return_value=("https://example.supabase.co", "test-key"))
    def test_client_creation_uses_server_options(self, settings, create):
        self.assertIs(get_client(), create.return_value)
        args, kwargs = create.call_args
        self.assertEqual(args, ("https://example.supabase.co", "test-key"))
        self.assertFalse(kwargs["options"].persist_session)
        self.assertFalse(kwargs["options"].auto_refresh_token)

    @patch("src.api.db_api.create_client")
    @patch("src.api.db_api.get_supabase_settings", side_effect=ValueError("SUPABASE_URL 설정 필요"))
    def test_invalid_settings_stop_sdk_call(self, settings, create):
        with self.assertRaisesRegex(ValueError, "SUPABASE_URL"):
            get_client()
        create.assert_not_called()

    @patch("src.api.db_api.create_client", side_effect=Exception("private-value"))
    @patch("src.api.db_api.get_supabase_settings", return_value=("https://example.supabase.co", "test-key"))
    def test_sdk_error_is_sanitized(self, settings, create):
        with self.assertRaises(RuntimeError) as error:
            get_client()
        self.assertNotIn("private-value", str(error.exception))
        self.assertTrue(error.exception.__suppress_context__)


if __name__ == "__main__":
    unittest.main()
