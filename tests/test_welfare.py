"""공식 Swagger 필드 구조로 만든 합성 XML fixture를 사용한다. 실제 키/DB 호출 없음."""
import os
import unittest
from datetime import date
from types import SimpleNamespace
from unittest.mock import MagicMock, patch
import httpx
from fastapi.testclient import TestClient
from src.api.gov_api import GovAPIError
from src.api.welfare_api import _xml, normalize_welfare, fetch_welfare_programs
from src.app.main import app
from src.app.admin_app import require_admin
from src.app.auth_app import get_current_user
from src.app.recommend_app import rank_programs
from src.db.support import search_support_programs, list_recommendation_candidates, upsert_support_programs
from src.model.support_model import SupportProgramRecord

ITEM={'servId':'WLF_TEST_1','servNm':'다문화 가족 교육 지원 (합성 테스트)','servDgst':'가족 교육 안내','servDtlLink':'https://www.bokjiro.go.kr/test','jurMnofNm':'테스트 부처','intrsThemaArray':'100,030','trgterIndvdlArray':'010'}
DETAIL={'servId':'WLF_TEST_1','servNm':ITEM['servNm'],'tgtrDtlCn':'<p>세부 대상은 원문 확인</p>','slctCritCn':'기준 확인 필요','alwServCn':'교육 지원','sprtCycNm':'월','application_methods':'행정복지센터 문의'}

def fixture(items=None,code='00',total=1):
    items=[ITEM] if items is None else items
    return ('<response><wantedList><resultCode>'+code+'</resultCode><totalCount>'+str(total)+'</totalCount>'+''.join('<servList>'+''.join(f'<{key}><![CDATA[{value}]]></{key}>' for key,value in item.items())+'</servList>' for item in items)+'</wantedList></response>').encode()

def detail_fixture(detail=None):
    data=DETAIL if detail is None else detail
    return ('<wantedDtl><resultCode>0</resultCode>'+''.join(f'<{key}><![CDATA[{value}]]></{key}>' for key,value in data.items())+'</wantedDtl>').encode()

def response(data,status=200):
    return httpx.Response(status,content=data,request=httpx.Request('GET','https://example.test/'))

