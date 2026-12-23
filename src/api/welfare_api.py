"""복지로 중앙부처복지서비스의 공식 목록·상세 XML을 읽는다.
출처: https://www.data.go.kr/data/15090532/openapi.do
"""
import re
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree as ET
import httpx
from src.api.config import get_required_env
from src.api.gov_api import GovAPIError, _text
from src.model.support_model import SupportProgramRecord

BASE_URL = "https://apis.data.go.kr/B554287/NationalWelfareInformationsV001"
TOPICS = {"010":"신체건강","020":"정신건강","030":"생활지원","040":"주거","050":"일자리","060":"문화·여가","070":"안전·위기","080":"임신·출산","090":"보육","100":"교육","110":"입양·위탁","120":"보호·돌봄","130":"서민금융","140":"법률","150":"관계개선","160":"에너지"}
HOUSEHOLDS = {"010":"다문화·탈북민","020":"다자녀","030":"보훈대상자","040":"장애인","050":"저소득","060":"한부모·조손"}

def _error(code, message):
    return GovAPIError("welfare_"+code,message)

def _xml(data: bytes, expected: str):
    # 외부 엔터티/DTD는 필요 없고, 과도한 크기와 UTF-16 우회 입력도 거부한다.
    if len(data)>4*1024*1024 or b'\x00' in data or re.search(br'<!\s*(DOCTYPE|ENTITY)',data,re.I):
        raise _error("invalid_xml","복지서비스 XML 형식을 확인하지 못했습니다.")
    try:
        root=ET.fromstring(data)
    except ET.ParseError:
        raise _error("invalid_xml","복지서비스 XML 응답을 읽지 못했습니다.") from None
    for node in root.iter(): node.tag=node.tag.split('}')[-1]
    code=root.findtext('.//resultCode') or (root.findtext('resultCode') if root.tag==expected else None)
    # 공공데이터 게이트웨이 인증 오류는 별도 XML 형식으로 올 수 있다.
    gateway=root.findtext('.//returnReasonCode')
    code=(gateway or code or '').strip()
    if code not in {'0','00'}:
        if code in {'20','30','31','32'}:
            raise _error("unauthorized","공공데이터포털 인증키와 중앙부처복지서비스 활용신청 승인 상태를 확인하세요.")
        if code in {'22','05'}:
            raise _error("rate_limited","복지서비스 API 호출 한도에 도달했습니다. 호출량과 사용 승인을 확인하세요.")
        raise _error("response_error","복지서비스 API 응답을 확인하지 못했습니다. 인증키·활용신청·서비스 상태를 확인하세요.")
    body=root if root.tag==expected else root.find('.//'+expected)
    if body is None:
        raise _error("invalid_response","복지서비스 응답 구조가 예상과 다릅니다.")
    return body

def _request(client, operation, params, expected):
    try:
        response=client.get(BASE_URL+'/'+operation,params=params)
        if response.status_code in {401,403}: raise _error("unauthorized","복지서비스 인증키와 활용신청을 확인하세요.")
        if response.status_code==429: raise _error("rate_limited","복지서비스 API 요청 한도를 확인하세요.")
        response.raise_for_status()
        return _xml(response.content,expected)
    except httpx.TimeoutException:
        raise _error("timeout","복지서비스 API 응답 시간이 초과되었습니다.") from None
    except httpx.HTTPError:
        # 예외 URL에는 키가 포함될 수 있으므로 그대로 출력하지 않는다.
        raise _error("unavailable","복지서비스 API에 연결하지 못했습니다.") from None

def _fields(node):
    return {child.tag:_text(''.join(child.itertext())) for child in node if len(child)==0}

def _labels(value, mapping):
    values=re.split(r'[,|\s]+',value or '')
    # 코드표에 없는 값은 추측하지 않고 제공된 문자열 그대로 보존한다.
    return ', '.join(dict.fromkeys(mapping.get(token,token) for token in values if token))

def _url(value):
    if not value: return None
    try:
        parts=urlsplit(value)
        if parts.scheme in {'https','http'} and parts.hostname and not parts.username and not parts.password and not any(c.isspace() for c in value): return value
    except ValueError: pass
    return None

