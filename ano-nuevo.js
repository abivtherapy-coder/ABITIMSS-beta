(() => {
  const A = window.ABITIMSS_DIC || {};
  const v = document.getElementById('intro-video');
  const p = document.getElementById('intro-poster');
  if(v&&A.final)v.src=A.final;
  if(p)p.remove();
  const season = document.getElementById('portal-theme');
  if (season) season.textContent = '🎆 ¡Feliz Año Nuevo!';
  const sleep = document.querySelector('.home-sleep-scene');
  if (sleep && A.sleep) sleep.src = A.sleep;
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister()));
})();
document.body.classList.add('abitimss-listo');
(() => {
  const v=document.getElementById('intro-video'), p=document.getElementById('intro-poster'),
        form=document.getElementById('intro-name-form'), gate=document.getElementById('nickname-gate');
  if(form)form.hidden=false;
  const showPortal=()=>{ if(v)v.hidden=true; if(p)p.hidden=false; if(form)form.hidden=false; };
  if (v) { v.addEventListener('ended',showPortal);  }
  if (form) form.addEventListener('submit',e=>{e.preventDefault();
    const nick=document.getElementById('intro-nickname').value.trim()||'Prueba';
    localStorage.setItem('abitimss:nickname',nick);
    if(gate&&gate.open)gate.close(); location.hash='#home';});
})();
(() => { const g=document.getElementById('nickname-gate');
  if (g && !g.open) { try{g.showModal()}catch(e){g.setAttribute('open','')} }
  const v=document.getElementById('intro-video');
  if (v) { v.muted=true; v.play().catch(()=>{}); }
})();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

document.querySelectorAll('img[src^="assets/"]').forEach(i=>i.src='https://abitimss.abisaij030.chatgpt.site/'+i.getAttribute('src'));
const v=document.getElementById('intro-video'); if(v){const img=document.createElement('img');img.src=(window.ABITIMSS_DIC&&ABITIMSS_DIC.final)||'';img.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';v.replaceWith(img);}
setInterval(()=>{document.querySelectorAll('img[src^="assets/"]').forEach(i=>i.src='https://abitimss.abisaij030.chatgpt.site/'+i.getAttribute('src'));const v=document.getElementById('intro-video');if(v&&window.ABITIMSS_DIC){const img=document.createElement('img');img.src=ABITIMSS_DIC.final;img.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';v.replaceWith(img);}},500);
setInterval(()=>{document.querySelectorAll('img[src="icon-512.png"]').forEach(i=>{if(window.ABITIMSS_DIC&&ABITIMSS_DIC.logoTransparente)i.src=ABITIMSS_DIC.logoTransparente;});},500);
setInterval(()=>{const g=document.getElementById('nickname-gate');if(g&&!g.open&&!sessionStorage.getItem('entered'))g.showModal();const f=document.getElementById('intro-name-form');if(f)f.hidden=false;const i=document.getElementById('intro-video');if(i&&window.ABITIMSS_DIC&&i.src!==ABITIMSS_DIC.final)i.src=ABITIMSS_DIC.final;},300);
document.getElementById('intro-name-form')?.addEventListener('submit',()=>sessionStorage.setItem('entered','1'));
