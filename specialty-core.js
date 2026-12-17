(function(root){'use strict';
const num=(v,name,min=0,max=Infinity)=>{if(v===undefined||v===null||String(v).trim()==='')throw Error('Completa '+name+'.');const n=Number(v);if(!Number.isFinite(n)||n<min||n>max)throw Error('Revisa '+name+'.');return n;};
const integer=(v,name,min,max)=>{const n=num(v,name,min,max);if(!Number.isInteger(n))throw Error(name+': utiliza un número entero.');return n;};
const day=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))throw Error('Completa las fechas.');const n=Date.parse(s+'T00:00:00Z');if(!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==s)throw Error('Fecha no válida.');return n/86400000;};
const sum=(a,max)=>{if(!Array.isArray(a)||a.length!==max.length)throw Error('Completa todos los componentes.');return a.reduce((total,v,i)=>total+integer(v,'componente '+(i+1),0,max[i]),0);};
const api={
 flacc:v=>sum(v,[2,2,2,2,2]),nips:v=>sum(v,[1,2,1,1,1,1]),rass:v=>integer(v,'RASS',-5,4),nrs:v=>integer(v,'dolor',0,10),
 urine:(ml,kg,h)=>num(ml,'orina (mL)')/(num(kg,'peso (kg)',0.01,500)*num(h,'horas',0.01,168)),
 balance:(input,output)=>num(input,'ingresos (mL)')-num(output,'egresos (mL)'),
 prescribed:(kg,mlkgday)=>{const volume=num(kg,'peso (kg)',0.01,500)*num(mlkgday,'volumen prescrito (mL/kg/día)',0,2000);return {daily:volume,hourly:volume/24};},
 gestation:(lmp,date)=>{const first=day(lmp),last=day(date),days=last-first;if(days<0||days>315)throw Error('La valoración debe estar entre la FUM y 45 semanas después.');return {weeks:Math.floor(days/7),days:days%7,due:new Date((first+280)*86400000).toISOString().slice(0,10)};},
 corrected:(born,date,w,d)=>{const weeks=integer(w,'semanas al nacimiento',20,36),days=integer(d,'días adicionales al nacimiento',0,6);const chronological=day(date)-day(born);if(chronological<0||chronological>731)throw Error('Usa una valoración entre el nacimiento y los primeros dos años.');const postmenstrual=weeks*7+days+chronological;return {chronological,postmenstrual,corrected:postmenstrual-280};}
};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RegisSpecialty=api;
})(typeof globalThis!=='undefined'?globalThis:this);
