"use strict";
(()=>{
 const key='abitimss:linked-care-v1';let plans=new Map();
 try{const saved=JSON.parse(sessionStorage.getItem(key)||'[]');if(Array.isArray(saved))plans=new Map(saved.slice(-15));}catch{}
 const persist=()=>{try{sessionStorage.setItem(key,JSON.stringify([...plans]));}catch{}};
 window.ABITLinkedCare={
  save(patient,assessment,proposal){if(!patient)return;plans.set(patient.key,{assessment,proposal});if(plans.size>15)plans.delete(plans.keys().next().value);persist();},
  get(patient){return patient?plans.get(patient.key)||null:null;},
  clear(patient){if(patient){plans.delete(patient.key);persist();}}
 };
 addEventListener('abitimss:clear-reports',()=>{plans.clear();persist();});
})();
