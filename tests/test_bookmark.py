"""북마크 인증·사용자 범위·중복·공고 상태를 외부 호출 없이 검증한다."""
import unittest
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
from uuid import UUID
from fastapi.testclient import TestClient
from postgrest.exceptions import APIError
from src.app.main import app
from src.app.auth_app import get_current_user
from src.db import bookmark as db

USER='11111111-1111-4111-8111-111111111111'
PROGRAM='22222222-2222-4222-8222-222222222222'

class BookmarkTests(unittest.TestCase):
    def setUp(self):
        self.client=TestClient(app)
        app.dependency_overrides[get_current_user]=lambda: SimpleNamespace(id=UUID(USER))
        self.addCleanup(app.dependency_overrides.clear)
        self.addCleanup(self.client.close)

    def test_missing_login_rejected_for_all_operations(self):
        app.dependency_overrides.clear()
        for method,path in [('get','/bookmark/me'),('get',f'/bookmark/{PROGRAM}'),('put',f'/bookmark/{PROGRAM}'),('delete',f'/bookmark/{PROGRAM}')]:
            self.assertEqual(getattr(self.client,method)(path).status_code,401)

    @patch('src.app.bookmark_app.db.save_bookmark')
    @patch('src.app.bookmark_app.get_support_program',return_value={'id':PROGRAM})
    def test_save_only_authenticated_user(self,program,save):
        result=self.client.put(f'/bookmark/{PROGRAM}')
        self.assertEqual(result.json(),{'program_id':PROGRAM,'saved':True})
        save.assert_called_once_with(UUID(USER),UUID(PROGRAM))

    @patch('src.app.bookmark_app.db.save_bookmark')
    @patch('src.app.bookmark_app.get_support_program',return_value=None)
    def test_missing_program_not_saved(self,program,save):
        self.assertEqual(self.client.put(f'/bookmark/{PROGRAM}').status_code,404)
        save.assert_not_called()

    @patch('src.app.bookmark_app.db.delete_bookmark')
    def test_delete_is_idempotent_and_scoped(self,delete):
        for _ in range(2):
            self.assertEqual(self.client.delete(f'/bookmark/{PROGRAM}').json()['saved'],False)
        delete.assert_called_with(UUID(USER),UUID(PROGRAM))

    @patch('src.app.bookmark_app.db.list_bookmarks',return_value=([],0))
    def test_list_scope_and_pagination_validation(self,listing):
        self.assertEqual(self.client.get('/bookmark/me?page=2&page_size=10').json()['total'],0)
        listing.assert_called_once_with(UUID(USER),2,10)
        self.assertEqual(self.client.get('/bookmark/me?page=0').status_code,422)
        self.assertEqual(self.client.put('/bookmark/invalid').status_code,422)

    @patch('src.db.bookmark.get_client')
    def test_db_query_and_delete_include_owner(self,client):
        query=MagicMock(); query.select.return_value=query; query.delete.return_value=query; query.eq.return_value=query; query.limit.return_value=query; query.order.return_value=query; query.range.return_value=query
        query.execute.return_value=SimpleNamespace(data=[],count=0); client.return_value.table.return_value=query
        self.assertIsNone(db.get_bookmark(USER,PROGRAM)); db.delete_bookmark(USER,PROGRAM); db.list_bookmarks(USER,2,10)
        self.assertEqual(sum(call.args==('user_id',USER) for call in query.eq.call_args_list),3)
        self.assertEqual(sum(call.args==('program_id',PROGRAM) for call in query.eq.call_args_list),2)
        query.range.assert_called_once_with(10,19)

    @patch('src.db.bookmark.get_bookmark',return_value={'id':'existing'})
    @patch('src.db.bookmark.get_client')
    def test_duplicate_save_keeps_existing(self,client,lookup):
        client.return_value.table.return_value.insert.return_value.execute.side_effect=APIError({'code':'23505','message':'duplicate','details':None,'hint':None})
        db.save_bookmark(USER,PROGRAM)
        lookup.assert_called_once_with(USER,PROGRAM)

    @patch('src.db.bookmark.get_client')
    def test_non_duplicate_error_not_hidden(self,client):
        client.return_value.table.return_value.insert.return_value.execute.side_effect=APIError({'code':'23503','message':'fk','details':None,'hint':None})
        with self.assertRaises(APIError): db.save_bookmark(USER,PROGRAM)