class WelfareParsingTests(unittest.TestCase):
    def test_mapping_without_new_profile_fields_or_invented_dates(self):
        row=normalize_welfare(ITEM,DETAIL)
        self.assertEqual((row.source,row.external_id,row.region),('welfare_central','WLF_TEST_1','전국'))
        self.assertIsNone(row.start_date); self.assertIsNone(row.end_date)
        self.assertIn('지원대상:',row.eligibility);self.assertIn('선정기준:',row.eligibility)
        self.assertIn('교육, 생활지원',row.category);self.assertIn('다문화·탈북민',row.description)
        self.assertIn('신청방법:',row.description)

    def test_missing_id_or_detail_mismatch_rejected(self):
        for item,detail in [({},DETAIL),(ITEM,{**DETAIL,'servId':'different'})]:
            with self.assertRaises(ValueError):normalize_welfare(item,detail)

    def test_unsafe_official_link_rejected(self):
        row=normalize_welfare({**ITEM,'servDtlLink':'javascript:alert(1)'},DETAIL)
        self.assertIsNone(row.source_url)

    def test_dtd_oversize_utf16_and_malformed_xml_rejected(self):
        for data in [b'<!DOCTYPE x><x/>',b'<x>',b'\x00<x/>',b'x'*(4*1024*1024+1)]:
            with self.assertRaises(GovAPIError):_xml(data,'wantedList')

    def test_success_root_and_namespaces(self):
        self.assertEqual(_xml(fixture(),'wantedList').tag,'wantedList')
        self.assertEqual(_xml(fixture().replace(b'<response>',b'<response xmlns="urn:test">'),'wantedList').findtext('totalCount'),'1')
        self.assertEqual(_xml(detail_fixture(),'wantedDtl').findtext('servId'),ITEM['servId'])

    def test_gateway_errors_hide_messages_and_keys(self):
        for code in ['20','22','30','31','99']:
            with self.assertRaises(GovAPIError) as error:_xml(fixture(code=code),'wantedList')
            self.assertNotIn('serviceKey',str(error.exception))
        with self.assertRaises(GovAPIError):_xml(b'<OpenAPI_ServiceResponse><cmmMsgHeader><returnReasonCode>30</returnReasonCode><errMsg>secret</errMsg></cmmMsgHeader></OpenAPI_ServiceResponse>','wantedList')

    @patch.dict(os.environ,{'WELFARE_API_KEY':'fake%2Bkey%3D'})
    @patch('src.api.welfare_api.httpx.Client')
    def test_list_detail_requests_and_decoded_key(self,factory):
        client=factory.return_value.__enter__.return_value
        client.get.side_effect=[response(fixture(total=50)),response(detail_fixture())]
        records,received,total,skipped,duplicates,failed=fetch_welfare_programs(5,2,'다문화')
        self.assertEqual((len(records),received,total,skipped,duplicates,failed),(1,1,50,0,0,0))
        args=client.get.call_args_list[0]
        self.assertTrue(args.args[0].endswith('/NationalWelfarelistV001'))
        self.assertEqual(args.kwargs['params']['serviceKey'],'fake+key=')
        self.assertEqual(args.kwargs['params']['pageNo'],2)
        self.assertEqual(args.kwargs['params']['searchWrd'],'다문화')
        self.assertTrue(client.get.call_args_list[1].args[0].endswith('/NationalWelfaredetailedV001'))

    @patch.dict(os.environ,{'WELFARE_API_KEY':'fake'})
    @patch('src.api.welfare_api.httpx.Client')
    def test_duplicate_and_empty_lists(self,factory):
        client=factory.return_value.__enter__.return_value
        client.get.side_effect=[response(fixture([ITEM,ITEM],total=2)),response(detail_fixture())]
        result=fetch_welfare_programs();self.assertEqual(result[4],1);self.assertEqual(client.get.call_count,2)
        client.get.side_effect=[response(fixture([],total=0))]
        self.assertEqual(fetch_welfare_programs()[0],[])

    @patch.dict(os.environ,{'WELFARE_API_KEY':'fake'})
    @patch('src.api.welfare_api.httpx.Client')
    def test_failed_detail_excluded_no_summary_downgrade(self,factory):
        client=factory.return_value.__enter__.return_value
        other={**ITEM,'servId':'WLF_TEST_2'}
        client.get.side_effect=[response(fixture([ITEM,other],total=2)),response(detail_fixture()),httpx.ReadTimeout('secret')]
        result=fetch_welfare_programs()
        self.assertEqual([row.external_id for row in result[0]],['WLF_TEST_1']);self.assertEqual(result[-1],1)

    @patch.dict(os.environ,{'WELFARE_API_KEY':'fake'})
    @patch('src.api.welfare_api.httpx.Client')
    def test_quota_aborts_job_and_all_detail_failure_is_error(self,factory):
        client=factory.return_value.__enter__.return_value
        for detail in [response(b'<wantedDtl><resultCode>22</resultCode></wantedDtl>'),response(b'<wantedDtl><resultCode>99</resultCode></wantedDtl>')]:
            client.get.side_effect=[response(fixture()),detail]
            with self.assertRaises(GovAPIError):fetch_welfare_programs()

    @patch.dict(os.environ,{'WELFARE_API_KEY':'fake'})
    @patch('src.api.welfare_api.httpx.Client')
    def test_invalid_list_and_http_error_are_not_empty_success(self,factory):
        client=factory.return_value.__enter__.return_value
        for resp in [response(fixture([],total=5)),response(b'not xml'),response(b'bad',403),response(b'bad',429),response(b'bad',500)]:
            client.get.side_effect=None;client.get.return_value=resp
            with self.assertRaises(GovAPIError):fetch_welfare_programs()

    @patch.dict(os.environ,{'WELFARE_API_KEY':''})
    def test_missing_key_and_invalid_limits(self):
        with self.assertRaises(ValueError):fetch_welfare_programs()
        for limit,page in [(True,1),(21,1),(10,0),(10,1001)]:
            with self.assertRaises(ValueError):fetch_welfare_programs(limit,page)

