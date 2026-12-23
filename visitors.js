/* Shared, anonymous lifetime visitor estimate. No account or learner data is sent. */
(()=>{
'use strict';
const api='https://titmitxuehanyu.transparentseal512.chatgpt.site/api/visitors';
const tokenKey='titmitxuehanyu.visitor-token.v2',cacheKey='titmitxuehanyu.visitor-total.v2';
let value=null,state='loading',busy=false;
try{const saved=localStorage.getItem(cacheKey);if(saved!==null&&Number.isSafeInteger(Number(saved))&&Number(saved)>=0)value=Number(saved)}catch{}
function paint(){
 const amount=document.querySelector('[data-visitor-count]'),status=document.querySelector('[data-visitor-state]'),retry=document.querySelector('[data-visitor-retry]');
 if(!amount||!status)return;
 amount.textContent=value===null?'—':value.toLocaleString('vi-VN');
 status.textContent=state==='ready'?'Tính từ khi bật thống kê · Ước tính':state==='loading'?(value===null?'Đang tải số liệu…':'Đang cập nhật số liệu…'):value===null?'Chưa kết nối được bộ đếm':'Số liệu gần nhất trên thiết bị này';
 if(retry){retry.hidden=state!=='error';retry.disabled=busy}
}
function getToken(){
 try{
  let token=localStorage.getItem(tokenKey);
  if(!token){token=crypto.randomUUID();localStorage.setItem(tokenKey,token)}
  return token;
 }catch{return null}
}
async function request(){
 const token=getToken();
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
