/* 브라우저 기본 dialog가 배경 입력과 Tab 포커스를 제한한다. */
(() => {
  "use strict";
  const dialog=document.getElementById("ai-chat-dialog");if(!dialog)return;
  const launcher=document.getElementById("ai-chat-launcher"),closeButton=document.getElementById("ai-chat-close");
  let opener=null;
  function open(options={}) {
    if(!dialog.open){opener=document.activeElement;dialog.showModal();document.body.classList.add("chat-modal-open");document.dispatchEvent(new CustomEvent("supporton:chat-open"));}
    // 자동 전송하지 않는다. 기존에 쓰던 문장은 덮어쓰지 않는다.
    if(options.prompt){const input=document.getElementById("chat-message");if(!input.value.trim()){input.value=String(options.prompt).slice(0,2000);input.dispatchEvent(new Event("input"));}if(!input.disabled)input.focus();}
  }
  function close(){if(dialog.open)dialog.close();}
  dialog.addEventListener("close",()=>{document.body.classList.remove("chat-modal-open");const target=opener?.isConnected&&!opener.hidden?opener:launcher;target?.focus({preventScroll:true});document.dispatchEvent(new CustomEvent("supporton:chat-close"));});
  closeButton.addEventListener("click",close);
  dialog.addEventListener("click",event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();});
  document.addEventListener("click",event=>{
    const trigger=event.target.closest?.('[data-open-chat], a[href="/chat"]');if(!trigger)return;
    if(trigger.tagName==="A"&&(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||trigger.target==="_blank"))return;
    event.preventDefault();open({prompt:trigger.dataset.chatPrompt});
  });
  window.ChatModal=Object.freeze({open,close,isOpen:()=>dialog.open});
  // /chat의 이전 북마크와 로그인 복귀 URL은 모달 자동 열기로 호환한다.
  const ready=()=>{if(document.body.dataset.page==="chat")open();};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});else ready();
})();
