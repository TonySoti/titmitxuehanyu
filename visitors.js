/* Shared anonymous page-load counter. A new identifier is generated per document load, and reused for retries. */
(()=>{
'use strict';
const api='https://titmitxuehanyu.transparentseal512.chatgpt.site/api/visitors';
const cacheKey='titmitxuehanyu.visitor-total.v2';
const pageToken=createPageToken();
let value=null,state='loading',busy=false;
try{const saved=localStorage.getItem(cacheKey);if(saved!==null&&Number.isSafeInteger(Number(saved))&&Number(saved)>=0)value=Number(saved)}catch{}
function paint(){
 for(const meta of document.querySelectorAll('[data-visitor-meta]')){
  const amount=meta.querySelector('[data-visitor-count]'),status=meta.querySelector('[data-visitor-state]'),retry=meta.querySelector('[data-visitor-retry]');
  if(!amount||!status)continue;
  amount.textContent=value===null?'—':value.toLocaleString('vi-VN');
  status.textContent=state==='ready'?'':state==='loading'?(value===null?' (đang tải)':' (đang cập nhật)'):value===null?' (chưa tải được)':' (số gần nhất)';
  if(retry){retry.hidden=state!=='error';retry.disabled=busy}
 }
}
function createPageToken(){
 try{
  if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
  const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20);
 }catch{return null}
}
async function request(){
 const token=pageToken;
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
 try{
  const res=await fetch(api,{method:token?'POST':'GET',...(token?{body:token,headers:{'Content-Type':'text/plain'}}:{}),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal});
  if(!res.ok)throw new Error('Counter unavailable');
  const json=await res.json(),n=json.value;
  if(typeof n!=='number'||!Number.isSafeInteger(n)||n<0)throw new Error('Invalid count');
  value=n;state='ready';
  try{localStorage.setItem(cacheKey,String(n))}catch{}
 }catch{state='error'}
 finally{clearTimeout(timer)}
}
async function update(){
 if(busy)return;busy=true;state='loading';paint();
 try{
  if(navigator.locks?.request){await navigator.locks.request('titmit-visitor-count-v1',request)}
  else await request()
 }catch{state='error'}finally{busy=false;paint()}
}
window.TitMitVisitors={paint,update};
document.addEventListener('click',e=>{if(e.target.closest('[data-visitor-retry]'))update()});
document.addEventListener('DOMContentLoaded',update,{once:true});
})();
