'use strict';
(()=>{
 const key='abitimss:active-session-v1';let saved=null,reports={};
 try{saved=JSON.parse(sessionStorage.getItem(key)||'null');if(saved?.version===1)reports=saved.reports||{};else saved=null;}catch{}
 const fields=()=>Array.from(document.querySelectorAll('input[id]:not([type=password]):not([type=file]),textarea[id],select[id]'));
 function checkpoint(){const values={};for(const f of fields())values[f.id]={value:f.type==='checkbox'||f.type==='radio'?f.checked:f.value,dataset:{...f.dataset}};try{sessionStorage.setItem(key,JSON.stringify({version:1,values,reports,route:location.hash}));}catch{}}
 // Restore selections first without firing changes that replace the captured assessment.
 if(saved){for(const f of fields().sort((a,b)=>(a.tagName==='SELECT'?0:1)-(b.tagName==='SELECT'?0:1))){const s=saved.values?.[f.id];if(!s||f.id==='input-priority')continue;if(f.type==='checkbox'||f.type==='radio')f.checked=Boolean(s.value);else f.value=s.value;for(const k of ['independent','sharedAutofill','sharedPatientKey']){delete f.dataset[k];if(typeof s.dataset?.[k]==='string')f.dataset[k]=s.dataset[k];}}if(saved.route&&(!location.hash||location.hash==='#home'))location.hash=saved.route;}
 window.ABITSession={restored:Boolean(saved),checkpoint,restoreField(field){const s=saved?.values?.[field.id];if(s&&s.dataset?.paeAnswer===field.dataset.paeAnswer&&typeof s.value==='string')field.value=s.value;},
  getReport(mode,assessment){const r=reports[mode];return r?.assessment===assessment?r:null;},
  saveReport(mode,assessment,result){reports[mode]={assessment,result};checkpoint();},
  clearReport(mode){delete reports[mode];checkpoint();}
 };
 document.addEventListener('input',checkpoint);document.addEventListener('change',checkpoint);
 addEventListener('pagehide',checkpoint);addEventListener('hashchange',checkpoint);
 addEventListener('abitimss:clear-reports',()=>{reports={};checkpoint();});
})();
