"""HTML/정적 파일 제공과 기존 인증 API 계약을 검증한다."""

import unittest
from types import SimpleNamespace
from unittest.mock import patch

from fastapi.testclient import TestClient

from src.app.main import app


class PageTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.addCleanup(self.client.close)

    def test_three_pages_share_layout_and_accessible_landmarks(self):
        for path, heading in [("/", "필요한 지원을"), ("/login", "로그인"), ("/signup", "회원가입"), ("/chat", "AI 상담"), ("/recommendations", "맞춤 추천"), ("/bookmarks", "관심 공고"), ("/programs", "지원사업 찾기"), ("/profile", "내 프로필"), ("/admin", "공고 관리"), ("/programs/22222222-2222-4222-8222-222222222222", "공고 상세")]:
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                self.assertIn("text/html", response.headers["content-type"])
                self.assertIn(heading, response.text)
                self.assertEqual(response.text.count("<!doctype html>"), 1)
                self.assertIn('lang="ko"', response.text)
                self.assertIn('id="main"', response.text)
                self.assertIn('/static/js/app.js', response.text)
                self.assertIn('/static/css/style.css', response.text)
                self.assertEqual(response.headers["cache-control"], "no-store")

    def test_forms_have_correct_password_and_email_hints(self):
        signup = self.client.get("/signup").text
        login = self.client.get("/login").text
        self.assertIn('minlength="8"', signup)
        self.assertIn('autocomplete="new-password"', signup)
        self.assertIn('name="password_confirm"', signup)
        self.assertIn('autocomplete="current-password"', login)
        self.assertIn('autocomplete="username"', login)
        self.assertIn('인증 메일', signup)

    def test_static_assets_are_served_and_private_paths_not_exposed(self):
        for path in ["/static/js/app.js", "/static/js/navigation.js", "/static/js/chat.js", "/static/js/recommend.js", "/static/js/bookmark.js", "/static/js/programs.js", "/static/js/admin.js", "/static/js/intake.js", "/static/js/chat_modal.js", "/static/js/profile.js", "/static/css/style.css", "/static/css/theme.css", "/static/brand-mark.svg", "/static/brand/wordmark.svg", "/static/brand/wordmark-reverse.svg", "/static/landing/landing.css", "/static/landing/landing.js"]:
            self.assertEqual(self.client.get(path).status_code, 200)
        for path in ["/.env", "/static/../.env", "/templates/login.html", "/reference.md", "/private-page"]:
            self.assertEqual(self.client.get(path).status_code, 404)

    def test_query_text_is_not_inserted_into_template(self):
        response = self.client.get("/login", params={"title": "<script>alert(1)</script>"})
        self.assertNotIn("alert(1)", response.text)
        self.assertNotIn("SUPABASE_SERVICE_ROLE_KEY", response.text)
        self.assertNotIn("GEMINI_API_KEY", response.text)

    def test_program_uuid_validation_and_api_routes(self):
        self.assertEqual(self.client.get("/programs/not-a-uuid").status_code, 422)
        self.assertEqual(self.client.post("/recommend/", json={"limit":5,"use_ai":False}).status_code, 401)
        with patch("src.app.support_app.get_support_program", return_value=None):
            self.assertEqual(self.client.get("/support/22222222-2222-4222-8222-222222222222").status_code, 404)

    def test_admin_page_has_no_keys_or_automatic_work(self):
        response = self.client.get("/admin")
        self.assertNotIn('id="admin-key"', response.text)
        self.assertNotIn('id="admin-sync-form"', response.text)
        self.assertEqual(self.client.get("/admin/workspace").status_code, 401)
        self.assertIn('id="admin-gate"', response.text)
        self.assertIn('id="admin-workspace" hidden', response.text)
        for path in ["/admin/support-programs/sync", "/admin/welfare-programs/sync", "/admin/support-documents/index"]:
            self.assertEqual(self.client.post(path, json={}).status_code, 401)

    def test_single_global_chat_dialog_on_every_page(self):
        for path in ["/", "/profile", "/recommendations", "/programs", "/bookmarks", "/admin", "/login", "/signup", "/chat"]:
            with self.subTest(path=path):
                html = self.client.get(path).text
                self.assertEqual(html.count('id="ai-chat-dialog"'), 1)
                self.assertEqual(html.count('id="chat-form"'), 1)
                self.assertIn('aria-labelledby="ai-chat-title"', html)
                self.assertIn('data-open-chat', html)
                self.assertGreater(html.index('id="chat-form"'), html.index('<dialog'))
                self.assertLess(html.index('id="chat-form"'), html.index('</dialog>'))
                self.assertIn('id="ai-chat-close"', html)

    def test_chat_page_keeps_workspace_outside_input_dialog(self):
        html = self.client.get("/chat").text
        dialog = html[html.index('<dialog'):html.index('</dialog>')]
        self.assertIn('id="chat-form"', dialog)
        for element in ['intake-panel', 'profile-proposals', 'profile-summary']:
            self.assertNotIn('id="' + element + '"', dialog)
            self.assertIn('id="' + element + '"', html[:html.index('<dialog')])
        self.assertIn('AI와 상담하기', html)
        self.assertIn('href="/chat" data-nav="chat"', html)

    def test_history_viewer_is_separate_from_chat_dialog(self):
        html = self.client.get("/chat").text
        self.assertEqual(html.count('id="history-dialog"'), 1)
        self.assertIn('id="history-open"', html)
        viewer = html[html.index('<dialog id="history-dialog"'):]
        for name in ['history-view-list', 'history-view-detail', 'history-view-prev', 'history-view-next']:
            self.assertIn('id="' + name + '"', viewer)
        self.assertNotIn('id="chat-form"', viewer)
        self.assertIn('id="chat-modal-conversation"', html)
        self.assertNotIn('id="chat-conversation"', html)
        self.assertNotIn('id="chat-history-list"', html)
        self.assertIn('id="profile-proposals"', html)

    @patch("src.app.auth_app.auth_api.sign_up")
    def test_signup_api_and_page_routes_do_not_collide(self, signup):
        signup.return_value = SimpleNamespace(user=SimpleNamespace(id="11111111-1111-4111-8111-111111111111", email="test@example.com"), session=None)
        response = self.client.post("/auth/signup", json={"email": "test@example.com", "password": "test-password"})
        self.assertEqual(response.status_code, 201)
        self.assertIsNone(response.json()["session"])
        self.assertEqual(self.client.get("/signup").status_code, 200)


if __name__ == "__main__":
    unittest.main()
