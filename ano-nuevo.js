(() => {
  const A = window.ABITIMSS_DIC || {};
  const v = document.getElementById('intro-video');
  const p = document.getElementById('intro-poster');
  if (v) { v.src = 'intro.mp4'; v.poster = A.final || ''; v.muted = true; v.autoplay = true; v.play().catch(()=>{}); }
  if (p && A.final) p.src = A.final;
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
  if (form) form.hidden = true;
  const showPortal=()=>{ if(v)v.hidden=true; if(p)p.hidden=false; if(form)form.hidden=false; };
  if (v) { v.addEventListener('ended',showPortal); setTimeout(showPortal,12000); }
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
setTimeout(()=>{const grid=document.querySelector('.home-actions');if(grid&&!grid.querySelector('[data-sbar]')){const b=document.createElement('button');b.className='home-action';b.dataset.sbar='1';b.innerHTML='<span class="home-action-copy"><strong>🔗 Enlace SBAR</strong><span>Entrega de turno</span></span><span class="home-action-arrow">›</span>';b.onclick=()=>location.href='sbar.html';grid.appendChild(b);}},800);
