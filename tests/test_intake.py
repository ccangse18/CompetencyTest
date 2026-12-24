"""문답/직접편집/금융정보 최소화/추천 설명을 외부 연결 없이 검증한다."""
import json
import unittest
from datetime import date
from types import SimpleNamespace
from unittest.mock import patch
from uuid import UUID
from fastapi.testclient import TestClient
from pydantic import ValidationError
from src.app.main import app
from src.app.auth_app import get_current_user
from src.app.chat_app import build_chat_context, build_profile_proposal, safe_follow_up
from src.api.llm_api import redact_financial_text
from src.model.chat_model import ChatAIDraft
from src.model.profile_model import ProfileCreateModel, validate_merged_profile
from src.model.intake_model import pending_questions
from src.app.recommend_app import rank_programs, _ai_input

USER='11111111-1111-4111-8111-111111111111'
CID='22222222-2222-4222-8222-222222222222'
VERSION='2026-12-23T00:00:00Z'
PROFILE={'user_id':USER,'region':'서울','household_size':3,'children_count':1,'household_income_band':'100_200','asset_band':'under_5000','interests':['주거'],'created_at':VERSION,'updated_at':VERSION}

class IntakeTests(unittest.TestCase):
    def setUp(self):
        self.client=TestClient(app);self.addCleanup(self.client.close);self.addCleanup(app.dependency_overrides.clear)
        app.dependency_overrides[get_current_user]=lambda:SimpleNamespace(id=UUID(USER))

    def test_new_profile_first_question_and_saved_zero_skip(self):
        self.assertEqual(pending_questions(None)[0]['field'],'interests')
        specs=pending_questions({'interests':['주거'],'region':'서울','children_count':0},skipped=['birth_year'])
        self.assertFalse(any(s['field'] in {'interests','region','children_count','birth_year','business_status'} for s in specs))
        self.assertTrue(any(s['field']=='business_status' for s in pending_questions({'interests':['창업']})))

    @patch('src.app.intake_app.profile_db.get_profile',return_value=None)
    def test_start_read_only_and_auth(self,get):
        result=self.client.get('/intake/me');self.assertEqual(result.status_code,200);self.assertIsNone(result.json()['profile'])
        get.assert_called_once_with(UUID(USER));app.dependency_overrides.clear()
        self.assertEqual(self.client.get('/intake/me').status_code,401)
        self.assertEqual(self.client.post('/intake/review',json={}).status_code,401)

    @patch('src.app.intake_app.chat_db.create_chat',return_value={'id':CID})
    @patch('src.app.intake_app.profile_db.get_profile',return_value=None)
    @patch('src.db.profile.create_profile')
    @patch('src.api.llm_api.consult_profile')
    def test_review_creates_proposal_without_profile_write_or_ai(self,ai,create,get,chat):
        result=self.client.post('/intake/review',json={'profile_version':None,'answers':{'region':'부산','household_size':2,'household_income_band':'under_100'},'confirm_review':True})
        self.assertEqual(result.status_code,201);self.assertEqual(result.json()['profile_proposal']['status'],'pending')
        self.assertEqual(len(result.json()['profile_proposal']['changes']),3)
        self.assertEqual(chat.call_args.args[0],UUID(USER));create.assert_not_called();ai.assert_not_called()

    @patch('src.app.intake_app.chat_db.create_chat')
    @patch('src.app.intake_app.profile_db.get_profile',return_value=PROFILE)
    def test_review_stale_unconfirmed_unknown_exact_amount_no_write(self,get,create):
        for body,status in [({'profile_version':None,'answers':{'region':'부산'},'confirm_review':True},409),({'profile_version':VERSION,'answers':{'region':'부산'},'confirm_review':False},422),({'profile_version':VERSION,'answers':{'household_income_band':'1500000'},'confirm_review':True},422),({'profile_version':VERSION,'answers':{'region':'임의지역'},'confirm_review':True},422),({'profile_version':VERSION,'answers':{'user_id':USER},'confirm_review':True},422),({'profile_version':VERSION,'answers':{'children_count':3},'confirm_review':True},422)]:
            self.assertEqual(self.client.post('/intake/review',json=body).status_code,status)
        create.assert_not_called()

    def test_strict_household_and_bands(self):
        for values in [{'household_size':True},{'household_size':0},{'household_size':2,'children_count':2},{'asset_band':'100000000'},{'household_income_band':'저소득'}]:
            with self.assertRaises(ValidationError):ProfileCreateModel.model_validate(values)
        with self.assertRaises(ValidationError):validate_merged_profile(PROFILE,{'household_size':1})
        self.assertEqual(ProfileCreateModel(children_count=0).children_count,0)

    @patch('src.app.profile_app.profile_db.get_profile',return_value=PROFILE)
    @patch('src.app.profile_app.profile_db.update_profile_if_version',return_value={**PROFILE,'asset_band':None})
    def test_versioned_edit_clears_only_selected_fields(self,update,get):
        result=self.client.put('/profile/me',json={'profile_version':VERSION,'changes':{'asset_band':None},'confirm':True})
        self.assertEqual(result.status_code,200);update.assert_called_once_with(UUID(USER),{'asset_band':None},VERSION)
        self.assertEqual(self.client.put('/profile/me',json={'profile_version':None,'changes':{'asset_band':None},'confirm':True}).status_code,409)
        self.assertEqual(self.client.put('/profile/me',json={'profile_version':VERSION,'changes':{'asset_band':None},'confirm':False}).status_code,422)

    def test_financial_values_and_intake_history_not_sent_to_ai(self):
        context=build_chat_context(PROFILE,[{'question':'질문형 상담 답변 검토\n월소득: 100만원','answer':'개인 범위 under_100'},{'question':'연봉은 1234만원입니다. 주거 지원을 찾아줘','answer':'재산 55555만원입니다.'}], '재산은 99999만원입니다.\n교육이 궁금해요.')
        text=json.dumps(context,ensure_ascii=False)
        for value in ['100_200','under_5000','1234','55555','99999','under_100']:self.assertNotIn(value,text)
        self.assertIn('교육',text)
        self.assertIn('소득·재산',redact_financial_text('소득은 월 100만원입니다.'))

    def test_decimal_financial_statement_is_fully_masked(self):
        text = redact_financial_text("재산은 1.5억원입니다. 소득은 100만원입니다.")
        for value in ["1.5", "100", "5억원"]:
            self.assertNotIn(value, text)

    @patch('src.app.chat_app.chat_db.delete_chat', return_value=True)
    def test_delete_chat_only_uses_verified_owner(self, delete):
        self.assertEqual(self.client.delete(f'/chat/{CID}').status_code, 204)
        delete.assert_called_once_with(UUID(USER), UUID(CID))

    @patch('src.app.profile_app.profile_db.delete_profile', return_value=True)
    def test_delete_profile_only_uses_verified_owner(self, delete):
        self.assertEqual(self.client.delete('/profile/me').status_code, 204)
        delete.assert_called_once_with(UUID(USER))

    def test_profile_consultation_uses_saved_context_not_fixed_question(self):
        context = build_chat_context({**PROFILE, 'housing_type':'월세'}, [], '주거 지원 신청은 어떻게 하나요?')
        self.assertEqual(context['conversation_mode'], 'profile_consultation')
        self.assertNotIn('next_profile_question', context)
        self.assertEqual(context['profile']['household_size'], 3)
        self.assertEqual(context['profile']['children_count'], 1)
        self.assertEqual(context['profile']['housing_type'], '월세')
        self.assertNotIn('household_income_band', context['profile'])
        self.assertNotIn('asset_band', context['profile'])
        self.assertNotIn('receiving_supports', context['profile'])

    def test_followup_only_requests_relevant_missing_fact(self):
        self.assertEqual(safe_follow_up(PROFILE, '교육 지원이 궁금해요'), [])
        self.assertIn('주거 형태', safe_follow_up(PROFILE, '월세 지원이 궁금해요')[0])
        self.assertEqual(safe_follow_up({**PROFILE, 'housing_type':'월세'}, '월세 지원이 궁금해요'), [])
        self.assertEqual(safe_follow_up({**PROFILE, 'children_count':0}, '자녀 지원이 궁금해요'), [])
        self.assertIn('자녀 수', safe_follow_up({**PROFILE, 'children_count':None}, '자녀 교육이 궁금해요')[0])

    def test_conversation_facts_propose_only_changed_fields(self):
        draft=ChatAIDraft(answer='변경안을 확인하세요.',follow_up_questions=[],profile_updates=[{'field':'housing_type','value':'월세','evidence':'현재 월세로 살아요'},{'field':'household_size','value':3,'evidence':'세 명이 함께 살아요'}])
        original=dict(PROFILE)
        proposal,ignored=build_profile_proposal(PROFILE,draft,'현재 월세로 살아요. 세 명이 함께 살아요.')
        self.assertEqual(ignored,0)
        self.assertEqual([item.field for item in proposal.changes],['housing_type'])
        self.assertEqual(PROFILE,original)

    def test_free_chat_cannot_infer_financial_bands(self):
        draft=ChatAIDraft(answer='검토',follow_up_questions=[],profile_updates=[{'field':'asset_band','value':'under_5000','evidence':'재산 3000만원'}])
        proposal,ignored=build_profile_proposal(PROFILE,draft,'재산 3000만원')
        self.assertIsNone(proposal);self.assertEqual(ignored,1)

    def test_financial_ranges_do_not_change_eligibility_or_score(self):
        program={'id':CID,'source':'welfare_central','title':'아동 주거 돌봄','description':'교육 지원','region':'전국','eligibility':'공식 선정기준 확인'}
        first,_=rank_programs(PROFILE,[program],date(2026,12,23));second,_=rank_programs({**PROFILE,'household_income_band':'over_500','asset_band':'over_30000'},[program],date(2026,12,23))
        self.assertEqual(first[0]['match_score'],second[0]['match_score'])
        self.assertTrue(any('소득인정액' in check for check in first[0]['checks']))
        self.assertNotIn('100_200',json.dumps(_ai_input(first)))

    @patch('src.app.chat_app.profile_db.get_profile',return_value=None)
    @patch('src.app.chat_app.chat_db.get_chat')
    @patch('src.app.chat_app.profile_db.create_profile')
    @patch('src.app.chat_app.chat_db.mark_proposal_applied',return_value=True)
    def test_financial_proposal_only_saved_on_explicit_confirm(self,mark,create,get_chat,get):
        get_chat.return_value={'profile_proposal':{'status':'pending','profile_version':None,'changes':[{'field':'household_income_band','previous_value':None,'proposed_value':'under_100','evidence':'사용자 선택'}]}}
        create.return_value={**PROFILE,'household_income_band':'under_100'}
        self.assertEqual(self.client.post(f'/chat/{CID}/profile/confirm',json={'confirm':False}).status_code,422);create.assert_not_called()
        result=self.client.post(f'/chat/{CID}/profile/confirm',json={'confirm':True,'fields':['household_income_band']})
        self.assertEqual(result.status_code,200);create.assert_called_once_with(UUID(USER),{'household_income_band':'under_100'})
