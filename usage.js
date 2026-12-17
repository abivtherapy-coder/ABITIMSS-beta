'use strict';
(()=>{
 const script=document.currentScript,app=script.dataset.app,endpoint=script.dataset.endpoint||'/api/analytics',prefix='usage:'+app+':';
 const storage={get(k){try{return localStorage.getItem(prefix+k)}catch{return null}},set(k,v){try{localStorage.setItem(prefix+k,v);return true}catch{return false}}};
 let enabled=storage.get('disabled')!=='true'&&navigator.doNotTrack!=='1'&&navigator.globalPrivacyControl!==true;
 const notice=document.createElement('div');notice.style.cssText='margin:16px;padding:12px;border:1px solid #cbd5da;border-radius:12px;font:14px/1.5 system-ui;background:#fff;color:#263d35';
 notice.innerHTML='<label style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" aria-label="Permitir estadísticas de uso"><span>Estadísticas de uso: pantallas, funciones y tiempo activo mediante un ID aleatorio. No enviamos tu nombre, matrícula, nickname ni contenido de registros. Puedes desactivarlas aquí.</span></label>';
 const ratingLabel=document.createElement('label');ratingLabel.textContent='Calificación';ratingLabel.style.cssText='display:block;margin-top:14px;font-weight:600';
 const rating=document.createElement('select');rating.id='appRating';ratingLabel.htmlFor=rating.id;rating.setAttribute('aria-label','Calificación');rating.innerHTML='<option value="">Elige tu calificación</option>'+[1,2,3,4,5].map(n=>'<option value="'+n+'">'+n+' de 5 estrellas</option>').join('');rating.style.cssText='display:block;margin-top:6px;padding:10px;min-height:44px;max-width:100%';
 const sendRating=document.createElement('button');sendRating.id='sendAppRating';sendRating.type='button';sendRating.textContent='Enviar calificación';sendRating.disabled=true;sendRating.style.cssText='display:block;margin-top:10px;padding:10px 16px;min-height:44px;border-radius:10px;border:1px solid #08745a;background:#08745a;color:#fff;font:inherit;cursor:pointer';
 const ratingStatus=document.createElement('p');ratingStatus.setAttribute('role','status');ratingStatus.setAttribute('aria-live','polite');ratingStatus.style.cssText='margin:8px 0 0';
 notice.append(ratingLabel,rating,sendRating,ratingStatus);
 rating.addEventListener('change',()=>{sendRating.disabled=!rating.value;sendRating.textContent='Enviar calificación';ratingStatus.textContent=''});
 sendRating.addEventListener('click',async()=>{
  const value=Number(rating.value);if(sendRating.disabled||!Number.isInteger(value)||value<1||value>5)return;
  sendRating.disabled=true;rating.disabled=true;sendRating.textContent='Enviando…';ratingStatus.textContent='';
  try{
   if(navigator.onLine===false)throw Error('offline');
   const response=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({app,events:[{event:'app_rating',distinct_id:app+':'+distinct,session_id:session,screen:screen(),rating:value}]}),signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw Error('send');
   const result=await response.json();if(result.accepted!==1)throw Error('unconfirmed');
   ratingStatus.textContent='¡Gracias! Tu calificación fue enviada.';sendRating.textContent='Calificación enviada';
  }catch{
   ratingStatus.textContent=navigator.onLine===false?'Sin conexión. Conéctate y vuelve a enviar tu calificación.':'No se pudo enviar tu calificación. Intenta de nuevo.';sendRating.textContent='Reintentar envío';sendRating.disabled=false;
  }finally{rating.disabled=false}
 });
 const checkbox=notice.querySelector('input');checkbox.checked=enabled;document.querySelector('main').append(notice);
 const uuid=()=>crypto.randomUUID();
 let distinct=storage.get('id'),fresh=!distinct;if(!distinct){distinct=uuid();storage.set('id',distinct)}
 let session=uuid(),lastActivity=Date.now(),lastTick=Date.now(),active=0,current='',queue=[],busy=false,started=false;
 const screenIds=new Set([...document.querySelectorAll('.tool[id],[data-view]')].map(e=>e.dataset.view||e.id));
 const buttonIds=new Set([...document.querySelectorAll('button[id],form[id]')].map(e=>e.id));
 const screen=()=>{const el=document.querySelector('.view.is-active[data-view]');const value=el?.dataset.view||document.documentElement.dataset.view||'home';return screenIds.has(value)?value:'home'};
 function emit(event,properties={}){if(!enabled)return;queue.push({event,distinct_id:app+':'+distinct,session_id:session,screen:current||screen(),...properties});if(queue.length>100)queue.shift();if(queue.length>=10)flush()}
 async function flush(){if(!enabled||busy||!queue.length||navigator.onLine===false)return;busy=true;const batch=queue.splice(0,25);try{const r=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({app,events:batch}),keepalive:true});if(!r.ok)throw Error('send')}catch{queue.unshift(...batch);queue=queue.slice(-100)}finally{busy=false}}
 function tick(){const now=Date.now(),dt=Math.max(0,Math.min(15000,now-lastTick));lastTick=now;if(enabled&&!document.hidden&&now-lastActivity<60000)active+=dt/1000}
 function time(){tick();if(active>=1){emit('active_time',{seconds:Math.round(active*10)/10});active=0}}
 function navigate(){const next=screen();if(next===current)return;time();current=next;emit('page_view')}
 function start(){if(started||!enabled)return;started=true;current=screen();emit('app_session_started');if(fresh){emit('new_browser');fresh=false}emit('page_view');flush()}
 for(const type of ['pointerdown','keydown','scroll','touchstart'])addEventListener(type,()=>{if(Date.now()-lastActivity>1800000){time();session=uuid();emit('app_session_started')}lastActivity=Date.now()},{passive:true});
 document.addEventListener('click',event=>{const el=event.target.closest('button,[data-open],[data-tab]');if(!el)return;const value=el.dataset.open||el.dataset.tab||el.id;if(screenIds.has(value)||buttonIds.has(value))emit('feature_used',{feature:value});queueMicrotask(navigate)});
 document.addEventListener('submit',event=>{if(buttonIds.has(event.target.id))emit('feature_used',{feature:event.target.id})});
 new MutationObserver(navigate).observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['class','hidden']});
 new MutationObserver(navigate).observe(document.documentElement,{attributes:true,attributeFilter:['data-view']});
 addEventListener('hashchange',navigate);addEventListener('online',flush);
 document.addEventListener('visibilitychange',()=>{time();flush();lastTick=Date.now();if(!document.hidden)lastActivity=Date.now()});
 addEventListener('pagehide',()=>{time();flush()});
 checkbox.addEventListener('change',()=>{enabled=checkbox.checked;storage.set('disabled',String(!enabled));if(!enabled){queue=[];active=0}else{lastActivity=lastTick=Date.now();started=false;start()}});
 setInterval(()=>{tick();if(active>=15){emit('active_time',{seconds:Math.round(active*10)/10});active=0}flush()},15000);
 window.AppUsage={capture(event,feature){if(event==='action_completed'&&(buttonIds.has(feature)||['record_saved','entry_saved','exit_saved','area_report_saved','report_saved','care','notes','priority'].includes(feature)))emit(event,{feature})}};
 start();
})();
