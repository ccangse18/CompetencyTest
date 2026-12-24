/* 상담 내용은 메모리와 화면에만 두고, 로그아웃하면 즉시 비운다. */
(() => {
  "use strict";
  const LABELS = typeof window !== "undefined" && window.ProfileFields ? window.ProfileFields.labels : {birth_year:"출생연도",region:"지역",occupation:"직업",business_status:"사업자 상태",business_type:"업종",business_start_date:"개업일",interests:"관심 분야",household_size:"가구원 수",children_count:"부양 자녀 수",housing_type:"주거 형태",household_income_band:"가구 월소득 범위",asset_band:"가구 재산 범위",receiving_supports:"받고 있는 지원"};
  const valueText = value => value == null || value === "" ? "입력 없음" : Array.isArray(value) ? value.join(", ") || "입력 없음" : String(value);
  const fieldValue = (field,value) => typeof window !== "undefined" && window.ProfileFields ? window.ProfileFields.format(field,value) : valueText(value);

  function safeUrl(value) {
    try { const url = new URL(value); return typeof value === "string" && !/\s/.test(value) && ["http:","https:"].includes(url.protocol) && !url.username && !url.password ? url.href : null; } catch { return null; }
  }
  // Date는 마이크로초를 버리므로 문자열로 정규화해 동시 수정 여부를 비교한다.
  function version(value) { return value == null ? null : String(value).replace(/\+00:00$/, "Z").replace(/(\.\d*?)0+Z$/, "$1Z").replace(/\.Z$/, "Z"); }
  function proposalState(proposal, profile, known, uncertain = false) {
    if (proposal?.status === "applied") return "applied";
    if (uncertain) return "uncertain";
    return known && version(proposal?.profile_version) !== version(profile?.updated_at) ? "stale" : "pending";
  }
  function confirmation(proposal, fields, acknowledged, recommendations) {
    const selected = [...new Set(fields)];
    if (!acknowledged || !selected.length || selected.some(field => !Object.hasOwn(LABELS, field) || !proposal.changes.some(change => change.field === field))) throw new Error("저장할 항목을 선택하고 내용 확인에 동의해 주세요.");
    return {confirm:true,fields:selected,run_recommendations:Boolean(recommendations),recommendation_limit:5};
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = {safeUrl,version,proposalState,confirmation,valueText}; return; }
  if (!document.getElementById("chat-form")) return;
  const api = window.SupportON;
  const $ = id => document.getElementById(id);
  let epoch = 0, userId = null, profile = null, known = false, rows = [], page = 1, total = 0, busy = false;
  const uncertain = new Set();
  // 전송 중에도 본인 질문을 표시하고, 실패하면 입력 내용을 남긴다.
  let pendingMessage = null;
  function element(tag, text, className) { const node = document.createElement(tag); if (text != null) node.textContent = text; if (className) node.className = className; return node; }
  function notice(text, error = false) { for (const id of ["chat-status", "chat-modal-status"]) { const node=$(id); if(!node)continue; node.textContent=text; node.className=error ? "notice notice-error" : "notice"; node.hidden=!text; } }
  function controls() {
    $("chat-form").querySelectorAll("textarea,input,button").forEach(node => { node.disabled = busy || page !== 1 || !userId; });
    $("chat-send").textContent = busy ? "처리 중…" : "상담 보내기";
    $("history-refresh").disabled = busy;
    $("history-prev").disabled = busy || page <= 1;
    $("history-next").disabled = busy || page * 10 >= total;
    $("older-history-note").hidden = page === 1;
  }
  function renderProfile() {
    $("profile-summary").replaceChildren();
    $("profile-summary-note").textContent = !known ? "프로필을 확인하지 못했습니다. 새로고침해 주세요." : profile ? "승인한 정보로 추천을 돕습니다." : "아직 프로필이 없습니다. 상담으로 시작할 수 있습니다.";
    if (profile) Object.entries(LABELS).forEach(([field,label]) => $("profile-summary").append(element("dt",label),element("dd",fieldValue(field,profile[field]))));
  }
  function link(parent, title, url) { const safe = safeUrl(url); const node = element(safe ? "a" : "span", title); if (safe) { node.href = safe; node.target = "_blank"; node.rel = "noopener noreferrer"; } parent.append(node); }
  function checkbox(parent, text) { const label = element("label",null,"checkbox-label"); const input = element("input"); input.type = "checkbox"; label.append(input,document.createTextNode(text)); parent.append(label); return input; }
  function renderRecommendations(parent, result) {
    parent.append(element("h4","맞춤 추천 결과"));
    const recs = result.recommendations;
    if (recs) {
      if (!recs.items.length) parent.append(element("p",recs.message || "조건에 맞는 추천이 없습니다."));
      recs.items.forEach(item => { const card = element("div",null,"recommendation-card"); if (/^[\da-f-]{36}$/i.test(item.program_id)) { const detail = element("a",item.program?.title || "지원사업 상세"); detail.href = `/programs/${item.program_id}`; card.append(detail); } else card.append(element("span",item.program?.title || "지원사업")); card.append(element("p",`관련도 ${item.match_score}점 · 선정 확률이 아닙니다.`),element("p",item.reason)); if (item.program) window.SupportBookmarks.addButton(card,item.program_id); parent.append(card); });
      (recs.warnings || []).forEach(text => parent.append(element("p",text,"small-text")));
    }
    (result.warnings || []).forEach(text => parent.append(element("p",text,"notice")));
  }
  function renderProposal(parent, row) {
    const proposal = row.profile_proposal;
    if (!proposal?.changes?.length) return;
    const box = element("section",null,"change-card"); box.append(element("h3","프로필 변경안"),element("p","저장할 항목을 선택하세요. 일부 항목만 저장해도 이 변경안의 승인은 종료됩니다.","small-text"));
    const state = row.stale ? "stale" : proposalState(proposal,profile,known,uncertain.has(row.id));
    const selections = [];
    proposal.changes.forEach(change => {
      const item = element("div",null,"change-row");
      const input = checkbox(item,LABELS[change.field] || change.field); input.disabled = state !== "pending" || busy || !known; selections.push([change.field,input]);
      item.append(element("p",`${fieldValue(change.field,change.previous_value)} → ${fieldValue(change.field,change.proposed_value)}`,"change-values"),element("p",`대화 근거: ${change.evidence}`,"change-evidence")); box.append(item);
    });
    if (state !== "pending") {
      box.append(element("p",state === "applied" ? `저장 완료: ${(proposal.applied_fields || []).map(field => LABELS[field]).join(", ")}` : state === "stale" ? "프로필이 변경된 이전 변경안입니다. 새 상담으로 다시 확인해 주세요." : "저장 결과 확인이 필요합니다. 상담 기록을 새로고침해 주세요.","proposal-status"));
    } else {
      const agree = checkbox(box,"선택한 변경 내용을 확인했고 저장에 동의합니다");
      const recommend = checkbox(box,"저장 후 맞춤 추천도 받기");
      const button = element("button","선택한 정보 저장","button button-primary"); button.type = "button";
      const update = () => { button.disabled = busy || !known || !agree.checked || !selections.some(([,input]) => input.checked); };
      box.addEventListener("change",update); update(); box.append(button);
      button.addEventListener("click", async () => {
        if (busy || !/^[\da-f-]{36}$/i.test(row.id)) return;
        const body = confirmation(proposal,selections.filter(([,input]) => input.checked).map(([field]) => field),agree.checked,recommend.checked);
        const ticket = epoch; busy = true; controls(); box.querySelectorAll("input,button").forEach(node => { node.disabled = true; });
        try {
          const result = await api.apiRequest(`/chat/${row.id}/profile/confirm`,{method:"POST",body,authenticated:true,timeoutMs:90000});
          if (ticket !== epoch) return;
          profile = result.profile; known = true; row.profile_proposal = {...proposal,status:"applied",applied_fields:result.applied_fields}; row.result = result;
          notice(result.message); renderProfile();
          document.dispatchEvent(new CustomEvent("supporton:profile-saved"));
        } catch (error) {
          if (ticket !== epoch) return;
          if (error.status === 409) row.stale = true;
          if (!error.status || error.status >= 500) uncertain.add(row.id);
          notice(`${error.message} 저장 결과가 불확실하면 기록을 새로고침해 주세요.`,true);
        } finally { if (ticket === epoch) { busy = false; render(); } }
      });
    }
    if (row.result && (row.result.recommendations || row.result.warnings?.length)) renderRecommendations(box,row.result);
    parent.append(box);
  }
  function renderModal(scroll = false) {
    const feed = $("chat-modal-conversation"); if (!feed) return;
    feed.replaceChildren();
    const messages = rows.slice().reverse();
    if (pendingMessage) messages.push({question:pendingMessage.text,answer:pendingMessage.failed ? "응답을 확인하지 못했습니다. 저장되었을 수 있으니 기록을 새로고침한 뒤 다시 보내세요." : "답변을 준비하고 있습니다…"});
    $("chat-modal-empty").hidden = messages.length > 0;
    messages.forEach(row => {
      const card=element("article",null,"modal-chat-record");
      card.append(element("h3","나","message-author"),element("p",row.question,"message-text user-message"),element("h3","지원ON AI","message-author"),element("p",row.answer,"message-text"));
      (row.follow_up_questions || []).forEach(question=>card.append(element("p",question,"small-text")));
      if(row.sources?.length){const details=element("details");details.append(element("summary","공고 근거 보기"));row.sources.forEach(source=>{const item=element("div");link(item,source.title,source.source_url);item.append(element("blockquote",source.quote));details.append(item);});card.append(details);}
      if(row.profile_proposal?.changes?.length){const note=element("a","프로필 변경안은 AI 상담 페이지에서 확인·승인하세요.");note.href="/chat";card.append(note);}
      feed.append(card);
    });
    if(scroll) feed.scrollTop=feed.scrollHeight;
  }
  function render() {
    renderModal();
    const feed = $("chat-conversation"), history = $("chat-history-list"); feed.replaceChildren(); history.replaceChildren();
    $("chat-empty").hidden = rows.length > 0;
    rows.slice().reverse().forEach(row => {
      const card = element("article",null,"chat-record"); card.tabIndex = -1;
      card.append(element("h3","나","message-author"),element("p",row.question,"message-text user-message"),element("h3","지원ON AI","message-author"),element("p",row.answer,"message-text"));
      if (row.rag_status) card.append(element("p",{matched:"공고 근거 확인됨",disabled:"공고 검색 끔",no_match:"검색 근거 없음",unverified:"근거 검증 미완료",unavailable:"검색 일시 중단"}[row.rag_status],"chat-badge"));
      (row.follow_up_questions || []).forEach(question => card.append(element("p",question,"small-text")));
      if (row.sources?.length) {
        const details = element("details",null,"source-list"); details.append(element("summary",`공고 근거 ${row.sources.length}건 보기`));
        row.sources.forEach(source => { const item = element("div"); link(item,source.title,source.source_url); item.append(element("blockquote",source.quote)); details.append(item); }); card.append(details);
      }
      if (row.warnings?.length) { const details = element("details"); details.append(element("summary","안내 사항")); row.warnings.forEach(text => details.append(element("p",text))); card.append(details); }
      renderProposal(card,row);
      const erase = element("details");erase.append(element("summary","이 상담 기록 삭제"));
      const confirmDelete = checkbox(erase,"이 기록과 저장된 변경안 삭제를 확인합니다. 승인한 프로필은 남습니다");
      const deleteButton = element("button","상담 기록 삭제","button button-small button-secondary");deleteButton.type="button";deleteButton.disabled=true;
      confirmDelete.addEventListener("change",()=>{deleteButton.disabled=busy||!confirmDelete.checked;});erase.append(deleteButton);
      deleteButton.addEventListener("click",async()=>{
        if(busy||!confirmDelete.checked)return;const ticket=epoch;busy=true;deleteButton.disabled=true;controls();
        try{await api.apiRequest(`/chat/${row.id}`,{method:"DELETE",authenticated:true});if(ticket!==epoch)return;rows=rows.filter(item=>item.id!==row.id);total=Math.max(0,total-1);notice("상담 기록을 삭제했습니다. 승인한 프로필 정보는 유지됩니다.");}
        catch(error){if(ticket===epoch)notice(error.message,true);}
        finally{if(ticket===epoch){busy=false;render();}}
      });
      card.append(erase);feed.append(card);
    });
    rows.forEach((row,index) => { const li = element("li"); const button = element("button",row.question,"history-item"); button.type="button"; button.addEventListener("click",() => { const card = feed.children[rows.length-1-index]; card.scrollIntoView({block:"start"}); card.focus({preventScroll:true}); }); li.append(button); history.append(li); });
    $("history-note").textContent = `전체 ${total}건 · ${page}페이지`; controls();
  }
  async function load(target = 1) {
    if (busy || !userId) return;
    const ticket = epoch; busy = true; controls(); notice("상담 기록을 불러오고 있습니다.");
    try {
      const [profileResult,historyResult] = await Promise.allSettled([api.apiRequest("/profile/me",{authenticated:true}),api.apiRequest(`/chat/me?page=${target}&page_size=10`,{authenticated:true})]);
      if (ticket !== epoch) return;
      known = profileResult.status === "fulfilled" || profileResult.reason?.status === 404;
      profile = profileResult.status === "fulfilled" ? profileResult.value : null; renderProfile();
      if (historyResult.status === "rejected") throw historyResult.reason;
      pendingMessage = null; rows = historyResult.value.items; page = target; total = historyResult.value.total; uncertain.clear(); notice(known ? "" : "프로필을 확인하지 못했습니다. 변경안 저장은 확인 후 가능합니다.",!known);
    } catch (error) { if (ticket === epoch) notice(error.message,true); }
    finally { if (ticket === epoch) { busy = false; render(); } }
  }
  function authChanged(state) {
    const nextId = state.status === "authenticated" ? state.user.id : null;
    if (nextId === userId && nextId) return;
    epoch++; pendingMessage = null; userId = nextId; rows = []; profile = null; known = false; busy = false; page = 1; total = 0; uncertain.clear();
    $("chat-message").value = ""; $("chat-character-count").textContent = "0 / 2000"; notice(""); renderProfile(); render();
    $("chat-workspace").hidden = !nextId; $("chat-auth-gate").hidden = Boolean(nextId);
    $("chat-gate-title").textContent = state.status === "loading" ? "로그인 확인 중" : state.status === "unavailable" ? "로그인 상태를 확인하지 못했습니다" : "로그인이 필요합니다";
    if (nextId && (document.body.dataset.page === "chat" || window.ChatModal?.isOpen())) load();
  }
  $("chat-form").addEventListener("submit",async event => {
    event.preventDefault(); const message = $("chat-message").value.trim(); if (busy || page !== 1 || !userId || !message) return;
    const ticket = epoch; pendingMessage = {text:message,failed:false}; busy = true; controls(); notice("AI 답변을 준비하고 있습니다."); render(); renderModal(true);
    try {
      const result = await api.apiRequest("/chat/",{method:"POST",body:{message,use_rag:$("chat-use-rag").checked},authenticated:true,timeoutMs:90000});
      if (ticket !== epoch) return;
      pendingMessage = null; rows.unshift({...result,id:result.chat_id,question:message}); total++; rows = rows.slice(0,10); $("chat-message").value = ""; $("chat-character-count").textContent = "0 / 2000"; notice("답변을 받았습니다. 변경안이 있으면 내용을 확인하세요.");
    } catch (error) { if (ticket === epoch) { pendingMessage = {text:message,failed:true}; notice(`${error.message} 이미 저장되었을 수 있으니 다시 보내기 전에 기록을 새로고침해 주세요.`,true); } }
    finally { if (ticket === epoch) { busy = false; render(); renderModal(true); } }
  });
  $("chat-message").addEventListener("input",() => { $("chat-character-count").textContent = `${$("chat-message").value.length} / 2000`; });
  $("history-refresh").addEventListener("click",() => load(page));
  $("history-prev").addEventListener("click",() => load(page-1)); $("history-next").addEventListener("click",() => load(page+1)); $("return-latest").addEventListener("click",() => load(1));
  $("chat-auth-retry").addEventListener("click",() => api.refreshAuth());
  document.querySelectorAll("[data-chat-prompt]").forEach(button => button.addEventListener("click",() => { $("chat-message").value = button.dataset.chatPrompt; $("chat-message").dispatchEvent(new Event("input")); window.ChatModal?.open(); $("chat-message").focus(); }));
  document.addEventListener("supporton:chat-open",()=>{if(userId&&!busy)load(page);});
  document.addEventListener("supporton:profile-changed",()=>{if(userId&&!busy&&(document.body.dataset.page === "chat" || window.ChatModal?.isOpen()))load(page);});
  document.addEventListener("supporton:intake-review",event=>{
    if(!userId)return;const result=event.detail;
    rows.unshift({...result,id:result.chat_id,question:"질문형 상담 답변 검토"});rows=rows.slice(0,10);page=1;total++;notice("답변 검토 기록을 만들었습니다. 상담 페이지의 변경안에서 저장할 항목을 선택하고 승인하세요.");render();
  });
  document.addEventListener("supporton:auth",event => authChanged(event.detail)); authChanged(api.getAuthState());
})();