def normalize_welfare(item, detail):
    if not item.get('servId') or not item.get('servNm') or detail.get('servId')!=item['servId']:
        raise ValueError('서비스 ID 또는 이름을 확인하세요.')
    merged={**item,**{k:v for k,v in detail.items() if v}}
    topics=_labels(merged.get('intrsThemaArray'),TOPICS)
    households=_labels(merged.get('trgterIndvdlArray'),HOUSEHOLDS)
    description=[]
    for label,key in [('서비스 요약','wlfareInfoOutlCn'),('목록 요약','servDgst'),('지원 내용','alwServCn'),('지원주기','sprtCycNm'),('제공유형','srvPvsnNm'),('기준연도','crtrYr'),('신청방법','application_methods')]:
        if merged.get(key): description.append(f'{label}: {merged[key]}')
    if topics: description.append('관심주제: '+topics)
    if households: description.append('공개 서비스 대상 분류: '+households)
    # 분류는 서비스의 공개 대상 정보다. 로그인 사용자의 가구 속성을 저장하지 않는다.
    eligibility=[]
    for label,key in [('지원대상','tgtrDtlCn'),('선정기준','slctCritCn')]:
        if merged.get(key): eligibility.append(f'{label}: {merged[key]}')
    return SupportProgramRecord(source='welfare_central',external_id=item['servId'],title=merged['servNm'],organization=merged.get('jurMnofNm'),category=topics or '생활·복지',region='전국',description='\n'.join(description) or None,eligibility='\n'.join(eligibility) or None,source_url=_url(item.get('servDtlLink')))

def fetch_welfare_programs(limit=10,page=1,keyword=None):
    if type(limit) is not int or not 1<=limit<=20 or type(page) is not int or not 1<=page<=1000:
        raise ValueError('수집은 1~20건, 페이지는 1~1000입니다.')
    # Decoding 키를 권장하며, Encoding 키를 붙여 넣어도 이중 인코딩하지 않는다.
    key=unquote(get_required_env('WELFARE_API_KEY'))
    params={'serviceKey':key,'callTp':'L','pageNo':page,'numOfRows':limit,'srchKeyCode':'003'}
    if keyword and keyword.strip(): params['searchWrd']=keyword.strip()
    with httpx.Client(timeout=20.0,follow_redirects=False) as client:
        body=_request(client,'NationalWelfarelistV001',params,'wantedList')
        try: total=int(body.findtext('totalCount') or '')
        except ValueError: raise _error('invalid_response','복지서비스 전체 건수를 읽지 못했습니다.') from None
        if total<0: raise _error('invalid_response','복지서비스 전체 건수를 확인하지 못했습니다.')
        rows=[_fields(node) for node in body.findall('servList')][:limit]
        if total>0 and not rows and (page-1)*limit<total:
            raise _error('invalid_response','복지서비스 목록 형식을 읽지 못했습니다.')
        records={}; skipped=duplicates=failed=0
        for item in rows:
            pid=item.get('servId')
            if not pid or not item.get('servNm'):
                skipped+=1; continue
            if pid in records: duplicates+=1; continue
            try:
                detail_node=_request(client,'NationalWelfaredetailedV001',{'serviceKey':key,'callTp':'D','servId':pid},'wantedDtl')
                detail=_fields(detail_node)
                methods=[_text(node.findtext('servSeDetailNm')) for node in detail_node.findall('applmetList')]
                detail['application_methods']=' / '.join(filter(None,methods)) or None
                record=normalize_welfare(item,detail)
            except GovAPIError as error:
                if error.code in {'welfare_unauthorized','welfare_rate_limited'}: raise
                failed+=1; continue
            except ValueError:
                skipped+=1; continue
            records[pid]=record
        if rows and not records:
            raise _error('no_valid_records','복지서비스 상세 내용을 저장할 수 없습니다. API 응답과 사용 한도를 확인하세요.')
    # 상세 실패 건을 목록 요약만으로 덮어쓰지 않는다. 기존 풍부한 정보를 유지한다.
    return list(records.values()),len(rows),total,skipped,duplicates,failed