class WelfareRoutesTests(unittest.TestCase):
    def setUp(self):
        self.client=TestClient(app);self.addCleanup(self.client.close);self.addCleanup(app.dependency_overrides.clear)

    @patch('src.app.admin_app.fetch_welfare_programs')
    def test_sync_requires_login_and_registered_operator(self,fetch):
        self.assertEqual(self.client.post('/admin/welfare-programs/sync',json={}).status_code,401)
        app.dependency_overrides[get_current_user]=lambda:SimpleNamespace(id='11111111-1111-4111-8111-111111111111')
        with patch.dict(os.environ,{'ADMIN_USER_IDS':''}):
            self.assertEqual(self.client.post('/admin/welfare-programs/sync',json={}).status_code,403)
        fetch.assert_not_called()

    @patch('src.app.admin_app.upsert_support_programs',return_value=1)
    @patch('src.app.admin_app.fetch_welfare_programs')
    def test_sync_counts_page_partial_and_validation(self,fetch,save):
        app.dependency_overrides[require_admin]=lambda:None
        fetch.return_value=([normalize_welfare(ITEM,DETAIL)],2,30,0,0,1)
        result=self.client.post('/admin/welfare-programs/sync',json={'page':2,'limit':5,'keyword':'다문화'})
        self.assertEqual(result.status_code,200);self.assertTrue(result.json()['has_more']);self.assertEqual(result.json()['detail_failed_count'],1)
        fetch.assert_called_once_with(5,2,'다문화')
        self.assertEqual(save.call_args.args[0][0].source,'welfare_central')
        for body in [{'limit':21},{'limit':True},{'page':0},{'url':'https://evil.test'}]:
            self.assertEqual(self.client.post('/admin/welfare-programs/sync',json=body).status_code,422)

    @patch('src.app.admin_app.upsert_support_programs')
    @patch('src.app.admin_app.fetch_welfare_programs',side_effect=GovAPIError('welfare_unauthorized','활용신청 확인'))
    def test_failed_fetch_does_not_write(self,fetch,save):
        app.dependency_overrides[require_admin]=lambda:None
        result=self.client.post('/admin/welfare-programs/sync',json={})
        self.assertEqual(result.status_code,502);save.assert_not_called()

    @patch('src.app.support_app.search_support_programs',return_value=([],0))
    def test_public_source_filter_and_invalid_source(self,search):
        self.assertEqual(self.client.get('/support/?source=welfare_central&keyword=다문화').status_code,200)
        self.assertEqual(search.call_args.kwargs['source'],'welfare_central')
        self.assertEqual(self.client.get('/support/?source=unknown').status_code,422)

    @patch('src.db.support.get_client')
    def test_db_source_filter_and_cross_source_identity(self,factory):
        query=MagicMock();query.select.return_value=query;query.eq.return_value=query;query.order.return_value=query;query.range.return_value=query;query.or_.return_value=query;query.limit.return_value=query
        query.execute.return_value=SimpleNamespace(data=[],count=0);factory.return_value.table.return_value=query
        search_support_programs(source='welfare_central');list_recommendation_candidates(date(2026,12,23),source='welfare_central')
        self.assertEqual(query.eq.call_count,2)
        query.eq.assert_called_with('source','welfare_central')
        upsert_support_programs([SupportProgramRecord(source='bizinfo',external_id='same',title='기업'),SupportProgramRecord(source='welfare_central',external_id='same',title='복지')])
        payload=query.upsert.call_args.args[0]
        self.assertEqual([row['source'] for row in payload],['bizinfo','welfare_central'])
        self.assertEqual(query.upsert.call_args.kwargs['on_conflict'],'source,external_id')

    def test_welfare_interest_match_is_not_business_or_eligibility_assessment(self):
        program=normalize_welfare(ITEM,DETAIL).model_dump(mode='json');program['id']='22222222-2222-4222-8222-222222222222'
        ranked,_=rank_programs({'region':'서울','interests':['다문화 지원','교육'],'business_status':'미등록'},[program],date(2026,12,23))
        self.assertEqual(ranked[0]['match_score'],55)
        self.assertFalse(any('사업자등록 상태' in text for text in ranked[0]['matched_conditions']))
        self.assertIn('소득',ranked[0]['checks'][0])

    @patch('src.app.recommend_app.create_recommendations',return_value=[])
    @patch('src.app.recommend_app.list_recommendation_candidates',return_value=[])
    @patch('src.app.recommend_app.get_profile',return_value={'interests':['주거']})
    def test_recommendation_selects_source_before_limit(self,profile,candidates,save):
        app.dependency_overrides[get_current_user]=lambda:SimpleNamespace(id='11111111-1111-4111-8111-111111111111')
        result=self.client.post('/recommend/',json={'source':'welfare_central','use_ai':False})
        self.assertEqual(result.status_code,201);self.assertEqual(candidates.call_args.kwargs['source'],'welfare_central')
        self.assertEqual(self.client.post('/recommend/',json={'source':'unknown'}).status_code,422)
