/* 공공 지원사업 조회는 로그인 없이 가능하며 관심 저장만 로그인이 필요하다. */
(() => {
  "use strict";
  if(document.body.dataset.page!=="programs") return;
  const $=id=>document.getElementById(id), api=window.SupportON;
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
  const query=new URLSearchParams(location.search); if(["bizinfo","welfare_central"].includes(query.get("source"))) $("program-source").value=query.get("source");
  $("program-keyword").value=(query.get("keyword") || "").slice(0,100);
  let page=1,total=0,busy=false,source=$("program-source").value,keyword=$("program-keyword").value;
  function controls(){ $("program-search-submit").disabled=busy; $("programs-prev").disabled=busy||page<=1; $("programs-next").disabled=busy||page*10>=total; }
  async function load(target=1){
    if(busy)return; busy=true; controls(); $("programs-list").replaceChildren(); $("programs-status").textContent="지원사업을 불러오고 있습니다.";
    try {
      const params=new URLSearchParams({page:target,page_size:10});if(source)params.set("source",source);if(keyword.trim())params.set("keyword",keyword.trim());
      const data=await api.apiRequest(`/support/?${params}`); page=target;total=data.total;$("programs-count").textContent=`전체 ${total}건 · ${page}페이지`;
      $("programs-status").textContent=total ? "수집된 공개 자료입니다. 최종 자격과 접수 여부는 공식 공고를 확인하세요." : "조건에 맞는 저장 자료가 없습니다. 검색어를 바꾸거나 다른 지원 종류를 선택하세요. 생활·복지 데이터 수집 전에는 결과가 없을 수 있습니다.";
      data.items.forEach(program=>{
        const card=el("article",null,"recommendation-card"),heading=el("h2"),link=el("a",program.title);
        if(!/^[0-9a-f-]{36}$/i.test(program.id))return;
        link.href=`/programs/${program.id}`;heading.append(link);card.append(heading,el("p",program.source==="welfare_central" ? "복지로 · 중앙부처 생활·복지" : "기업마당 · 창업·기업","small-text"),el("p",`${program.region || "지역 미확인"} · ${program.category || "분야 미확인"}`),el("p",`${program.start_date || "시작일 미확인"} ~ ${program.end_date || "마감일 미확인"}`));
        $("programs-list").append(card);window.SupportBookmarks.addButton(card,program.id);
      });
    }catch(error){$("programs-status").textContent=error.message;$("programs-count").textContent="";total=0;}
    finally{busy=false;controls();}
  }
  $("program-search").addEventListener("submit",event=>{event.preventDefault();if(busy)return;source=$("program-source").value;keyword=$("program-keyword").value;load(1);});
  $("programs-prev").addEventListener("click",()=>load(page-1));$("programs-next").addEventListener("click",()=>load(page+1));load();
})();
