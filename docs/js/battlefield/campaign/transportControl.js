// TR-03: the same control supports a tap on the ground and a held aerial drop.
import {releaseTransport,requestTransport,transportStatus} from './transport.js?v=2.4.2';

const actionLabels={board:'Board',unload:'Unload',rappel:'Rappel'};
const typeLabels={rifle:'Rifle',rocket:'Rocket'};

export function installTransportControl({button,manifest,feedback,world,canUse,onChange}){
 let held=null;
 let suppressClick=false;
 const status=()=>canUse()?transportStatus(world()):{};
 const setText=(el,text)=>{if(el.textContent!==text)el.textContent=text;};
 function release(){
  if(held===null)return;
  const pointer=typeof held==='number'?held:null;
  held=null;
  releaseTransport(world());
  if(pointer!==null&&button.hasPointerCapture(pointer))button.releasePointerCapture(pointer);
 }
 function begin(source){
  if(held!==null||status().action!=='rappel')return false;
  held=source;
  suppressClick=true;
  return true;
 }
 button.onpointerdown=e=>{
  if(e.button!==0||held!==null)return;
  suppressClick=false;
  if(begin(e.pointerId))button.setPointerCapture(e.pointerId);
 };
 function endPointer(e){if(held===e.pointerId)release();}
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=endPointer;
 button.onkeydown=e=>{
  if(e.key!==' '&&e.key!=='Enter')return;
  if(e.repeat&&held===e.key){e.preventDefault();return;}
  if(begin(e.key))e.preventDefault();
 };
 button.onkeyup=e=>{
  if(held!==e.key)return;
  e.preventDefault();
  release();
 };
 button.onblur=release;
 addEventListener('blur',release);
 button.onclick=e=>{
  if(suppressClick&&e.detail!==0){suppressClick=false;return;}
  if(!canUse())return;
  const {action}=status();
  if(action==='board'||action==='unload'){requestTransport(world());onChange();}
 };
 function draw(model){
  const available=canUse();
  if(!available&&held!==null)release();
  const state=available?transportStatus(model):{};
  const transport=model.transport;
  const passengers=transport.passengerIds.map(id=>model.units.find(unit=>unit.id===id)).filter(unit=>unit?.hp>0);
  const label=actionLabels[state.action]??(transport.boardingIds.length?'Boarding':passengers.length?'Rappel':'Board');
  button.disabled=!available;
  const unavailable=String(!state.action);
  if(button.getAttribute('aria-disabled')!==unavailable)button.setAttribute('aria-disabled',unavailable);
  button.style.setProperty('--transport-progress',state.holdProgress??0);
  button.classList.toggle('active',held!==null);
  setText(button,label);
  setText(manifest,passengers.length?passengers.map(unit=>typeLabels[unit.type]).join(' + ')+' · '+passengers.length+'/2':'Transport · 0/2');
  let message='';
  if(available){
   if(transport.descent)message='Soldier descending';
   else if(transport.boardingIds.length)message='Soldiers boarding';
   else if(state.action==='rappel')message='Hold to rappel';
   else if(!state.action)message=transportFeedback(state.reason,passengers.length);
  }
  setText(feedback,message);
 }
 function press(){
  if(status().action==='rappel')return begin('test');
  if(!canUse())return false;
  const accepted=requestTransport(world()).accepted;
  if(accepted)onChange();
  return accepted;
 }
 return {release,draw,press,read:()=>held!==null&&canUse()};
}

function transportFeedback(reason,passengerCount){
 switch(reason){
  case 'unsafe-drop': return 'Hover clear of the ground';
  case 'aircraft-moving': return 'Slow down';
  case 'release-to-rappel': return 'Release, then hold again';
  case 'no-eligible-troops': return 'No soldiers in range';
  default: return passengerCount?'Land or hold a steady hover':'Land near field soldiers';
 }
}
