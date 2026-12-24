// 실제 intake.js의 로그인/승인 이벤트를 작은 DOM 대역에서 검증한다.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function harness(profile,isOpen=true){
 const listeners=new Map(),nodes=new Map();
 function element(tag){return {tag,textContent:'',children:[],hidden:false,disabled:false,value:'',dataset:{},append(...children){this.children.push(...children);},replaceChildren(...children){this.children=children;this.textContent='';},addEventListener(name,fn){this.events??={};this.events[name]=fn;},setAttribute(){},querySelectorAll(){return[];},focus(){},dispatchEvent(){}};}
 const document={body:{dataset:{page:'chat'}},getElementById(id){if(!nodes.has(id))nodes.set(id,element('div'));return nodes.get(id);},createElement:element,createTextNode:text=>({textContent:text}),addEventListener(name,fn){listeners.set(name,fn);},dispatchEvent(event){listeners.get(event.type)?.(event);}};
 const api={getAuthState:()=>({status:'guest'}),apiRequest:async()=>({profile,profile_version:profile?.updated_at??null,definitions:[{field:'interests',type:'multi',question:'먼저 어떤 지원이 필요하신가요?',options:[{value:'주거',label:'주거'}]}]})};
 const window={SupportON:api,ChatModal:{isOpen:()=>isOpen}};vm.runInNewContext(fs.readFileSync('static/js/intake.js','utf8'),{window,document,Event:function(){},CustomEvent:function(type,init){this.type=type;this.detail=init.detail;},Set,console});
 return{nodes,document,api,fire:(name,detail)=>listeners.get(name)?.({detail}),text(node){return[node.textContent,...(node.children||[]).map(child=>this.text(child))].join(' ');}};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));
test('저장된 프로필의 초기 진입·승인 직후 질문 목록을 자동 재개하지 않는다',async()=>{const ui=harness({interests:['주거']});ui.fire('supporton:auth',{status:'authenticated',user:{id:'fake'}});await tick();assert.equal(ui.nodes.get('intake-title').textContent,'저장된 정보로 상담하기');assert.doesNotMatch(ui.text(ui.nodes.get('intake-content')),/먼저 어떤 지원/);assert.match(ui.text(ui.nodes.get('intake-content')),/대화 입력하기/);ui.fire('supporton:profile-saved');await tick();assert.equal(ui.nodes.get('intake-title').textContent,'저장된 정보로 상담하기');assert.doesNotMatch(ui.text(ui.nodes.get('intake-content')),/먼저 어떤 지원/);ui.fire('supporton:auth',{status:'guest'});assert.equal(ui.nodes.get('intake-content').children.length,0);});
test('프로필 없는 첫 방문에는 질문을 자동 표시한다',async()=>{const ui=harness(null);ui.fire('supporton:auth',{status:'authenticated',user:{id:'fake'}});await tick();assert.match(ui.text(ui.nodes.get('intake-content')),/먼저 어떤 지원/);});

test('다른 페이지에서도 전역 모달 상담 모듈을 사용',async()=>{const ui=harness({interests:['주거']});ui.document.body.dataset.page='home';let calls=0;ui.api.apiRequest=async()=>{calls++;return{profile:{interests:['주거']},definitions:[]};};ui.fire('supporton:auth',{status:'authenticated',user:{id:'fake'}});await tick();assert.equal(calls,1);});

test('닫힌 전역 모달은 로그인만으로 질문 API를 호출하지 않는다',async()=>{const ui=harness({interests:['주거']},false);ui.document.body.dataset.page="home";let calls=0;ui.api.apiRequest=async()=>{calls++;return{profile:{interests:['주거']},definitions:[]};};ui.fire('supporton:auth',{status:'authenticated',user:{id:'fake'}});await tick();assert.equal(calls,0);ui.fire('supporton:chat-open');await tick();assert.equal(calls,1);});
