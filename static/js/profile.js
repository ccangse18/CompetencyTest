/* 내 프로필의 선택 정보는 저장 전까지 화면에서만 편집한다. */
(() => {
  "use strict";if(document.body.dataset.page!=="profile")return;
  const api=window.SupportON,$=id=>document.getElementById(id),fields=window.ProfileFields;
  let user=null,epoch=0,busy=false,current=null,known=false,specs=[];
  const el=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;};
  function notice(text){$("profile-status").textContent=text;$("profile-status").hidden=!text;}
  function controls(){$("profile-fields").disabled=busy||!known;$("profile-reload").disabled=busy;$("profile-delete-confirm").disabled=busy||!current;$("profile-delete").disabled=busy||!current||!$("profile-delete-confirm").checked;}
  function render(){
    $("profile-inputs").replaceChildren();$("profile-confirm").checked=false;$("profile-delete-confirm").checked=false;
    Object.entries(fields.labels).forEach(([field,label])=>{
      const spec=specs.find(s=>s.field===field),wrap=el("div"),lab=el("label",label);lab.htmlFor=`profile-${field}`;wrap.append(lab);
      const select=spec?.type==="select";const input=el(select?"select":"input");input.id=`profile-${field}`;input.dataset.field=field;
      if(select){const blank=el("option","입력 없음 / 삭제");blank.value="";input.append(blank);spec.options.forEach(option=>{const n=el("option",option.label);n.value=option.value;input.append(n);});if(current?.[field] && !spec.options.some(option=>String(option.value)===String(current[field]))){const preserved=el("option",String(current[field]));preserved.value=String(current[field]);input.append(preserved);}}
      else if(spec?.type==="number"){input.type="number";input.min=spec.min;input.max=spec.max;input.step=1;}
      else if(field==="business_start_date")input.type="date";
      else{input.type="text";input.maxLength=field==="interests"||field==="receiving_supports"?1000:100;}
      input.value=Array.isArray(current?.[field])?current[field].join(", "):current?.[field]??"";wrap.append(input);
      if(field==="interests"||field==="receiving_supports")wrap.append(el("p","여러 항목은 쉼표로 구분합니다. 정확한 금액·민감한 신분·증빙은 입력하지 마세요."));
      if(spec?.help)wrap.append(el("p",spec.help));$("profile-inputs").append(wrap);
    });controls();
  }
  async function load(){if(busy||!user)return;const ticket=epoch;busy=true;known=false;controls();notice("프로필을 불러오고 있습니다.");try{const data=await api.apiRequest("/intake/me",{authenticated:true});if(ticket!==epoch)return;current=data.profile;specs=data.definitions;known=true;render();notice(current?"저장된 프로필을 불러왔습니다.":"프로필이 없습니다. 필요한 정보만 입력하거나 AI 상담을 시작하세요.");}catch(error){if(ticket===epoch)notice(error.message);}finally{if(ticket===epoch){busy=false;controls();}}}
  $("profile-edit").addEventListener("submit",async event=>{
    event.preventDefault();if(busy||!known||!$("profile-confirm").checked)return;const changes={};
    $("profile-inputs").querySelectorAll("[data-field]").forEach(input=>{const field=input.dataset.field,value=input.value.trim();let next=value||null;if(value&&(field==="interests"||field==="receiving_supports"))next=[...new Set(value.split(",").map(v=>v.trim()).filter(Boolean))];if(value&&["birth_year","household_size","children_count"].includes(field))next=Number(value);if(JSON.stringify(next)!==JSON.stringify(current?.[field]??null))changes[field]=next;});
    if(!Object.keys(changes).length){notice("변경한 정보가 없습니다.");return;}
    const ticket=epoch;busy=true;controls();try{const result=await api.apiRequest("/profile/me",{method:"PUT",authenticated:true,body:{profile_version:current?.updated_at??null,changes,confirm:true}});if(ticket!==epoch)return;current=result;render();notice("확인한 프로필 변경을 저장했습니다.");document.dispatchEvent(new CustomEvent("supporton:profile-changed"));}catch(error){if(ticket===epoch){notice(error.status===409?"다른 화면에서 프로필이 변경됐습니다. 다시 불러온 뒤 수정하세요.":error.message);if(!error.status||error.status>=500||error.status===409)known=false;}}finally{if(ticket===epoch){busy=false;controls();}}
  });
  $("profile-delete-confirm").addEventListener("change",controls);
  $("profile-delete").addEventListener("click",async()=>{if(busy||!current||!$("profile-delete-confirm").checked)return;const ticket=epoch;busy=true;controls();try{await api.apiRequest("/profile/me",{method:"DELETE",authenticated:true});if(ticket!==epoch)return;current=null;render();notice("프로필 전체를 삭제했습니다. 상담 기록은 별도로 삭제할 수 있습니다.");document.dispatchEvent(new CustomEvent("supporton:profile-changed"));}catch(error){if(ticket===epoch)notice(error.message);}finally{if(ticket===epoch){busy=false;controls();}}});
  $("profile-reload").addEventListener("click",load);$("profile-auth-retry").addEventListener("click",()=>api.refreshAuth());
  function auth(state){const id=state.status==="authenticated"?state.user.id:null;if(id&&id===user)return;epoch++;user=id;busy=false;current=null;known=false;specs=[];$("profile-inputs").replaceChildren();notice("");$("profile-workspace").hidden=!id;$("profile-gate").hidden=Boolean(id);$("profile-gate-title").textContent=state.status==="loading"?"로그인 확인 중":"로그인이 필요합니다";controls();if(id)load();}
  document.addEventListener("supporton:auth",event=>auth(event.detail));auth(api.getAuthState());
})();
