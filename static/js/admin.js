/* 등록된 운영자의 작업 화면. 모든 실행 요청에서 서버가 UUID 권한을 다시 검증한다. */
(() => {
  "use strict";
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function integer(value,min,max) { const n=Number(value); if(!Number.isInteger(n)||n<min||n>max) throw Error(`건수와 페이지 범위를 확인하세요 (${min}~${max}).`); return n; }
  function syncRequest(source,limit,page,keyword) {
    const word=keyword.trim();
    if(source==="welfare_central") {
      if(word.length>100) throw Error("복지 검색어는 최대 100자입니다.");
      return {path:"/admin/welfare-programs/sync",body:{limit:integer(limit,1,20),page:integer(page,1,1000),keyword:word||null}};
    }
    if(source==="bizinfo") {
      if(word.length>200) throw Error("기업마당 태그는 최대 200자입니다.");
      return {path:"/admin/support-programs/sync",body:{limit:integer(limit,1,100),hashtags:word||null}};
    }
    throw Error("수집 종류를 확인하세요.");
  }
  function indexRequest(ids,force) {
    const selected=[...new Set(ids)];
    if(!selected.length||selected.length>10||selected.some(id=>!UUID.test(id))) throw Error("색인할 공고를 1~10개 선택하세요.");
    return {limit:selected.length,program_ids:selected,force:Boolean(force)};
  }
  if(typeof module!=="undefined" && module.exports) {module.exports={syncRequest,indexRequest};return;}
  if(document.body.dataset.page!=="admin") return;
  const $=id=>document.getElementById(id), api=window.SupportON;
  const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
  let user=null,epoch=0,busy=false,workspaceReady=false,page=1,total=0,selected=new Set(),source="welfare_central",keyword="",nextConditions=null;
  function notice(text,error=false) {if(!workspaceReady)return;$("admin-status").textContent=text;$("admin-status").className=error ? "notice notice-error":"notice";$("admin-status").hidden=!text;}
  function controls() {
    if(!workspaceReady)return;
    ["admin-sync-fields","admin-list-fields","admin-index-fields"].forEach(id=>$(id).disabled=busy||!user);
    $("admin-index-submit").disabled=busy||!selected.size||!user;
    $("admin-list-prev").disabled=busy||page<=1;$("admin-list-next").disabled=busy||page*10>=total;
    $("admin-welfare-next").disabled=busy;
    $("admin-programs").querySelectorAll("input").forEach(input=>input.disabled=busy);
    $("admin-selected-count").textContent=`선택 ${selected.size}건 / 최대 10건`;
    $("admin-workspace").setAttribute("aria-busy",String(busy));
  }
  function sourceChanged() {
    const welfare=$("admin-source").value==="welfare_central";
    $("admin-limit").max=welfare ? "20":"100";
    if(Number($("admin-limit").value)>Number($("admin-limit").max)) $("admin-limit").value="3";
    $("admin-welfare-page-wrap").hidden=!welfare;$("admin-welfare-page").required=welfare;
    $("admin-keyword").maxLength=welfare ? 100:200;
    $("admin-keyword-label").textContent=welfare ? "복지 검색어 (선택)":"기업마당 태그 (선택)";
    $("admin-keyword").placeholder=welfare ? "예: 다문화, 주거, 생계":"예: 서울,창업";
    $("admin-sync-help").textContent=welfare ? "복지 목록 1회와 서비스별 상세 API를 호출합니다. 한 번에 최대 20건이며 소량부터 확인하세요. 다음 페이지는 자동으로 수집하지 않습니다.":"기업마당 최신 목록을 최대 100건 수집합니다. 이 API는 페이지 입력 없이 태그와 건수로 요청합니다.";
  }
  function resultSummary(target,title,values) {
    const box=$(target); box.replaceChildren(node("h3",title));
    const list=node("dl",null,"program-facts");values.forEach(([label,value])=>list.append(node("dt",label),node("dd",String(value??0))));box.append(list);
    box.append(node("p",`화면에서 확인한 시각: ${new Date().toLocaleString("ko-KR")}`,"small-text"));
  }
  async function list(target,ticket) {
    selected.clear();$("admin-programs").replaceChildren();controls();$("admin-list-note").textContent="저장 자료를 조회하고 있습니다.";
    const params=new URLSearchParams({page:target,page_size:10});if(source)params.set("source",source);if(keyword)params.set("keyword",keyword);
    const data=await api.apiRequest(`/support/?${params}`);
    if(ticket!==epoch) return;
    page=target;total=data.total;$("admin-list-note").textContent=`전체 ${total}건 · ${page}페이지`;
    if(!data.items.length) $("admin-programs").append(node("p","저장된 자료가 없습니다. 수집 결과와 검색 조건을 확인하세요."));
    data.items.forEach(program=>{
      if(!UUID.test(program.id)) return;
      const card=node("article",null,"recommendation-card"),label=node("label",null,"checkbox-label"),input=node("input");input.type="checkbox";input.value=program.id;
      label.append(input,document.createTextNode(`${program.title} · 색인 선택`));
      const link=node("a","공고 상세 보기");link.href=`/programs/${program.id}`;
      card.append(label,node("p",program.source==="welfare_central"?"중앙부처 생활·복지":"기업마당 창업·기업","small-text"),link);
      input.addEventListener("change",()=>{if(input.checked){if(selected.size>=10){input.checked=false;notice("한 번에 최대 10개만 선택할 수 있습니다.",true);return;}selected.add(program.id);}else selected.delete(program.id);controls();});
      $("admin-programs").append(card);
    });
  }
  async function refresh(target=1) {
    if(busy||!user)return;const ticket=epoch;busy=true;controls();
    try{await list(target,ticket);}catch(error){if(ticket===epoch){$("admin-list-note").textContent="목록 조회 실패";notice(error.message,true);}}
    finally{if(ticket===epoch){busy=false;controls();}}
  }
  function reportError(error) {
    if(error.status===403) {
      authChanged({status:"authenticated",user:{id:user,is_admin:false}});
      api.refreshAuth();
    } else notice(error.message,true);
  }
  function setupWorkspace() {
  $("admin-sync-form").addEventListener("submit",async event=>{
    event.preventDefault();if(busy||!user)return;
    let request;try{request=syncRequest($("admin-source").value,$("admin-limit").value,$("admin-welfare-page").value,$("admin-keyword").value);}catch(error){notice(error.message,true);return;}
    const ticket=epoch,kind=$("admin-source").value;busy=true;controls();$("admin-sync-result").replaceChildren();nextConditions=null;$("admin-welfare-next").hidden=true;notice("수집 중입니다. 상세 조회 때문에 시간이 걸릴 수 있습니다. 같은 작업을 다시 누르지 않아도 됩니다.");
    try{
      const data=await api.apiRequest(request.path,{method:"POST",body:request.body,authenticated:true,timeoutMs:600000});
      if(ticket!==epoch)return;
      const values=[["조회 건수",data.received_count],["저장·갱신 건수",data.saved_count],["건너뛴 건수",data.skipped_count],["응답 내 중복",data.duplicate_count]];
      if(kind==="welfare_central")values.push(["상세 실패 건수",data.detail_failed_count],["검색 전체 건수",data.total_count],["이번 목록 페이지",data.page]);
      resultSummary("admin-sync-result","수집 결과",values);
      (data.warnings||[]).forEach(text=>$("admin-sync-result").append(node("p",text,"notice")));
      if(kind==="welfare_central" && data.has_more){nextConditions={...request.body,page:request.body.page+1};$("admin-welfare-next").hidden=false;$("admin-sync-result").append(node("p","다음 페이지가 있습니다. 조건을 넣고 수집 실행을 누르세요."));}
      notice(data.detail_failed_count ? "일부 상세 조회가 실패했습니다. 성공한 자료는 저장했습니다. 결과를 확인하세요.":"수집 결과를 확인했습니다. AI 상담에 쓸 자료를 아래에서 선택해 색인하세요.");
      source=kind;keyword="";$("admin-list-source").value=kind;$("admin-list-keyword").value="";
      try{await list(1,ticket);}catch{if(ticket===epoch)notice("수집 응답은 받았지만 목록을 조회하지 못했습니다. 저장 자료 조회로 확인하세요.",true);}
    }catch(error){if(ticket===epoch)reportError(error);}
    finally{if(ticket===epoch){busy=false;controls();}}
  });
  $("admin-index-form").addEventListener("submit",async event=>{
    event.preventDefault();if(busy||!user)return;
    let body;try{body=indexRequest([...selected],$("admin-force").checked);}catch(error){notice(error.message,true);return;}
    const ticket=epoch;busy=true;controls();$("admin-index-result").replaceChildren();notice("선택한 문서의 AI 검색 색인을 준비하고 있습니다.");
    try{
      const data=await api.apiRequest("/admin/support-documents/index",{method:"POST",body,authenticated:true,timeoutMs:600000});if(ticket!==epoch)return;
      resultSummary("admin-index-result","AI 검색 색인 결과",[["색인한 공고",data.indexed_programs],["문서 조각",data.indexed_chunks],["변경 없어 건너뜀",data.skipped_programs],["길이 상한 적용 공고",data.truncated_programs],["실패 공고",data.failed_programs.length]]);
      data.failed_programs.forEach(failure=>$("admin-index-result").append(node("p",`실패 공고 ID: ${failure.program_id} · 코드: ${failure.code}`,"small-text")));
      notice(data.failed_programs.length ? "일부 문서 색인에 실패했습니다. 결과를 확인하고 실패한 공고만 다시 선택하세요.":"색인 결과를 확인했습니다. AI 상담에서 관련 지원을 질문해 보세요.");
    }catch(error){if(ticket===epoch)reportError(error);}
    finally{if(ticket===epoch){busy=false;controls();}}
  });
  $("admin-list-form").addEventListener("submit",event=>{event.preventDefault();if(busy)return;source=$("admin-list-source").value;keyword=$("admin-list-keyword").value.trim();refresh(1);});
  $("admin-list-prev").addEventListener("click",()=>refresh(page-1));$("admin-list-next").addEventListener("click",()=>refresh(page+1));
  $("admin-source").addEventListener("change",sourceChanged);
  $("admin-welfare-next").addEventListener("click",()=>{if(!nextConditions||busy)return;$("admin-source").value="welfare_central";sourceChanged();$("admin-limit").value=nextConditions.limit;$("admin-welfare-page").value=nextConditions.page;$("admin-keyword").value=nextConditions.keyword||"";notice("다음 페이지 조건을 넣었습니다. 조건을 확인하고 수집 실행을 누르세요.");$("admin-welfare-page").focus();});

  }
  async function authChanged(state){
    const id=state.status==="authenticated" && state.user.is_admin===true ? state.user.id:null;
    if(id && id===user && workspaceReady)return;
    const ticket=++epoch;user=id;workspaceReady=false;busy=false;selected.clear();page=1;total=0;nextConditions=null;
    $("admin-workspace").replaceChildren();$("admin-workspace").hidden=true;$("admin-gate").hidden=false;
    const denied=state.status==="authenticated" && !id;
    $("admin-gate-title").textContent=denied ? "운영자 권한이 없습니다" : state.status==="loading" || id ? "운영자 권한 확인 중" : state.status==="unavailable" ? "로그인 상태를 확인하지 못했습니다" : "로그인이 필요합니다";
    $("admin-gate-message").textContent=denied ? "서버에 등록된 운영자 계정으로 로그인해야 사용할 수 있습니다." : "서버에 운영자로 등록된 계정으로 로그인하세요.";
    $("admin-login-link").hidden=Boolean(state.user);$("admin-auth-retry").hidden=Boolean(id);
    if(!id)return;
    try {
      // 고정 HTML 폼도 서버의 운영자 검증을 통과한 요청에만 받는다.
      const content=await api.apiRequest("/admin/workspace",{authenticated:true});
      if(ticket!==epoch)return;
      const parsed=new DOMParser().parseFromString(content.html,"text/html");
      $("admin-workspace").replaceChildren(...parsed.body.childNodes);
      workspaceReady=true;source="welfare_central";keyword="";sourceChanged();setupWorkspace();
      $("admin-workspace").hidden=false;$("admin-gate").hidden=true;controls();refresh();
    } catch(error) {
      if(ticket!==epoch)return;
      user=null;$("admin-gate-title").textContent=error.status===403 ? "운영자 권한이 없습니다" : "운영자 화면을 불러오지 못했습니다";
      $("admin-gate-message").textContent=error.message;$("admin-auth-retry").hidden=false;
    }
  }
  $("admin-auth-retry").addEventListener("click",()=>api.refreshAuth());
  window.addEventListener("pagehide",()=>{epoch++;user=null;workspaceReady=false;$("admin-workspace").replaceChildren();$("admin-workspace").hidden=true;});
  window.addEventListener("pageshow",event=>{if(event.persisted)authChanged(api.getAuthState());});
  document.addEventListener("supporton:auth",event=>authChanged(event.detail));authChanged(api.getAuthState());
})();
