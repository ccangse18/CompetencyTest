const test=require('node:test'), assert=require('node:assert/strict');
const {labels,format,remaining,preferConversation}=require('../static/js/intake.js');
test('소득·재산 범위의 한글 표시와 미입력 구분',()=>{assert.equal(format('asset_band','under_5000'),'5천만원 미만');assert.match(format('household_income_band','under_100'),/100만원/);assert.equal(format('children_count',0),'0');assert.equal(format('household_size',null),'입력 없음');});
test('저장된 정보와 건너뛴 질문은 재질문하지 않고 사업 질문은 조건부',()=>{const defs=[{field:'region'},{field:'children_count'},{field:'asset_band'},{field:'business_status',business_only:true}];assert.deepEqual(remaining(defs,{region:'서울',children_count:0},{},new Set(['asset_band'])),[]);assert.deepEqual(remaining(defs,{region:'서울',children_count:0},{interests:['창업']},new Set(['asset_band'])),[{field:'business_status',business_only:true}]);});
test('금융·가구 정보도 승인 가능한 표시 필드로만 관리',()=>{assert.ok(labels.household_income_band);assert.ok(labels.household_size);assert.equal(labels.user_id,undefined);});

const auth=require('../static/js/app.js');
test('삭제 성공 204 응답은 JSON 없음으로 실패 처리하지 않는다',async()=>{global.sessionStorage={getItem:()=>JSON.stringify({access_token:'fake',expires_at:Date.now()+60000}),removeItem:()=>{}};global.fetch=async()=>({ok:true,status:204,json:async()=>{throw Error('no JSON')}});assert.deepEqual(await auth.apiRequest('/profile/me',{method:'DELETE',authenticated:true}),{});delete global.fetch;delete global.sessionStorage;});

test('일부 정보만 저장해도 재방문은 대화 우선, 신규만 초기 문답',()=>{assert.equal(preferConversation(null),false);assert.equal(preferConversation(undefined),false);assert.equal(preferConversation({interests:['주거']}),true);assert.equal(preferConversation({region:null,household_size:null}),true);});
