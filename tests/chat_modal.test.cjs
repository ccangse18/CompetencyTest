const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function setup(page='home'){
 const handlers=new Map(),dialogHandlers=new Map(),classes=new Set();let requests=0,restored=0,shown=0;
 const opener={isConnected:true,hidden:false,focus(){restored++;}},input={value:'',disabled:false,dispatchEvent(){},focus(){}};
 const dialog={open:false,showModal(){this.open=true;shown++;},close(){this.open=false;dialogHandlers.get('close')?.();},addEventListener(name,fn){dialogHandlers.set(name,fn);},getBoundingClientRect:()=>({left:10,right:100,top:10,bottom:100})};
 const close={addEventListener(name,fn){this[name]=fn;}},launcher={focus(){restored++;}};
 const document={activeElement:opener,readyState:'complete',body:{dataset:{page},classList:{add:v=>classes.add(v),remove:v=>classes.delete(v)}},getElementById:id=>({'ai-chat-dialog':dialog,'ai-chat-close':close,'ai-chat-launcher':launcher,'chat-message':input})[id],addEventListener(name,fn){handlers.set(name,fn);},dispatchEvent(event){if(event.type==='supporton:chat-open')requests++;}};
 const window={};vm.runInNewContext(fs.readFileSync('static/js/chat_modal.js','utf8'),{document,window,CustomEvent:function(type){this.type=type;},Event:function(type){this.type=type;}});
 return{window,dialog,handlers,dialogHandlers,classes,input,close,get requests(){return requests;},get restored(){return restored;},get shown(){return shown;}};
}
test('모든 페이지에서 요청 없이 대기하고 열 때만 이벤트 발생',()=>{const ui=setup();assert.equal(ui.requests,0);ui.window.ChatModal.open();assert.equal(ui.dialog.open,true);assert.ok(ui.classes.has('chat-modal-open'));assert.equal(ui.requests,1);ui.window.ChatModal.open();assert.equal(ui.shown,1);});
test('닫기 후 초안 유지·배경 스크롤 해제·원래 버튼 포커스 복귀',()=>{const ui=setup();ui.window.ChatModal.open({prompt:'주거 지원'});assert.equal(ui.input.value,'주거 지원');ui.window.ChatModal.close();assert.equal(ui.dialog.open,false);assert.equal(ui.input.value,'주거 지원');assert.equal(ui.classes.size,0);assert.equal(ui.restored,1);ui.window.ChatModal.open({prompt:'다른 지원'});assert.equal(ui.input.value,'주거 지원');});
test('상담 페이지는 모달을 자동으로 열지 않는다',()=>{const ui=setup('chat');assert.equal(ui.dialog.open,false);assert.equal(ui.requests,0);});
test('명시적 입력 버튼만 모달로 열고 수정키 동작은 유지',()=>{const ui=setup();let stopped=0;const trigger={tagName:'A',target:'',dataset:{}};ui.handlers.get('click')({target:{closest:()=>trigger},preventDefault(){stopped++;}});assert.equal(stopped,1);assert.equal(ui.dialog.open,true);ui.window.ChatModal.close();ui.handlers.get('click')({target:{closest:()=>trigger},ctrlKey:true,preventDefault(){stopped++;}});assert.equal(stopped,1);assert.equal(ui.dialog.open,false);});
test('모달 안쪽 클릭은 유지, 바깥 배경 클릭은 닫기',()=>{const ui=setup();ui.window.ChatModal.open();ui.dialogHandlers.get('click')({target:ui.dialog,clientX:50,clientY:50});assert.equal(ui.dialog.open,true);ui.dialogHandlers.get('click')({target:ui.dialog,clientX:1,clientY:1});assert.equal(ui.dialog.open,false);});
