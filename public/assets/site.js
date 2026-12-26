'use strict';
const menu = document.querySelector('.menu');
const nav = document.getElementById('mobile-nav');
if (menu && nav) {
  function closeMenu() { menu.setAttribute('aria-expanded','false'); nav.hidden=true; }
  menu.addEventListener('click',()=> {const open=menu.getAttribute('aria-expanded') === 'true';menu.setAttribute('aria-expanded',String(!open));nav.hidden=open;});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  window.matchMedia('(min-width: 900px)').addEventListener('change',closeMenu);
}
const form=document.getElementById('enquiry');
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{if(form)form.elements.topic.value=String(Number(a.dataset.topic)+1);}));
function makeEnquiry(form){
  const values = new FormData(form);
  const labels = form.dataset.labels.split('|');
  const topic = form.elements.topic.selectedOptions[0].textContent;
  const lines = [values.get('name'),values.get('company'),values.get('email'),topic,values.get('message')];
  const body=lines.map((v,i)=>labels[i]+': '+(v||'')).join('\n\n');
  return 'mailto:cohostelite@gmail.com?subject='+encodeURIComponent(form.dataset.subject+' – '+topic)+'&body='+encodeURIComponent(body);
}
if(form) form.addEventListener('submit',e=> {e.preventDefault(); if(form.reportValidity()) window.location.href=makeEnquiry(form);});
