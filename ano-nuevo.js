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
