'use strict';
(()=>{const hour=Number(new Intl.DateTimeFormat('en',{timeZone:'America/Mexico_City',hour:'numeric',hourCycle:'h23'}).format(new Date())),card=document.querySelector('.home-welcome'),greeting=document.getElementById('home-greeting'),message=document.getElementById('home-guard-message'),form=document.getElementById('nickname-form'),field=document.getElementById('nickname-input'),status=document.getElementById('nickname-status'),key='abitimss:nickname';let sleepTimer;
const clean=value=>String(value||'').trim().replace(/\s+/g,' ').slice(0,28);const saved=()=>{try{return clean(localStorage.getItem(key));}catch{return'';}};
function update(nickname=saved()){const name=nickname?`, ${nickname}`:'';clearTimeout(sleepTimer);card.classList.remove('is-madrugada','is-sleeping');if(hour>=5&&hour<12){greeting.textContent=`Buenos días${name}`;message.innerHTML='Comencemos<br>la guardia.';}else if(hour>=12&&hour<19){greeting.textContent=`Buenas tardes${name}`;message.innerHTML='Estoy contigo<br>esta tarde.';}else if(hour>=19){greeting.textContent=`Buenas noches${name}`;message.innerHTML='Contigo en<br>cada guardia.';}else{greeting.textContent=`¿Cómo va tu guardia${name}?`;message.innerHTML='¿Ya te fuiste a leer<br>un ratito?';card.classList.add('is-madrugada');if(document.documentElement.dataset.season==='octubre')sleepTimer=setTimeout(()=>card.classList.add('is-sleeping'),2600);}}
const gate=document.getElementById('nickname-gate'),video=document.getElementById('intro-video'),poster=document.getElementById('intro-poster'),introForm=document.getElementById('intro-name-form'),introField=document.getElementById('intro-nickname'),introStatus=document.getElementById('intro-name-status'),start=document.getElementById('intro-start'),stage=document.querySelector('.intro-stage');let needsStart=false,introCompleted=false,playAttempt=0;
function showFinal(fallback=false){
 needsStart=false;stage.classList.add('is-final');video.pause();video.hidden=fallback;poster.hidden=!fallback;introForm.hidden=false;start.hidden=true;
 introField.value=saved();
}
function startVideo(){
 if(introCompleted)return;
 const attempt=++playAttempt;needsStart=false;start.hidden=true;video.muted=false;video.volume=1;
 const playing=video.play();
 if(playing&&playing.catch)playing.catch(()=>{if(introCompleted||attempt!==playAttempt)return;needsStart=true;video.pause();start.hidden=false;start.textContent='' ;});
}
function requireNickname(play=false){
 introStatus.textContent='';introField.setCustomValidity('');
 if(!gate.open)gate.showModal();
 if(!play&&introCompleted){showFinal(true);return;}
 introCompleted=false;stage.classList.remove('is-final');video.hidden=false;poster.hidden=true;introForm.hidden=true;
 video.currentTime=0;startVideo();
}
gate.addEventListener('cancel',event=>event.preventDefault());
video.addEventListener('volumechange',()=>{if(video.muted)video.muted=false;if(video.volume!==1)video.volume=1;});
video.addEventListener('pause',()=>{if(!introCompleted&&gate.open&&!video.ended){needsStart=true;start.hidden=false;start.textContent='' ;}});
video.addEventListener('ended',()=>{introCompleted=true;showFinal();});
video.addEventListener('error',()=>{if(introCompleted)return;needsStart=true;video.pause();start.hidden=false;start.textContent='' ;});
start.addEventListener('click',startVideo);
gate.addEventListener('pointerdown',()=>{if(needsStart&&!introCompleted)startVideo();});
function saveName(input,message,enterApp){
 if(enterApp&&!introCompleted)return;
 const nickname=clean(input.value);
 if(!nickname){input.setCustomValidity('Escribe un nickname; no puede contener solo espacios.');message.textContent='Escribe tu nickname para continuar.';input.reportValidity();input.focus();return;}
 input.setCustomValidity('');
 try{localStorage.setItem(key,nickname);}catch{message.textContent='No se pudo guardar el nickname en este dispositivo.';return;}
 field.value=nickname;introField.value=nickname;status.textContent=`Listo, te saludaré como ${nickname}.`;update(nickname);
 if(!enterApp)document.getElementById('nick-window')?.close();
 if(enterApp){video.pause();gate.close();document.querySelector('[data-open="home"]').click();window.scrollTo({top:0,behavior:'instant'});}
}
field.value=saved();introField.value=saved();
for(const input of [field,introField])input.addEventListener('input',()=>input.setCustomValidity(''));
form.addEventListener('submit',event=>{event.preventDefault();saveName(field,status,false);});
introForm.addEventListener('submit',event=>{event.preventDefault();saveName(introField,introStatus,true);});
window.addEventListener('storage',event=>{
 if(event.key!==key&&event.key!==null)return;
 const nickname=saved();field.value=nickname;introField.value=nickname;update(nickname);
 if(!nickname&&introCompleted)requireNickname(false);
});
update();requireNickname(true);
})();
