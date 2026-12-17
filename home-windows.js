'use strict';
(()=>{
 const windows=[...document.querySelectorAll('.app-window')];
 for(const button of document.querySelectorAll('[data-window]')){
  button.addEventListener('click',()=>{
   const dialog=document.getElementById(button.dataset.window);
   if(dialog&&!dialog.open)dialog.showModal();
  });
 }
 for(const dialog of windows){
  dialog.querySelector('[data-close-window]').addEventListener('click',()=>dialog.close());
  dialog.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('click',event=>{
   if(event.target!==dialog)return;
   const rect=dialog.getBoundingClientRect();
   if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
  });
 }
})();
