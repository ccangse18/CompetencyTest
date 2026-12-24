const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function setup(){
 const nodes=new Map(),events=new Map();
 function node(){return {open:false,showModal(){this.open=true;},close(){this.open=false;this.events?.close?.();},children:[],textContent:'',value:'',dataset:{},hidden:false,checked:true,scrollHeight:100,append(...items){this.children.push(...items);},replaceChildren(...items){this.children=items;},addEventListener(name,fn){this.events??={};this.events[name]=fn;},querySelectorAll(){return[];},focus(){},scrollIntoView(){}};}
 const document={body:{dataset:{page:'home'},classList:{add(){},remove(){}}},getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);},createElement:node,createTextNode:text=>({textContent:text}),querySelectorAll(){return[];},addEventListener(name,fn){events.set(name,fn);},dispatchEvent(){}};
 let complete,fail;const requests=[];
 const api={getAuthState:()=>({status:'guest'}),apiRequest:(path)=>{requests.push(path);return new Promise((resolve,reject)=>{complete=resolve;fail=reject;});}};
 const window={SupportON:api,ChatModal:{isOpen:()=>false}};
 vm.runInNewContext(fs.readFileSync('static/js/chat.js','utf8'),{document,window,URL,CustomEvent:function(){}});
 events.get('supporton:auth')({detail:{status:'authenticated',user:{id:'test'}}});
 const text=n=>[n.textContent,...(n.children||[]).map(text)].join(' ');
 return{nodes,events,text,requests,api,send(message){nodes.get('chat-message').value=message;return nodes.get('chat-form').events.submit({preventDefault(){}});},complete(value){complete(value);},fail(){fail(new Error('network failed'));}};
}
test('전송 즉시 질문 표시, 응답 후 같은 모달에 질문과 답변 표시, 로그아웃 제거',async()=>{const ui=setup();const sent=ui.send('주거 지원이 궁금해요');assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/주거 지원이 궁금해요/);assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/답변을 준비/);ui.complete({chat_id:'test',answer:'주거 지원 공고를 확인하세요.'});await sent;const content=ui.text(ui.nodes.get('chat-modal-conversation'));assert.match(content,/주거 지원이 궁금해요/);assert.match(content,/주거 지원 공고를 확인하세요/);assert.equal(ui.nodes.get('chat-message').value,'');ui.events.get('supporton:auth')({detail:{status:'guest'}});assert.equal(ui.nodes.get('chat-modal-conversation').children.length,0);});
test('응답 실패해도 질문과 입력문은 남기고 저장 여부 확인 안내',async()=>{const ui=setup();const sent=ui.send('교육 지원');ui.fail();await sent;assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/교육 지원/);assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/기록을 새로고침/);assert.equal(ui.nodes.get('chat-message').value,'교육 지원');});

test('별도 기록창에서 조회·선택해도 채팅 대화와 입력문은 유지',async()=>{const ui=setup();const sent=ui.send('현재 질문');ui.complete({chat_id:'current',answer:'현재 답변'});await sent;ui.nodes.get('chat-message').value='작성 중';const before=ui.text(ui.nodes.get('chat-modal-conversation'));ui.nodes.get('history-open').events.click();assert.equal(ui.nodes.get('history-dialog').open,true);ui.complete({items:[{id:'old',question:'지난 질문',answer:'지난 답변'}],total:1});await new Promise(r=>setImmediate(r));assert.match(ui.text(ui.nodes.get('history-view-detail')),/지난 질문/);assert.match(ui.text(ui.nodes.get('history-view-detail')),/지난 답변/);assert.equal(ui.text(ui.nodes.get('chat-modal-conversation')),before);assert.equal(ui.nodes.get('chat-message').value,'작성 중');assert.equal(ui.nodes.get('history-view-next').disabled,true);});
test('기록창 조회 중 로그아웃하면 닫고 늦게 온 기록도 표시하지 않는다',async()=>{const ui=setup();ui.nodes.get('history-open').events.click();ui.events.get('supporton:auth')({detail:{status:'guest'}});ui.complete({items:[{id:'old',question:'개인 질문',answer:'개인 답변'}],total:1});await new Promise(r=>setImmediate(r));assert.equal(ui.nodes.get('history-dialog').open,false);assert.equal(ui.nodes.get('history-view-detail').children.length,0);assert.equal(ui.nodes.get('history-view-list').children.length,0);});
test('기록창의 빈 목록·조회 오류 안내와 새로고침',async()=>{const ui=setup();ui.nodes.get('history-open').events.click();ui.complete({items:[],total:0});await new Promise(r=>setImmediate(r));assert.match(ui.nodes.get('history-view-status').textContent,/저장된 상담 기록이 없습니다/);ui.nodes.get('history-view-refresh').events.click();ui.fail();await new Promise(r=>setImmediate(r));assert.match(ui.nodes.get('history-view-status').textContent,/network failed/);assert.equal(ui.nodes.get('history-view-refresh').disabled,false);});

