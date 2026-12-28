/* 모바일은 접이식 메뉴를 쓰되 JavaScript가 없으면 기존 링크를 그대로 보여준다. */
(() => {
  const toggle=document.getElementById('nav-toggle');
  const nav=document.getElementById('primary-navigation');
  if(!toggle || !nav)return;
  const mobile=window.matchMedia('(max-width: 800px)');
  document.body.classList.add('nav-enhanced');toggle.hidden=false;
  function close(returnFocus=false){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');if(returnFocus)toggle.focus();}
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';nav.classList.toggle('is-open',!open);toggle.setAttribute('aria-expanded',String(!open));});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close(true);}});
  document.addEventListener('click',event=>{if(mobile.matches&&!nav.contains(event.target)&&!toggle.contains(event.target))close();});
  nav.addEventListener('click',event=>{if(event.target.closest('a'))close();});
  if(mobile.addEventListener)mobile.addEventListener('change',()=>close());
  else mobile.addListener(()=>close());
})();
