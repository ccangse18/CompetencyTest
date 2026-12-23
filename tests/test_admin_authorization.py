"""운영자 권한은 서버 허용 UUID로만 판정하며 과거 키·브라우저 주장은 무시한다."""
import os
import unittest
from types import SimpleNamespace
from unittest.mock import patch
from uuid import UUID
from fastapi.testclient import TestClient
from src.api.config import get_admin_user_ids, is_admin_user
from src.app.main import app

ADMIN='11111111-1111-4111-8111-111111111111'
MEMBER='99999999-9999-4999-8999-999999999999'
AUTH={'Authorization':'Bearer fake-verified-token'}
PATHS=['/admin/support-programs/sync','/admin/welfare-programs/sync','/admin/support-documents/index']

class OperatorTests(unittest.TestCase):
    def setUp(self):
        self.client=TestClient(app); self.addCleanup(self.client.close)
        env=patch.dict(os.environ,{'ADMIN_USER_IDS':ADMIN,'ADMIN_API_KEY':'old-key'}); env.start();self.addCleanup(env.stop)
        self.user=SimpleNamespace(id=ADMIN,email='operator@example.test',user_metadata={'is_admin':True})
        verify=patch('src.app.auth_app.auth_api.get_user',side_effect=lambda token:self.user);verify.start();self.addCleanup(verify.stop)

    def test_uuid_allow_list_empty_multiple_and_invalid(self):
        with patch.dict(os.environ,{'ADMIN_USER_IDS':f' {ADMIN}, {MEMBER},{ADMIN} '}):
            self.assertEqual(get_admin_user_ids(),frozenset([UUID(ADMIN),UUID(MEMBER)]))
        with patch.dict(os.environ,{'ADMIN_USER_IDS':''}):self.assertFalse(is_admin_user(ADMIN))
        for invalid in [f'{ADMIN},bad-uuid',f'{ADMIN},','*']:
            with patch.dict(os.environ,{'ADMIN_USER_IDS':invalid}):
                with self.assertRaises(ValueError):get_admin_user_ids()
                self.assertFalse(is_admin_user(ADMIN))

    def test_me_role_is_computed_from_verified_id(self):
        result=self.client.get('/auth/me',headers=AUTH)
        self.assertTrue(result.json()['is_admin'])
        self.user=SimpleNamespace(id=MEMBER,email='operator@example.test',user_metadata={'is_admin':True})
        result=self.client.get('/auth/me',headers={**AUTH,'X-Admin-Key':'old-key','X-User-ID':ADMIN,'X-Role':'admin'})
        self.assertFalse(result.json()['is_admin'])
        self.assertEqual(result.json()['id'],MEMBER)

    @patch('src.app.admin_app.document_db.get_index_programs')
    @patch('src.app.admin_app.fetch_support_programs')
    @patch('src.app.admin_app.fetch_welfare_programs')
    def test_non_operator_cannot_access_any_action_or_workspace(self,welfare,bizinfo,index):
        self.user=SimpleNamespace(id=MEMBER,email='operator@example.test',user_metadata={'is_admin':True})
        for path in PATHS:
            self.assertEqual(self.client.post(path,json={},headers={**AUTH,'X-Admin-Key':'old-key','X-Role':'admin','X-User-ID':ADMIN}).status_code,403)
        workspace=self.client.get('/admin/workspace',headers=AUTH)
        self.assertEqual(workspace.status_code,403);self.assertNotIn('admin-sync-form',workspace.text)
        welfare.assert_not_called();bizinfo.assert_not_called();index.assert_not_called()

    def test_workspace_requires_verified_login_and_operator(self):
        self.assertEqual(self.client.get('/admin/workspace',headers={'X-Admin-Key':'old-key'}).status_code,401)
        response=self.client.get('/admin/workspace',headers=AUTH)
        self.assertEqual(response.status_code,200)
        self.assertIn('admin-sync-form',response.json()['html'])
        self.assertNotIn('id="admin-key"',response.json()['html'])
        self.assertEqual(response.headers['cache-control'],'no-store')

    def test_removed_operator_is_denied_on_next_request(self):
        self.assertEqual(self.client.get('/admin/workspace',headers=AUTH).status_code,200)
        with patch.dict(os.environ,{'ADMIN_USER_IDS':MEMBER}):
            self.assertFalse(self.client.get('/auth/me',headers=AUTH).json()['is_admin'])
            for path in PATHS:self.assertEqual(self.client.post(path,json={},headers=AUTH).status_code,403)
            self.assertEqual(self.client.get('/admin/workspace',headers=AUTH).status_code,403)

    def test_empty_list_and_bad_settings_fail_closed(self):
        for setting,status in [('',403),('wrong',503)]:
            with patch.dict(os.environ,{'ADMIN_USER_IDS':setting}):
                self.assertFalse(self.client.get('/auth/me',headers=AUTH).json()['is_admin'])
                self.assertEqual(self.client.get('/admin/workspace',headers=AUTH).status_code,status)
                for path in PATHS:self.assertEqual(self.client.post(path,json={},headers=AUTH).status_code,status)

    def test_signup_or_login_cannot_request_operator_role(self):
        for path in ['/auth/signup','/auth/login']:
            result=self.client.post(path,json={'email':'operator@example.test','password':'fake-password','is_admin':True})
            self.assertEqual(result.status_code,422)

    def test_openapi_no_longer_asks_for_admin_key(self):
        schemes=self.client.get('/openapi.json').json()['components']['securitySchemes']
        self.assertNotIn('AdminKey',schemes)
        self.assertIn('HTTPBearer',schemes)
