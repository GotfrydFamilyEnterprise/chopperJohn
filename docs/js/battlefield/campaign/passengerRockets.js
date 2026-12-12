// TR-05: reuse the soldier's launcher, with a fuselage shoulder and pilot-facing bearing.
import {infantryTarget,updateGroundRocket} from '../combat/groundInfantry.js?v=2.4.2';
import {clearRocketAim} from './transport.js?v=2.4.2';

function seatedRocketeers(w){
 return (w.transport?.passengerIds??[]).map(id=>w.units.find(unit=>unit.id===id)).filter(unit=>
  unit?.hp>0&&unit.type==='rocket'&&unit.team===w.helicopter.team&&unit.transportState==='aboard');
}

export function passengerRocketStatus(w){
 const [unit]=seatedRocketeers(w),h=w.helicopter;
 return {
  available:!!unit&&h.hp>0&&!(h.turnTime>0)&&w.systems.weapons&&!w.paused&&!w.result,
  unitId:unit?.id??null,aimTime:unit?.rocketAimTime??0,cooldown:unit?.rocketCooldown??0,
  targetId:unit?.rocketTargetId??null,
 };
}

export function releasePassengerRocket(w){
 if(!w)return;
 for(const unit of seatedRocketeers(w))clearRocketAim(unit);
}

export function stepPassengerRockets(w,units,dt,held,fire){
 const seated=seatedRocketeers(w);
 if(!w.systems.weapons){
  for(const unit of seated)clearRocketAim(unit);
  return;
 }
 const h=w.helicopter;
 for(const [index,unit] of seated.entries()){
  if(index!==0||!held||h.hp<=0||h.turnTime>0){
   clearRocketAim(unit);
   unit.rocketCooldown=Math.max(0,(unit.rocketCooldown??0)-dt);
   continue;
  }
  if(unit.passengerRocketFacing!==h.facing)clearRocketAim(unit);
  unit.passengerRocketFacing=h.facing;
  const launcher={...unit,x:h.x,y:h.y,rocketShoulderY:h.y,rocketFacing:h.facing};
  const target=infantryTarget(w.level,launcher,units,w.bases,w.planGround);
  const rocket=updateGroundRocket(w.level,launcher,target,dt,w.time,w.random,w.planGround);
  for(const key of ['rocketCooldown','rocketAimTime','rocketAimAngle','rocketGoal','rocketTargetId','lastRocketAt','lastRocketAngle']){
   unit[key]=launcher[key];
  }
  if(rocket)fire(w,unit,{...rocket,passenger:true},'rocket');
 }
}
