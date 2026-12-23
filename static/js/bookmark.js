/* 북마크는 사용자별 정보다. 로그인 변경 시 캐시와 진행 중 응답을 분리한다. */
(() => {
  "use strict";
  const api=window.SupportON, $=id=>document.getElementById(id);
  const valid=id=>typeof id==="string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  const entries=new Set(), states=new Map(), loading=new Set(), pending=new Set();
  let user=null, epoch=0, page=1, total=0, listBusy=false, listTicket=0;
  const listPage=document.body.dataset.page==="bookmarks";
  function el(tag,text,cls) { const node=document.createElement(tag); if(text!=null) node.textContent=text; if(cls) node.className=cls; return node; }
  function render(entry) {
    const state=states.get(entry.id);
    entry.button.disabled=Boolean(user) && (pending.has(entry.id) || loading.has(entry.id));
    entry.button.textContent=!user ? "로그인 후 관심 저장" : pending.has(entry.id) ? "처리 중…" : loading.has(entry.id) ? "저장 상태 확인 중…" : state===true ? "관심 해제" : state===false ? "관심 저장" : "저장 상태 다시 확인";
    if(user && typeof state==="boolean") entry.button.setAttribute("aria-pressed",String(state)); else entry.button.removeAttribute("aria-pressed");
  }
  function renderId(id) { entries.forEach(entry=>{ if(entry.id===id) render(entry); }); }
  async function check(id) {
    if(!user || loading.has(id) || pending.has(id)) return;
    const ticket=epoch; loading.add(id); renderId(id);
    try { const state=await api.apiRequest(`/bookmark/${id}`,{authenticated:true}); if(ticket===epoch) states.set(id,state.saved); }
    catch(error) { if(ticket===epoch) entries.forEach(entry=>{if(entry.id===id) entry.note.textContent="저장 상태를 확인하지 못했습니다. 버튼을 눌러 다시 확인하세요.";}); }
    finally { if(ticket===epoch) { loading.delete(id); renderId(id); } }
  }
  function controls() { if(!listPage) return; $("bookmark-refresh").disabled=listBusy; $("bookmark-prev").disabled=listBusy || page<=1; $("bookmark-next").disabled=listBusy || page*10>=total; }
  function notice(text,error=false) { if(!listPage) return; $("bookmark-status").textContent=text; $("bookmark-status").className=error ? "notice notice-error" : "notice"; $("bookmark-status").hidden=!text; }
  function addButton(parent,id) {
    if(!valid(id)) return;
    // 이전 렌더링에서 사라진 버튼 참조는 정리한다.
    entries.forEach(entry=>{ if(!entry.button.isConnected) entries.delete(entry); });
    const wrap=el("div",null,"bookmark-action"), button=el("button",null,"button button-small button-secondary"), note=el("p","","field-help");
    button.type="button"; note.setAttribute("role","status"); wrap.append(button,note); parent.append(wrap);
    const entry={id,button,note}; entries.add(entry); render(entry);
    if(user && !states.has(id)) check(id);
    button.addEventListener("click",async()=>{
      if(!user) { location.assign(`/login?next=${document.body.dataset.page==="recommendations" ? "recommendations" : "bookmarks"}`); return; }
      if(pending.has(id) || loading.has(id)) return;
      if(!states.has(id)) { note.textContent=""; await check(id); return; }
      const ticket=epoch, wasSaved=states.get(id); pending.add(id); renderId(id); note.textContent="";
      try {
        const result=await api.apiRequest(`/bookmark/${id}`,{method:wasSaved ? "DELETE" : "PUT",authenticated:true});
        if(ticket!==epoch) return;
        states.set(id,result.saved); entries.forEach(item=>{if(item.id===id) item.note.textContent=result.saved ? "관심 공고로 저장했습니다." : "관심 공고에서 해제했습니다.";});
        if(listPage) await load(page);
      } catch(error) {
        if(ticket!==epoch) return;
        // 응답이 끊겼으면 같은 변경을 반복하지 않고 다음 클릭에서 상태만 조회한다.
        states.delete(id); note.textContent=error.status===404 ? "공고가 없거나 삭제되었습니다. 새로고침해 주세요." : `${error.message} 다시 누르면 저장 상태를 확인합니다.`;
      } finally { if(ticket===epoch) { pending.delete(id); renderId(id); } }
    });
  }
  async function load(target=1) {
    if(!listPage || !user) return;
    const ticket=epoch, request=++listTicket; listBusy=true; controls(); notice("관심 공고를 불러오고 있습니다.");
    try {
      let result=await api.apiRequest(`/bookmark/me?page=${target}&page_size=10`,{authenticated:true});
      if(ticket!==epoch || request!==listTicket) return;
      // 마지막 페이지의 마지막 항목을 해제했다면 유효한 앞 페이지로 돌아간다.
      if(!result.items.length && target>1) { target=Math.max(1,Math.ceil(result.total/10)); result=await api.apiRequest(`/bookmark/me?page=${target}&page_size=10`,{authenticated:true}); }
      if(ticket!==epoch || request!==listTicket) return;
      page=target; total=result.total; $("bookmark-list").replaceChildren();
      $("bookmark-count").textContent=`전체 ${total}건 · ${page}페이지`;
      if(!result.items.length) $("bookmark-list").append(el("p","저장한 관심 공고가 없습니다. 맞춤 추천에서 관심 있는 공고를 저장하세요."));
      result.items.forEach(item=>{
        states.set(item.program_id,true);
        const card=el("article",null,"recommendation-card"), heading=el("h3");
        if(item.program && valid(item.program_id)) { const link=el("a",item.program.title); link.href=`/programs/${item.program_id}`; heading.append(link); }
        else heading.textContent="공고 정보가 없거나 삭제되었습니다.";
        card.append(heading,el("p",item.program ? `${item.program.region || "지역 미확인"} · ${item.program.start_date || "시작일 미확인"} ~ ${item.program.end_date || "마감일 미확인"}` : "현재 공고 정보를 조회할 수 없습니다."));
        $("bookmark-list").append(card); addButton(card,item.program_id);
      }); notice("");
    } catch(error) { if(ticket===epoch && request===listTicket) notice(error.message,true); }
    finally { if(ticket===epoch && request===listTicket) { listBusy=false; controls(); } }
  }
  function authChanged(state) {
    const id=state.status==="authenticated" ? state.user.id : null;
    if(id && id===user) return;
    epoch++; user=id; states.clear(); loading.clear(); pending.clear(); page=1; total=0; listBusy=false;
    entries.forEach(entry=>{entry.note.textContent="";render(entry);});
    if(listPage) {
      $("bookmark-workspace").hidden=!id; $("bookmark-gate").hidden=Boolean(id); $("bookmark-list").replaceChildren(); $("bookmark-count").textContent=""; notice(""); controls();
      $("bookmark-gate-title").textContent=state.status==="loading" ? "로그인 확인 중" : state.status==="unavailable" ? "로그인 상태를 확인하지 못했습니다" : "로그인이 필요합니다";
      if(id) load();
    }
    if(id) entries.forEach(entry=>{if(entry.button.isConnected) check(entry.id);});
  }
  window.SupportBookmarks=Object.freeze({addButton});
  if(listPage) { $("bookmark-refresh").addEventListener("click",()=>load(page)); $("bookmark-prev").addEventListener("click",()=>load(page-1)); $("bookmark-next").addEventListener("click",()=>load(page+1)); $("bookmark-auth-retry").addEventListener("click",()=>api.refreshAuth()); }
  document.addEventListener("supporton:auth",event=>authChanged(event.detail)); authChanged(api.getAuthState());
})();
