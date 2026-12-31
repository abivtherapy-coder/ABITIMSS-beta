'use strict';
/* ABITIMSS · Diciembre: carátula duende, intro nuevo y bienvenida por hora.
   Cargar después de theme.js y welcome.js. Solo actúa en diciembre. */
(() => {
  const now = new Date();
  const month = Number(new Intl.DateTimeFormat('en', { timeZone: 'America/Mexico_City', month: 'numeric' }).format(now));
  if (month !== 12) return;
  document.documentElement.dataset.season = 'diciembre';
  document.body.classList.add('abitimss-listo');
  if ((window.ABITIMSS_DIC||{}).escenario) document.documentElement.style.setProperty('--escenario-diciembre', `url("${window.ABITIMSS_DIC.escenario}")`);

  // Logo acordado: la A verde/dorada con estetoscopio de la carátula opción A
  const headerLogo = document.querySelector('.abitimss-header-logo');
  if (headerLogo && (window.ABITIMSS_DIC||{}).logoTransparente) headerLogo.src = window.ABITIMSS_DIC.logoTransparente;
  document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(l => {
    if ((window.ABITIMSS_DIC||{}).logo) l.href = window.ABITIMSS_DIC.logo;
  });

  // Intro temporal de diciembre: duende con lentes corregidos, voz intacta
  const video = document.getElementById('intro-video');
  if (video) {
    // Solo cambiar si aún no es el intro de diciembre: reasignar el mismo src
    // recarga el video y puede pausarlo justo cuando empieza a hablar.
    if (!video.src.endsWith('/intro.mp4')) { video.src = 'intro.mp4'; video.load(); }
    video.poster = (window.ABITIMSS_DIC||{}).final || 'assets/abitimss-intro-final-diciembre.jpg';
  }
  const poster = document.getElementById('intro-poster');
  if (poster && (window.ABITIMSS_DIC||{}).final) poster.src = window.ABITIMSS_DIC.final;


  // Si el navegador bloquea el autoplay con sonido, botón claro para
  // reproducir; y el acceso con Nick nunca queda bloqueado.
  const startBtn = document.getElementById('intro-start');
  const introForm = document.getElementById('intro-name-form');
  const showAccess = () => {
    if (poster) poster.hidden = false;
    if (video) video.hidden = true;
    if (introForm) introForm.hidden = false;
    document.querySelector('.intro-stage')?.classList.add('is-final');
  };
  if (video) {
    if (startBtn) startBtn.hidden = true;
    video.muted = false;
    const tryPlay = () => video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
      const unmute = () => { video.muted = false; };
      document.addEventListener('pointerdown', unmute, { once: true });
    });
    if (video.readyState >= 2) tryPlay();
    else video.addEventListener('canplay', tryPlay, { once: true });
  }
  // Red de seguridad: si el video no termina en 7 s, mostrar el acceso.
  setTimeout(() => { if (video && !video.ended) showAccess(); }, 3000);
  video?.addEventListener('error', showAccess);

  // Al terminar de hablar, el duende señala hacia abajo el espacio del nick
  if (video && poster) video.addEventListener('ended', () => {
    poster.hidden = false;
    video.hidden = true;
  });

  // Portada: avatar duende + escena de madrugada durmiendo en su colchoncito
  const avatar = document.querySelector('.home-avatar');
  if (avatar && (window.ABITIMSS_DIC||{}).duende) {
    avatar.src = window.ABITIMSS_DIC.duende;
    avatar.alt = 'Duende ABITIMSS en primer plano';
    avatar.classList.add('duende-primer-plano');
  }
  const sleep = document.querySelector('.home-sleep-scene');
  if (sleep) {
    sleep.src = (window.ABITIMSS_DIC||{}).sleep || 'assets/abitimss-duende-durmiendo-madrugada.jpg';
    sleep.alt = 'Duende ABITIMSS dormido en su colchoncito inflable en un rincón del hospital'; sleep.hidden = true;
  }
  const card = document.querySelector('.home-welcome');
  if (card && !card.querySelector('.zzz')) {
    for (const cls of ['zzz', 'zzz z2', 'zzz z3']) {
      const z = document.createElement('span');
      z.className = cls; z.textContent = 'Z'; z.setAttribute('aria-hidden', 'true');
      card.appendChild(z);
    }
  }

  // Bienvenida según la hora en que se abre la app (America/Mexico_City)
  const greeting = document.getElementById('home-greeting');
  const message = document.getElementById('home-guard-message');
  const season = document.getElementById('portal-theme');
  if (season) season.textContent = '🎆 ¡Feliz Año Nuevo!';
  let sleepTimer;
  const applyGreeting = () => {
    const hour = Number(new Intl.DateTimeFormat('en', { timeZone: 'America/Mexico_City', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
    const nick = (() => { try { return (localStorage.getItem('abitimss:nickname') || '').trim(); } catch { return ''; } })();
    const name = nick ? `, ${nick}` : '';
    if (!card || !greeting || !message) return;
    clearTimeout(sleepTimer);
    card.classList.remove('is-madrugada', 'is-sleeping');
    if (hour >= 6 && hour < 12) {
      greeting.textContent = `Buenos días${name}`;
      message.innerHTML = 'Comencemos<br>la guardia. 🎄';
    } else if (hour >= 12 && hour < 19) {
      greeting.textContent = `Buenas tardes${name}`;
      message.innerHTML = 'Estoy contigo<br>esta tarde. 🎄';
    } else if (hour >= 19 || hour < 1) {
      greeting.textContent = `Buenas noches${name}`;
      message.innerHTML = 'Contigo en<br>cada guardia. 🎄';
    } else { // 1:00–5:59 am · guardia nocturna: a leer un ratito 😴
      greeting.textContent = `¿Cómo va tu guardia${name}?`;
      message.innerHTML = '¿Ya te fuiste a leer<br>un ratito? 😴';
      card.classList.add('is-madrugada');
      sleepTimer = setTimeout(() => card.classList.add('is-sleeping'), 2600);
    }
  };
  applyGreeting();
  // welcome.js reaplica su saludo genérico al guardar el nick (madrugada
  // solo hasta las 5); reaplicar el de diciembre después para que la
  // escena 1–6 am y los mensajes por hora no se pierdan al entrar.
  for (const id of ['intro-name-form', 'nickname-form']) {
    document.getElementById(id)?.addEventListener('submit', () => setTimeout(applyGreeting, 0));
  }

  // Nieve suave en todas las pantallas
  if (!document.querySelector('.nieve-diciembre')) {
    const snow = document.createElement('div');
    snow.className = 'nieve-diciembre'; snow.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 36; i++) {
      const f = document.createElement('i');
      f.textContent = '❄';
      f.style.left = `${Math.random() * 100}%`;
      f.style.fontSize = `${8 + Math.random() * 10}px`;
      f.style.animationDuration = `${9 + Math.random() * 10}s`;
      f.style.animationDelay = `${-Math.random() * 14}s`;
      snow.appendChild(f);
    }
    document.body.appendChild(snow);
  }
})();

// Automático total: video Año Nuevo al abrir, portal al terminar
(() => {
  const v = document.getElementById('intro-video');
  const b = document.getElementById('intro-start');
  if (b) { b.hidden = true; b.style.display = 'none'; }
  if (v) {
    v.muted = true; v.autoplay = true;
    const play = () => v.play().catch(() => {});
    play(); setTimeout(play, 500); setTimeout(play, 1500);
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister()));
  if (window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k)));
})();
document.querySelectorAll('*').forEach(e=>{if(e.children.length===0&&e.textContent.includes('Feliz Navidad'))e.textContent=e.textContent.replace('🎆 ¡Feliz Año Nuevo!','🎆 ¡Feliz Año Nuevo!').replace('Feliz Navidad','Feliz Año Nuevo')});
