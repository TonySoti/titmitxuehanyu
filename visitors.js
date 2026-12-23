/* Shared, anonymous lifetime visitor estimate. No account or learner data is sent. */
(()=>{
'use strict';
const api='https://counterapi.com/api/tonysoti.github.io/view/titmitxuehanyu-visitors-v1';
const seenKey='titmitxuehanyu.visitor-counted.v1',cacheKey='titmitxuehanyu.visitor-total.v1';
let value=null,state='loading',busy=false,seenInPage=false;
try{const saved=localStorage.getItem(cacheKey);if(saved!==null&&Number.isSafeInteger(Number(saved))&&Number(saved)>=0)value=Number(saved)}catch{}
function paint(){
 const amount=document.querySelector('[data-visitor-count]'),status=document.querySelector('[data-visitor-state]'),retry=document.querySelector('[data-visitor-retry]');
 if(!amount||!status)return;
 amount.textContent=value===null?'—':value.toLocaleString('vi-VN');
 status.textContent=state==='ready'?'Tính từ khi bật thống kê · Ước tính':state==='loading'?(value===null?'Đang tải số liệu…':'Đang cập nhật số liệu…'):value===null?'Chưa kết nối được bộ đếm':'Số liệu gần nhất trên thiết bị này';
 if(retry){retry.hidden=state!=='error';retry.disabled=busy}
}
function alreadyCounted(){if(seenInPage)return true;try{return localStorage.getItem(seenKey)==='1'}catch{return false}}
async function request(){
 const readOnly=alreadyCounted();
 const url=new URL(api);
 url.searchParams.set('unique','true');
 if(readOnly)url.searchParams.set('readOnly','true');
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);
 try{
  const res=await fetch(url.href,{method:'GET',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal});
  if(!res.ok)throw new Error('Counter unavailable');
  const json=await res.json(),n=json.value;
  if(typeof n!=='number'||!Number.isSafeInteger(n)||n<0)throw new Error('Invalid count');
  value=n;state='ready';
  if(!readOnly)seenInPage=true;
  try{localStorage.setItem(cacheKey,String(n));if(!readOnly)localStorage.setItem(seenKey,'1')}catch{}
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
