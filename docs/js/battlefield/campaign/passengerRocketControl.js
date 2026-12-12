// TR-05: hold to operate the seated rocketeer's existing weapon.
import {passengerRocketStatus,releasePassengerRocket} from './passengerRockets.js?v=2.4.2';

export function installPassengerRocketControl({button,feedback,world,canUse,onEngage}){
 let held=null;
 const readStatus=()=>world()?passengerRocketStatus(world()):{};
 function release(){
  if(held===null)return;
  const pointer=typeof held==='number'?held:null;
  held=null;
  releasePassengerRocket(world());
  if(pointer!==null&&button.hasPointerCapture(pointer))button.releasePointerCapture(pointer);
 }
 function press(source){
  if(held!==null||!canUse()||!readStatus().available)return false;
  held=source;
  onEngage();
  return true;
 }
 button.onpointerdown=event=>{
  if(event.button!==0||!press(event.pointerId))return;
  event.preventDefault();
  button.setPointerCapture(event.pointerId);
 };
 function endPointer(event){if(held===event.pointerId)release();}
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=endPointer;
 button.onkeydown=event=>{
  if(event.key!==' '&&event.key!=='Enter')return;
  event.preventDefault();
  if(!event.repeat)press(event.key);
 };
 button.onkeyup=event=>{
  if(held!==event.key)return;
  event.preventDefault();
  release();
 };
 button.onblur=release;
 addEventListener('blur',release);
 function draw(){
  const {available,unitId,aimTime,cooldown,targetId}=readStatus();
  const enabled=available&&canUse();
  if(!enabled)release();
  button.hidden=unitId==null;
  button.disabled=!enabled;
  button.classList.toggle('active',held!==null);
  const label=!enabled?'Unavailable':cooldown>0.01?'Reloading':held===null?'Hold to aim':targetId==null?'No target':aimTime>0?'Aiming':'Hold to aim';
  if(feedback.textContent!==label)feedback.textContent=label;
 }
 return {draw,release,read:()=>held!==null&&canUse(),press:()=>press('test')};
}
