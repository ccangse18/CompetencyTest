"""질문형 상담의 선택지와 표시 형식. 금융 정보는 사용자 범위 선택만 받는다."""
from datetime import date

LABELS = {
 'interests':'관심 지원 분야','region':'거주 또는 사업 지역','birth_year':'출생연도','occupation':'직업',
 'business_status':'사업자 상태','business_type':'업종','business_start_date':'개업일',
 'household_size':'가구원 수','children_count':'부양 자녀 수','housing_type':'주거 형태',
 'household_income_band':'가구 월소득 범위','asset_band':'가구 재산 범위','receiving_supports':'받고 있는 지원',
}
INCOME={'under_100':'월 100만원 미만','100_200':'월 100만원 이상 ~ 200만원 미만','200_300':'월 200만원 이상 ~ 300만원 미만','300_500':'월 300만원 이상 ~ 500만원 미만','over_500':'월 500만원 이상'}
ASSETS={'under_5000':'5천만원 미만','5000_10000':'5천만원 이상 ~ 1억원 미만','10000_30000':'1억원 이상 ~ 3억원 미만','over_30000':'3억원 이상'}

def choices(values):
    return [{'value':key,'label':value} for key,value in (values.items() if isinstance(values,dict) else [(v,str(v)) for v in values])]

def definitions():
    # 실제 정부 선정기준 구간이 아니라 질문 편의를 위한 넓은 참고 범위다.
    return [
      {'field':'interests','type':'multi','question':'먼저 어떤 지원이 필요하신가요? 여러 개 선택해도 됩니다.','help':'모르겠으면 건너뛰고 지역부터 알려주세요.','options':choices(['생계','주거','교육','취업','보육','가족','다문화','창업','사업'])},
      {'field':'region','type':'select','question':'거주하거나 사업하는 시·도는 어디인가요?','help':'상세 주소는 받지 않습니다.','options':choices(['서울','부산','대구','인천','광주','대전','울산','세종','경기','강원','충북','충남','전북','전남','경북','경남','제주'])},
      {'field':'birth_year','type':'number','question':'출생연도를 알려주시겠어요?','help':'연령대 안내 참고용이며 정확한 생일은 받지 않습니다.','min':1900,'max':date.today().year},
      {'field':'household_size','type':'number','question':'본인을 포함해 함께 생활하는 가구원은 몇 명인가요?','help':'공식 가구 인정 범위는 사업마다 다릅니다. 대략적인 생활 상황만 알려주세요.','min':1,'max':20},
      {'field':'children_count','type':'number','question':'부양하는 자녀는 몇 명인가요?','help':'없으면 0을 선택하세요. 자녀 이름·생년월일은 받지 않습니다.','min':0,'max':19},
      {'field':'housing_type','type':'select','question':'현재 주거 형태는 어떻게 되나요?','help':'주거 관련 공고를 찾는 참고 정보입니다.','options':choices(['자가','전세','월세','공공임대','기타'])},
      {'field':'household_income_band','type':'select','question':'가구 전체의 대략적인 월소득 범위를 선택하시겠어요?','help':'선택 사항입니다. 개인 연봉이 아닌 가구 전체의 세전 월소득 참고 범위입니다. 정확한 금액·증빙은 받지 않으며 정부 소득인정액과 다릅니다. 이 답변은 외부 AI로 보내지 않습니다.','options':choices(INCOME)},
      {'field':'asset_band','type':'select','question':'가구의 대략적인 재산 범위를 선택하시겠어요?','help':'선택 사항입니다. 주택·보증금·예금 등을 대략 합친 참고 범위이며 부채·공제·차량 등 법정 계산은 하지 않습니다. 외부 AI로 보내지 않습니다.','options':choices(ASSETS)},
      {'field':'receiving_supports','type':'multi','question':'현재 받고 있는 지원이 있나요?','help':'중복 지원 여부를 확인할 때 참고합니다. 선택 사항이며 증빙이나 수급자격을 확인하는 질문은 아닙니다.','options':choices(['없음','생계급여','주거급여','교육급여','보육 지원','취업 지원','기타'])},
      {'field':'occupation','type':'select','question':'현재 직업이나 활동 상태는 무엇인가요?','help':'정확한 회사명은 받지 않습니다.','options':choices(['학생','취업준비','근로자','자영업자','예비창업자','구직 중','육아·가사','은퇴','기타'])},
      {'field':'business_status','type':'select','question':'사업자등록 상태는 어떻게 되나요?','help':'창업·사업 지원에 관심이 있을 때만 묻습니다.','business_only':True,'options':choices(['미등록','개인사업자','법인사업자','휴업','폐업'])},
    ]

def display_value(field,value):
    if value is None or value==[]:return '입력 없음'
    if field=='household_income_band':return INCOME.get(value,str(value))
    if field=='asset_band':return ASSETS.get(value,str(value))
    if isinstance(value,list):return ', '.join(value)
    return str(value)

def pending_questions(profile,answers=None,skipped=None):
    current={**(profile or {}),**(answers or {})}; omitted=set(skipped or [])
    business=any(word in ' '.join(current.get('interests') or []) for word in ['창업','사업'])
    return [item for item in definitions() if item['field'] not in omitted and current.get(item['field']) in (None,[], '') and (not item.get('business_only') or business)]
