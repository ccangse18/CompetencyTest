/* 추천/공고 화면: 서버 데이터는 HTML로 해석하지 않고 텍스트로 출력한다. */
(() => {
  "use strict";
  const validId = id => typeof id === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  function safeUrl(value) { try { const url = new URL(value); return typeof value === "string" && !/\s/.test(value) && ["https:","http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null; } catch { return null; } }
  const sourceName = source => ({bizinfo:"기업마당 · 창업·기업",welfare_central:"복지로 · 중앙부처 생활·복지"})[source] || source || "출처 미확인";
  function period(program) { return `${program.start_date || "시작일 미확인"} ~ ${program.end_date || "마감일 미확인"}`; }
  if (typeof module !== "undefined" && module.exports) { module.exports = {validId,safeUrl,period,sourceName}; return; }
  const page = document.body.dataset.page;
  if (!["recommendations","program"].includes(page)) return;
  const api = window.SupportON, $ = id => document.getElementById(id);
  function node(tag,text,cls) { const el = document.createElement(tag); if (text != null) el.textContent = text; if (cls) el.className = cls; return el; }
  function message(id,text,error=false) { $(id).textContent = text; $(id).className = error ? "notice notice-error" : "notice"; $(id).hidden = !text; }
  if (page === "program") {
    const id = location.pathname.split("/").pop();
    async function load() {
      $("program-retry").hidden = true; $("program-detail").hidden = true; message("program-status","공고를 불러오고 있습니다.");
      try {
        if (!validId(id)) throw new Error("올바른 공고 주소가 아닙니다.");
        const program = await api.apiRequest(`/support/${id}`);
        $("program-title").textContent = program.title; document.title = `${program.title} | 지원ON`;
        $("program-facts").replaceChildren();
        [["담당 기관",program.organization],["지원 분야",program.category],["지원 지역",program.region],["신청기간",period(program)],["제공처",sourceName(program.source)],["수집 정보 갱신일",program.updated_at?.slice(0,10)]].forEach(([label,value])=>$("program-facts").append(node("dt",label),node("dd",value || "수집 자료에서 확인되지 않았습니다.")));
        $("program-eligibility").textContent = program.eligibility || "지원대상이 수집 자료에 없습니다. 공식 공고를 확인하세요.";
        $("program-description").textContent = program.description || "사업 내용이 수집 자료에 없습니다. 공식 공고를 확인하세요.";
        $("program-links").replaceChildren();
        [["공식 공고 원문",program.source_url],["신청 페이지",program.apply_url]].forEach(([label,url])=>{ const safe = safeUrl(url); if (!safe) return; const a=node("a",label,"button button-secondary"); a.href=safe; a.target="_blank"; a.rel="noopener noreferrer"; $("program-links").append(a); });
        if (!$("program-links").children.length) $("program-links").append(node("p","제공된 공식 링크가 없습니다."));
        window.SupportBookmarks.addButton($("program-links"),id);
        $("program-detail").hidden=false; message("program-status","마감일 미확인은 상시 접수를 뜻하지 않습니다.");
      } catch (error) { message("program-status",error.status===404 ? "공고가 없거나 삭제되었습니다. 맞춤 추천으로 돌아가 다시 확인하세요." : error.message,true); $("program-retry").hidden=false; }
    }
    $("program-retry").addEventListener("click",load); load(); return;
  }
  let user = null, epoch = 0, busy = false, profileReady = false, historyPage = 1, historyTotal = 0;
  function controls() { $("recommend-submit").disabled=busy || !profileReady; $("recommend-submit").textContent=busy ? "처리 중…" : "맞춤 추천받기"; $("recommend-limit").disabled=busy; $("recommend-ai").disabled=busy; $("recommend-source").disabled=busy; $("recommend-refresh").disabled=busy; $("recommend-prev").disabled=busy || historyPage<=1; $("recommend-next").disabled=busy || historyPage*10>=historyTotal; }
  function cards(container,items) {
    container.replaceChildren();
    if (!items.length) container.append(node("p","아직 추천 내역이 없습니다."));
    items.forEach(item=>{ const card=node("article",null,"recommendation-card"); const h=node("h3");
      if (item.program && validId(item.program_id)) { const a=node("a",item.program.title); a.href=`/programs/${item.program_id}`; h.append(a); } else h.textContent="공고 정보가 없거나 삭제되었습니다.";
      card.append(h,node("p",sourceName(item.program?.source),"small-text"),node("p",`관련도 ${item.match_score ?? "미확인"}${item.match_score == null ? "" : "점"}`),node("p",item.program ? `${item.program.region || "지역 미확인"} · ${period(item.program)}` : ""),node("p",item.reason || "추천 이유가 없습니다.")); if(item.program && validId(item.program_id)) window.SupportBookmarks.addButton(card,item.program_id); container.append(card);
    });
  }
  async function history(target,ticket) {
    const data=await api.apiRequest(`/recommend/me?page=${target}&page_size=10`,{authenticated:true});
    if (ticket!==epoch) return;
    historyPage=target; historyTotal=data.total; cards($("recommend-history"),data.items); $("recommend-history-note").textContent=`전체 ${data.total}건 · ${target}페이지`;
  }
  async function refresh(target=1) {
    if (busy || !user) return;
    const ticket=epoch; busy=true; controls();
    try { await history(target,ticket); } catch(error) { if(ticket===epoch) message("recommend-status",error.message,true); }
    finally { if(ticket===epoch) { busy=false; controls(); } }
  }
  async function initialize(ticket) {
    busy=true; controls();
    const results=await Promise.allSettled([api.apiRequest("/profile/me",{authenticated:true}),history(1,ticket)]);
    if(ticket!==epoch) return;
    const p=results[0]; profileReady=p.status==="fulfilled";
    $("recommend-profile").textContent=profileReady ? `현재 정보: ${p.value.region || "지역 미입력"} · ${(p.value.interests || []).join(", ") || "관심 분야 미입력"}` : p.reason?.status===404 ? "아직 프로필이 없습니다. AI 상담에서 정보를 승인·저장한 뒤 추천받으세요." : "프로필 조회에 실패했습니다. 이력 새로고침 또는 페이지 새로고침 후 확인하세요.";
    if(results[1].status==="rejected") message("recommend-status","추천 이력을 불러오지 못했습니다. 이력 새로고침으로 다시 확인하세요.",true);
    busy=false; controls();
  }
  function authChanged(state) {
    const id=state.status==="authenticated" ? state.user.id : null;
    if(id && id===user) return;
    epoch++; user=id; busy=false; profileReady=false; historyPage=1; historyTotal=0;
    ["recommend-profile","recommend-summary","recommend-results","recommend-warnings","recommend-history","recommend-history-note"].forEach(id=>$(id).replaceChildren()); message("recommend-status","");
    $("recommend-ai").checked=false; $("recommend-workspace").hidden=!id; $("recommend-gate").hidden=Boolean(id);
    $("recommend-gate-title").textContent=state.status==="loading" ? "로그인 확인 중" : state.status==="unavailable" ? "로그인 상태를 확인하지 못했습니다" : "로그인이 필요합니다"; controls(); if(id) initialize(epoch);
  }
  $("recommend-form").addEventListener("submit",async event=>{
    event.preventDefault(); if(busy || !user || !profileReady) return;
    const ticket=epoch; busy=true; controls(); message("recommend-status","추천을 생성하고 있습니다."); $("recommend-results").replaceChildren(); $("recommend-summary").textContent=""; $("recommend-warnings").replaceChildren();
    try {
      const result=await api.apiRequest("/recommend/",{method:"POST",authenticated:true,timeoutMs:90000,body:{limit:Number($("recommend-limit").value),min_score:1,use_ai:$("recommend-ai").checked,source:$("recommend-source").value || null}});
      if(ticket!==epoch) return;
      cards($("recommend-results"),result.items); $("recommend-summary").textContent=`${result.message} 후보 ${result.candidate_count}건 · 제외 ${result.excluded_count}건 · 설명: ${result.explanation_source==="gemini" ? "Gemini 보완" : "조건 기반"}`;
      if(!result.items.length) $("recommend-results").replaceChildren(node("p","프로필 관심 분야를 보완하거나 수집된 공고를 확인해 주세요."));
      (result.warnings || []).forEach(text=>$("recommend-warnings").append(node("p",text,"small-text")));
      if(result.candidate_limit_reached) $("recommend-warnings").append(node("p","후보 상한 내에서 추천했습니다. 전체 공고를 평가한 결과는 아닙니다.","small-text"));
      message("recommend-status","추천 생성을 완료했습니다.");
      try { await history(1,ticket); } catch { if(ticket===epoch) message("recommend-status","추천 생성은 완료했지만 이력 조회에 실패했습니다. 이력을 새로고침하세요.",true); }
    } catch(error) { if(ticket===epoch) message("recommend-status",error.status===404 ? "프로필이 없습니다. AI 상담에서 정보를 먼저 저장하세요." : `${error.message} 이미 저장되었을 수 있으니 다시 생성하기 전에 이력을 새로고침하세요.`,true); }
    finally { if(ticket===epoch) { busy=false; controls(); } }
  });
  $("recommend-auth-retry").addEventListener("click",()=>api.refreshAuth());
  $("recommend-refresh").addEventListener("click",()=>refresh(1)); $("recommend-prev").addEventListener("click",()=>refresh(historyPage-1)); $("recommend-next").addEventListener("click",()=>refresh(historyPage+1));
  document.addEventListener("supporton:auth",event=>authChanged(event.detail)); authChanged(api.getAuthState());
})();
