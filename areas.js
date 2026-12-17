'use strict';
(()=>{
 const areas={general:'Hospitalización general',gineco:'Ginecología y obstetricia',pediatria:'Pediatría',neonatal:'Terapia intensiva neonatal',adultos:'Terapia intensiva de adultos',urgencias:'Urgencias'};
 const services={interna:'Medicina interna',cirugia:'Cirugía',trauma:'Trauma'};
 const area=document.getElementById('area-select'),service=document.getElementById('service-select'),serviceField=document.getElementById('service-field'),banner=document.getElementById('active-area'),label=document.getElementById('active-area-label');
 const key='abitimss:work-area';
 try{const saved=JSON.parse(localStorage.getItem(key)||'{}');area.value=Object.hasOwn(areas,saved.area)?saved.area:'';service.value=Object.hasOwn(services,saved.service)?saved.service:'';}catch{}
 function update(){serviceField.hidden=area.value!=='general';const title=areas[area.value];label.textContent=title?(title+(area.value==='general'&&services[service.value]?' · '+services[service.value]:'')):'';banner.hidden=!title;try{localStorage.setItem(key,JSON.stringify({area:area.value,service:service.value}));}catch{}window.dispatchEvent(new CustomEvent('abitimss:area-changed'));}
 area.addEventListener('change',update);service.addEventListener('change',update);
 document.getElementById('change-area').addEventListener('click',()=>{document.getElementById('area-window').showModal();area.focus({preventScroll:true});});
 window.ABITWorkArea=()=>({area:area.value,service:area.value==='general'?service.value:''});
 update();
})();
