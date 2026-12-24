/* 질문 답변은 검토 요청 전까지 이 탭 메모리에만 존재한다. */
(() => {
  "use strict";
  const labels={interests:"관심 지원 분야",region:"지역",birth_year:"출생연도",occupation:"직업",business_status:"사업자 상태",business_type:"업종",business_start_date:"개업일",household_size:"가구원 수",children_count:"부양 자녀 수",housing_type:"주거 형태",household_income_band:"가구 월소득 범위",asset_band:"가구 재산 범위",receiving_supports:"받고 있는 지원"};
  const values={under_100:"월 100만원 미만","100_200":"월 100만~200만원 미만","200_300":"월 200만~300만원 미만","300_500":"월 300만~500만원 미만",over_500:"월 500만원 이상",under_5000:"5천만원 미만","5000_10000":"5천만~1억원 미만","10000_30000":"1억~3억원 미만",over_30000:"3억원 이상"};
  function format(field,value){return value==null || value==="" ? "입력 없음" : Array.isArray(value)?value.join(", ")||"입력 없음":values[value]||String(value);}
  const preferConversation = profile => profile !== null && profile !== undefined;
  function remaining(defs,profile,answers,skipped){const merged={...(profile||{}),...answers};const business=(merged.interests||[]).some(v=>/창업|사업/.test(v));return defs.filter(spec=>!skipped.has(spec.field) && (profile?.[spec.field]==null || profile?.[spec.field]==="" || Array.isArray(profile?.[spec.field])&&!profile[spec.field].length) && (!spec.business_only||business));}
  if(typeof module!=="undefined" && module.exports){module.exports={labels,format,remaining,preferConversation};return;}
  window.ProfileFields=Object.freeze({labels,format});
  if(!document.getElementById("intake-content"))return;
  const api=window.SupportON,$=id=>document.getElementById(id);
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
  let user=null,epoch=0,data=null,answers={},skipped=new Set(),position=0,busy=false,reviewing=false,paused=false;
  const box=$("intake-content");
  function button(parent,text,action,cls="button button-secondary"){const b=el("button",text,cls);b.type="button";b.disabled=busy;b.addEventListener("click",action);parent.append(b);return b;}
  function render(){
    box.replaceChildren();if(!user)return;
    $("intake-title").textContent=paused ? "저장된 정보로 상담하기" : "필요한 지원을 함께 찾아볼게요";
    if(!data){box.append(el("p",busy?"질문을 준비하고 있습니다.":"질문을 불러오지 못했습니다."));if(!busy)button(box,"질문 다시 불러오기",load);return;}
    if(paused){
      box.append(el("p",data.profile ? "저장된 프로필을 참고해 상담합니다. 궁금한 지원을 말씀해 주세요. 필요한 정보가 부족하면 대화 중 한 가지씩 여쭤보고, 새 정보는 변경안을 승인한 경우에만 저장합니다." : "원하는 지원을 편하게 말씀해 주세요. 새 정보는 변경안을 확인한 뒤 저장할 수 있습니다."));
      const examples=(data.profile?.interests||[]).slice(0,3);
      examples.forEach(topic=>button(box,`${topic} 지원 상담하기`,()=>{const input=$("chat-message");input.value=`${topic} 지원 중 제 상황에 맞는 정보를 알고 싶어요.`;input.dispatchEvent(new Event("input"));window.ChatModal?.open();input.focus();}));
      button(box,"대화 입력하기",()=>{window.ChatModal?.open();$("chat-message").focus();},"button button-primary");
      button(box,"선택 문답으로 정보 보완하기",()=>{paused=false;position=0;render();});return;
    }
    const specs=remaining(data.definitions,data.profile,answers,skipped);
    position=Math.max(0,Math.min(position,specs.length));
    box.append(el("p","정확한 금액·주민번호·계좌번호는 입력하지 마세요. 응답은 선택 사항입니다. 검토 요청 시 상담 기록에 저장되고, 항목 승인 후에만 프로필에 반영됩니다.","small-text"));
    if(reviewing || position>=specs.length){
      box.append(el("h3","답변을 확인해 주세요"));
      const list=el("dl",null,"program-facts");Object.entries(answers).forEach(([field,value])=>list.append(el("dt",labels[field]),el("dd",format(field,value))));box.append(list);
      if(!Object.keys(answers).length){box.append(el("p","새로 입력한 답변이 없습니다. 대화를 시작하거나 저장된 프로필로 추천받을 수 있습니다."));}
      else{
        const lab=el("label",null,"checkbox-label"),ack=el("input");ack.type="checkbox";lab.append(ack,document.createTextNode("선택한 답변의 상담 기록 저장과 변경안 생성을 확인했습니다"));box.append(lab);
        const b=button(box,"이 답변으로 변경안 만들기",async()=>{
          if(busy||!ack.checked)return;const ticket=epoch;busy=true;render();
          try{const result=await api.apiRequest("/intake/review",{method:"POST",authenticated:true,body:{profile_version:data.profile_version,answers,confirm_review:true}});if(ticket!==epoch)return;document.dispatchEvent(new CustomEvent("supporton:intake-review",{detail:result}));answers={};skipped.clear();paused=true;reviewing=false;}
          catch(error){if(ticket===epoch){box.append(el("p",error.status===409?"프로필이 바뀌었습니다. 질문을 다시 불러온 뒤 입력해 주세요.":error.message,"notice notice-error"));if(error.status===409)button(box,"최신 정보로 다시 시작",load);}}
          finally{if(ticket===epoch){busy=false;if(paused)render();else box.querySelectorAll("button").forEach(n=>n.disabled=false);}}
        },"button button-primary");b.disabled=true;ack.addEventListener("change",()=>{b.disabled=!ack.checked||busy;});
      }
      button(box,"답변 수정하기",()=>{reviewing=false;position=0;render();});button(box,"지금은 대화할게요",()=>{paused=true;render();});return;
    }
    const spec=specs[position];box.append(el("p",`질문 ${position+1} / ${specs.length}`,"small-text"),el("h3",spec.question),el("p",spec.help,"field-help"));
    const form=el("form"),label=el("label","답변");label.htmlFor="intake-answer";form.append(label);let read;
    if(spec.type==="multi"){
      const group=el("div");group.id="intake-answer";group.setAttribute("role","group");group.setAttribute("aria-label","답변 선택");const inputs=[];
      spec.options.forEach(option=>{const lab=el("label",null,"checkbox-label"),input=el("input");input.type="checkbox";input.value=option.value;input.checked=(answers[spec.field]||[]).includes(option.value);lab.append(input,document.createTextNode(option.label));group.append(lab);inputs.push(input);});form.append(group);read=()=>inputs.filter(n=>n.checked).map(n=>n.value);
    }else{
      const input=el(spec.type==="number"?"input":"select");input.id="intake-answer";input.required=true;
      if(spec.type==="number"){input.type="number";input.min=spec.min;input.max=spec.max;input.step=1;input.value=answers[spec.field]??"";}else{const blank=el("option","선택하세요");blank.value="";input.append(blank);spec.options.forEach(option=>{const n=el("option",option.label);n.value=option.value;input.append(n);});input.value=answers[spec.field]??"";}
      form.append(input);read=()=>spec.type==="number"?Number(input.value):input.value;
    }
    const next=el("button","답변하고 다음","button button-primary");next.type="submit";form.append(next);
    form.addEventListener("submit",event=>{event.preventDefault();const value=read();if(Array.isArray(value)&&!value.length)return;if(spec.field==="receiving_supports"&&value.includes("없음")&&value.length>1){box.append(el("p","받는 지원이 없으면 없음만 선택하세요.","notice notice-error"));return;}const household=answers.household_size??data.profile?.household_size;if(spec.field==="children_count"&&household!=null&&value>=household){box.append(el("p","자녀 수는 본인을 포함한 가구원 수보다 적어야 합니다.","notice notice-error"));return;}answers[spec.field]=value;position++;render();});box.append(form);
    const row=el("div",null,"button-row");if(position>0)button(row,"이전 질문",()=>{position--;render();});button(row,"모르겠어요·건너뛰기",()=>{delete answers[spec.field];skipped.add(spec.field);render();});button(row,"지금까지 답변 확인",()=>{reviewing=true;render();});button(row,"자유롭게 대화하기",()=>{paused=true;render();});box.append(row);
  }
  async function load(){if(!user)return;const ticket=++epoch;busy=true;data=null;answers={};skipped.clear();position=0;reviewing=false;paused=false;render();try{const result=await api.apiRequest("/intake/me",{authenticated:true});if(ticket===epoch){data=result;paused=preferConversation(result.profile);}}catch{}finally{if(ticket===epoch){busy=false;render();}}}
  function auth(state){const id=state.status==="authenticated"?state.user.id:null;if(id&&id===user)return;epoch++;user=id;data=null;answers={};skipped.clear();paused=false;busy=false;render();if(id && (document.body.dataset.page === "chat" || window.ChatModal?.isOpen()))load();}
  document.addEventListener("supporton:auth",event=>auth(event.detail));document.addEventListener("supporton:profile-saved",()=>load());document.addEventListener("supporton:chat-open",()=>{if(user&&!data&&!busy)load();});document.addEventListener("supporton:profile-changed",()=>{data=null;if((document.body.dataset.page === "chat" || window.ChatModal?.isOpen()))load();});auth(api.getAuthState());
})();
