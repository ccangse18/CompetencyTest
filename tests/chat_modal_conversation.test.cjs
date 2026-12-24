const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function setup(){
 const nodes=new Map(),events=new Map();
 function node(){return {children:[],textContent:'',value:'',dataset:{},hidden:false,checked:true,scrollHeight:100,append(...items){this.children.push(...items);},replaceChildren(...items){this.children=items;},addEventListener(name,fn){this.events??={};this.events[name]=fn;},querySelectorAll(){return[];},focus(){},scrollIntoView(){}};}
 const document={body:{dataset:{page:'home'}},getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);},createElement:node,createTextNode:text=>({textContent:text}),querySelectorAll(){return[];},addEventListener(name,fn){events.set(name,fn);},dispatchEvent(){}};
 let complete,fail;
 const api={getAuthState:()=>({status:'guest'}),apiRequest:()=>new Promise((resolve,reject)=>{complete=resolve;fail=reject;})};
 const window={SupportON:api,ChatModal:{isOpen:()=>false}};
 vm.runInNewContext(fs.readFileSync('static/js/chat.js','utf8'),{document,window,URL,CustomEvent:function(){}});
 events.get('supporton:auth')({detail:{status:'authenticated',user:{id:'test'}}});
 const text=n=>[n.textContent,...(n.children||[]).map(text)].join(' ');
 return{nodes,events,text,send(message){nodes.get('chat-message').value=message;return nodes.get('chat-form').events.submit({preventDefault(){}});},complete(value){complete(value);},fail(){fail(new Error('network failed'));}};
}
test('전송 즉시 질문 표시, 응답 후 같은 모달에 질문과 답변 표시, 로그아웃 제거',async()=>{const ui=setup();const sent=ui.send('주거 지원이 궁금해요');assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/주거 지원이 궁금해요/);assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/답변을 준비/);ui.complete({chat_id:'test',answer:'주거 지원 공고를 확인하세요.'});await sent;const content=ui.text(ui.nodes.get('chat-modal-conversation'));assert.match(content,/주거 지원이 궁금해요/);assert.match(content,/주거 지원 공고를 확인하세요/);assert.equal(ui.nodes.get('chat-message').value,'');ui.events.get('supporton:auth')({detail:{status:'guest'}});assert.equal(ui.nodes.get('chat-modal-conversation').children.length,0);});
test('응답 실패해도 질문과 입력문은 남기고 저장 여부 확인 안내',async()=>{const ui=setup();const sent=ui.send('교육 지원');ui.fail();await sent;assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/교육 지원/);assert.match(ui.text(ui.nodes.get('chat-modal-conversation')),/기록을 새로고침/);assert.equal(ui.nodes.get('chat-message').value,'교육 지원');});
