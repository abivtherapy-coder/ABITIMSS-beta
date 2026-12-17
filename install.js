'use strict';
(()=>{
 const card=document.getElementById('install-card'),button=document.getElementById('install-app'),status=document.getElementById('install-status');let prompt=null;
 const displays=['standalone','minimal-ui','fullscreen'].map(mode=>matchMedia('(display-mode: '+mode+')'));
 const key='abitimss:installed';
 const installed=()=>navigator.standalone===true||displays.some(display=>display.matches);
 const remember=()=>{try{localStorage.setItem(key,'true');}catch{}};
 const known=()=>{try{return localStorage.getItem(key)==='true';}catch{return false;}};
 const sync=()=>{if(installed())remember();card.hidden=installed()||known();};
 sync();
 for(const display of displays)display.addEventListener?.('change',sync);
 addEventListener('pageshow',sync);
 addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;if(installed())return;try{localStorage.removeItem(key);}catch{}card.hidden=false;button.disabled=false;});
 button.addEventListener('click',async()=>{if(installed()){sync();return;}if(prompt){prompt.prompt();const choice=await prompt.userChoice;if(choice.outcome==='accepted'){status.textContent='ABITIMSS se está instalando con su icono.';prompt=null;}return;}const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);status.textContent=ios?'En Safari toca Compartir y luego “Agregar a pantalla de inicio”.':'Abre el menú del navegador y elige “Instalar app” o “Agregar a pantalla principal”.';});
 addEventListener('appinstalled',()=>{remember();card.hidden=true;prompt=null;status.textContent='ABITIMSS quedó instalada.';});
})();
