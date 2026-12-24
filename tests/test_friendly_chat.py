"""친절한 일반 대화와 공고 근거 검증의 경계를 외부 호출 없이 확인한다."""
import unittest
from types import SimpleNamespace
from unittest.mock import patch
from fastapi.testclient import TestClient
from src.app.main import app
from src.app.chat_app import needs_support_evidence
from src.model.chat_model import ChatAIDraft

class FriendlyChatTests(unittest.TestCase):
    def setUp(self):
        self.client=TestClient(app)
        self.addCleanup(self.client.close)
        self.headers={"Authorization":"Bearer test-token"}
        targets={
            "src.app.auth_app.auth_api.get_user":SimpleNamespace(id="11111111-1111-4111-8111-111111111111",email="test@example.test"),
            "src.app.chat_app.profile_db.get_profile":None,
            "src.app.chat_app.chat_db.recent_chats":[],
            "src.app.chat_app.chat_db.create_chat":{"id":"22222222-2222-4222-8222-222222222222"},
            "src.app.chat_app.consult_profile":ChatAIDraft(answer="안녕하세요! 오늘은 어떤 이야기를 나눠 볼까요?",follow_up_questions=[],profile_updates=[]),
            "src.app.chat_app.retrieve_chat_sources":([],"no_match",[]),
        }
        self.mocks={}
        for target,value in targets.items():
            p=patch(target,return_value=value);self.mocks[target.rsplit('.',1)[1]]=p.start();self.addCleanup(p.stop)

    def test_greeting_keeps_gemini_reply_and_skips_search_and_stock_notices(self):
        response=self.client.post('/chat/',headers=self.headers,json={"message":"안녕"})
        self.assertEqual(response.status_code,201)
        body=response.json()
        self.assertEqual(body['answer'],"안녕하세요! 오늘은 어떤 이야기를 나눠 볼까요?")
        self.assertEqual(body['warnings'],[])
        self.assertEqual(body['follow_up_questions'],[])
        self.mocks['retrieve_chat_sources'].assert_not_called()
        self.assertEqual(self.mocks['consult_profile'].call_args.args[0]['dialogue_intent'],'friendly_conversation')
        self.assertIn('안녕하세요',self.mocks['create_chat'].call_args.args[2])

    def test_smalltalk_and_general_question_preserve_model_response(self):
        for message in ['오늘 좀 지쳤어요','파이썬이 뭐야?','고마워요']:
            with self.subTest(message=message):
                response=self.client.post('/chat/',headers=self.headers,json={"message":message})
                self.assertEqual(response.status_code,201)
                self.assertNotIn('공고 근거',response.json()['answer'])
        self.mocks['retrieve_chat_sources'].assert_not_called()

    def test_mixed_greeting_support_question_still_requires_evidence(self):
        response=self.client.post('/chat/',headers=self.headers,json={"message":"안녕, 주거 지원금은 얼마야?"})
        self.mocks['retrieve_chat_sources'].assert_called_once()
        self.assertIn('저장된 공고',response.json()['answer'])
        self.assertEqual(response.json()['rag_status'],'no_match')

    def test_support_followup_uses_recent_topic_but_thanks_does_not(self):
        recent=[{'question':'주거 지원사업을 찾아줘'}]
        self.assertTrue(needs_support_evidence('그건 언제까지야?',recent))
        self.assertFalse(needs_support_evidence('고마워요!',recent))
        self.assertTrue(needs_support_evidence('안녕 복지 신청하고 싶어',recent))

    def test_loan_application_question_reaches_ai_and_search_unchanged(self):
        message="그럼 버팀목 전세자금대출을 받으려면 어떻게 받을 수 있는거야?"
        response=self.client.post('/chat/',headers=self.headers,json={"message":message})
        self.assertEqual(response.status_code,201)
        self.assertEqual(self.mocks['consult_profile'].call_args.args[0]['current_message'],message)
        self.mocks['retrieve_chat_sources'].assert_called_once()
        self.assertIn('신청',response.json()['answer'])
        self.assertIn('서류',response.json()['answer'])
        self.assertEqual(self.mocks['create_chat'].call_args.args[1],message)

    def test_financial_amount_masking_keeps_application_intent(self):
        from src.api.llm_api import redact_financial_text
        for question in ['버팀목 전세 자금 대출을 어떻게 받을 수 있나요?', '소득 기준이 무엇인가요?', '대출 신청 서류가 궁금해요']:
            self.assertEqual(redact_financial_text(question),question)
        for amount in ['1234만원','1.5억원','1억5천만원','삼천만원']:
            with self.subTest(amount=amount):
                text=redact_financial_text(f"제 재산은 {amount}입니다. 전세자금대출 신청 방법은?")
                self.assertNotIn(amount,text)
                self.assertNotIn('1억5천',text)
                self.assertIn('전세자금대출 신청 방법',text)

    def test_financial_detail_does_not_hide_other_facts_and_history_topic(self):
        from src.app.chat_app import build_chat_context
        context=build_chat_context(None,[{'question':'버팀목 전세자금대출 신청 방법','answer':'신청 서류를 확인하세요.'}], '연봉은 1234만원입니다. 부산에 살고 전세자금대출이 궁금해요.')
        self.assertNotIn('1234',str(context))
        self.assertIn('부산',context['current_message'])
        self.assertIn('전세자금대출',context['current_message'])
        self.assertIn('버팀목',context['recent_dialogue'][0]['user'])

if __name__=='__main__':unittest.main()