test('기록창 페이지 이동은 별도 API로 조회하고 현재 채팅은 변경하지 않는다',async()=>{const ui=setup();ui.nodes.get('history-open').events.click();ui.complete({items:[{id:'first',question:'최근 기록',answer:'답변'}],total:11});await new Promise(r=>setImmediate(r));assert.equal(ui.nodes.get('history-view-next').disabled,false);ui.nodes.get('history-view-next').events.click();assert.equal(ui.requests.at(-1),'/chat/me?page=2&page_size=10');ui.complete({items:[{id:'older',question:'오래된 기록',answer:'이전 답변'}],total:11});await new Promise(r=>setImmediate(r));assert.match(ui.text(ui.nodes.get('history-view-detail')),/오래된 기록/);assert.equal(ui.nodes.get('chat-modal-conversation').children.length,0);assert.equal(ui.nodes.get('history-view-prev').disabled,false);assert.equal(ui.nodes.get('history-view-next').disabled,true);});

test('페이지에는 질문·답변을 중복 출력하지 않고 변경안 승인만 유지',async()=>{const ui=setup();const sent=ui.send('내 질문');ui.complete({chat_id:'current',answer:'AI 답변'});await sent;assert.equal(ui.nodes.has('chat-conversation'),false);assert.equal(ui.nodes.has('chat-history-list'),false);assert.equal(ui.nodes.get('profile-proposals').children.length,0);assert.equal(ui.nodes.get('proposal-empty').hidden,false);assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/AI 답변/);});

test('같은 변경안을 받은 두 상담도 페이지 승인 폼은 하나, 채팅 기록은 둘 유지',async()=>{const ui=setup();for(const id of ['old','new']){const sent=ui.send('가구원은 3명이에요');ui.complete({chat_id:id,answer:'정보를 확인하세요',profile_proposal:{status:'pending',profile_version:null,changes:[{field:'household_size',previous_value:null,proposed_value:3,evidence:id}]}});await sent;}assert.equal(ui.nodes.get('profile-proposals').children.length,1);assert.equal(ui.nodes.get('chat-modal-conversation').children.length,2);});

test('저장·추천 성공 시 추천은 전용 창, 승인 상태는 페이지와 채팅에 반영',async()=>{
 const ui=setup();const row={id:'11111111-1111-4111-8111-111111111111',question:'서울에 살아요',answer:'안내입니다.\n프로필은 아직 변경되지 않았습니다. 변경안이 있으면 내용을 확인한 뒤 별도로 승인하세요.',profile_proposal:{status:'pending',profile_version:null,changes:[{field:'region',previous_value:null,proposed_value:'서울',evidence:'서울'}]}};
 ui.api.apiRequest=async path=>path==='/profile/me'?{updated_at:null}:path.includes('/profile/confirm')?{profile:{region:'서울',updated_at:'new'},applied_fields:['region'],message:'저장 완료',recommendations:{items:[],message:'조건에 맞는 추천이 없습니다.'}}:{items:[row],total:1};
 ui.events.get('supporton:chat-open')();await new Promise(r=>setImmediate(r));
 const box=ui.nodes.get('profile-proposals').children[0];const button=box.children.find(n=>n.textContent==='선택한 정보 저장');await button.events.click();
 assert.equal(ui.nodes.get('chat-recommendation-dialog').open,true);
 assert.match(ui.text(ui.nodes.get('chat-recommendation-content')),/조건에 맞는 추천이 없습니다/);
 assert.doesNotMatch(ui.text(ui.nodes.get('profile-proposals')),/조건에 맞는 추천이 없습니다/);
 assert.match(ui.text(ui.nodes.get('profile-save-summary')),/추천 결과 보기/);
 assert.equal(ui.nodes.get('profile-proposals').children.length,0);
 assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/프로필 저장 완료/);
 assert.doesNotMatch(ui.text(ui.nodes.get('chat-modal-conversation')),/프로필은 아직 변경되지/);
 ui.events.get('supporton:auth')({detail:{status:'guest'}});
 assert.equal(ui.nodes.get('chat-recommendation-dialog').open,false);assert.equal(ui.nodes.get('chat-recommendation-content').children.length,0);
});

test('로그인 조회 결과에 완료·이전·현재 변경안이 섞여 있어도 현재 승인 폼만 표시',async()=>{const ui=setup();const make=(id,status,v,value)=>({id,question:'가구 정보',answer:'안내',profile_proposal:{status,profile_version:v,changes:[{field:'household_size',previous_value:null,proposed_value:value,evidence:'가구'}]}});const items=[make('saved','applied','old',3),make('stale','pending','old',3),make('new','pending','current',4)];ui.api.apiRequest=async path=>path==='/profile/me'?{updated_at:'current',household_size:3}:{items,total:3};ui.events.get('supporton:chat-open')();await new Promise(r=>setImmediate(r));assert.equal(ui.nodes.get('profile-proposals').children.length,1);assert.doesNotMatch(ui.text(ui.nodes.get('profile-proposals')),/저장 완료|이전 변경안/);assert.equal(ui.nodes.get('chat-modal-conversation').children.length,3);});
