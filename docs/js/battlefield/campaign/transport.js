// TR-01/02/03: a helicopter moves existing field soldiers, preserving their identity and orders.
import {groundY} from '../terrain/heightfield.js?v=2.2.0';
import {AIRCRAFT} from '../aircraft/helicopter.js?v=2.2.0';

export const TRANSPORT_RULES=Object.freeze({
 capacity:2,pickupRange:220,boardingTolerance:6,pickupDrift:8,
 maxHorizontalSpeed:16,maxVerticalSpeed:12,maxAngle:.16,
 rappelHold:.35,rappelSpeed:78,
});

export function createTransportState(){
 return {boardingIds:[],passengerIds:[],descent:null,holdTime:0,boardingX:null,rappelNeedsRelease:false};
}

// Approaching soldiers still occupy the battlefield. Cabin and rope occupants
// remain in the same world roster for identity and living troop limits.
export function isFieldUnit(unit){
 return unit.transportState!=='aboard'&&unit.transportState!=='rappelling';
}

function settled(heli){
 return Math.abs(heli.vx)<=TRANSPORT_RULES.maxHorizontalSpeed&&
  Math.abs(heli.vy)<=TRANSPORT_RULES.maxVerticalSpeed&&
  Math.abs(heli.angle)<=TRANSPORT_RULES.maxAngle&&!(heli.turnTime>0);
}

function canBoard(w,unit){
 if(unit.team!==w.helicopter.team||unit.hp<=0||!['rifle','rocket'].includes(unit.type)||
  unit.guardBase!==null||unit.isSergeant||unit.platoonId||unit.order?.captureReinforcement)return false;
 const dir=unit.team===0?1:-1;
 return !w.bases.some(base=>{
  const reservations=base.reservations[unit.type],slots=base.slots[unit.type];
  if(reservations.includes(unit.id)||slots.includes(unit.id))return true;
  return unit.order?.role==='garrison'&&!base.main&&base.team===unit.team&&(base.x-unit.x)*dir>=-80&&
   reservations.some((id,index)=>id===null&&slots[index]===null);
 });
}

function stableRappel(w){
 const h=w.helicopter;
 return h.hp>0&&!h.grounded&&settled(h)&&h.y+AIRCRAFT.hullHalfHeight<groundY(w.level,h.x);
}

function rappelSite(w){
 const h=w.helicopter,x=h.x,ground=groundY(w.level,x);
 const startY=h.y+AIRCRAFT.hullHalfHeight;
 return {x,startY,y:startY,groundY:ground};
}

export function transportStatus(w){
 const t=w.transport,h=w.helicopter;
 const status={action:null,reason:'disabled',candidateIds:[],dropX:null,dropY:null,holdProgress:0};
 if(!t)return status;
 if(w.paused||w.result)return {...status,reason:'paused-or-finished'};
 if(h.hp<=0)return {...status,reason:'aircraft-unavailable'};
 if(t.descent)return {...status,reason:'rappelling',dropX:t.descent.x,dropY:t.descent.groundY};
 if(t.boardingIds.length)return {...status,reason:'boarding',candidateIds:[...t.boardingIds]};
 if(!settled(h))return {...status,reason:'aircraft-moving'};
 const ground=groundY(w.level,h.x);
 if(h.grounded){
  if(t.passengerIds.length)return {...status,action:'unload',reason:'ready',dropX:h.x,dropY:ground};
  const ids=w.units.filter(unit=>!unit.transportState&&canBoard(w,unit)&&Math.abs(unit.x-h.x)<=TRANSPORT_RULES.pickupRange)
   .sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x)||a.id-b.id)
   .slice(0,TRANSPORT_RULES.capacity).map(unit=>unit.id);
  if(ids.length)return {...status,action:'board',reason:'ready',candidateIds:ids};
  return {...status,reason:'no-eligible-troops'};
 }
 if(!t.passengerIds.length)return {...status,reason:'land-to-board'};
 if(!stableRappel(w))return {...status,reason:'unsafe-drop'};
 if(t.rappelNeedsRelease)return {...status,reason:'release-to-rappel'};
 return {...status,action:'rappel',reason:'ready',dropX:h.x,dropY:ground,holdProgress:Math.min(1,t.holdTime/TRANSPORT_RULES.rappelHold)};
}

const byId=(w,id)=>w.units.find(unit=>unit.id===id);
export function clearRocketAim(unit){
 if(unit.type!=='rocket')return;
 Object.assign(unit,{
  rocketAimTime:0,rocketAimAngle:null,rocketAirAim:null,rocketGoal:null,rocketTargetId:null,
  rocketTargetKind:null,rocketAssignment:null,rocketAllocation:null,lastRocketAt:null,lastRocketAngle:null,
 });
 delete unit.passengerRocketFacing;
}
function release(w,unit,x,y,expectedState){
 if(!unit||unit.transportState!==expectedState)return;
 clearRocketAim(unit);
 const boardedWest=unit.airliftBoardedWest;
 delete unit.airliftBoardedWest;
 delete unit.transportState;
 if(unit.hp<=0)return;
 Object.assign(unit,{x,y,observedVelocity:0,state:'march',mode:'walk'});
 // TR-04: only a real ground release consumes the western boarding credit.
 const route=w.airlift;
 if(route&&boardedWest&&unit.team===0&&x>=route.dropFrom&&x<=route.dropTo&&
  Object.hasOwn(route.delivered,unit.type))route.delivered[unit.type]=true;
}

export function releaseTransport(w){
 if(!w?.transport)return;
 w.transport.holdTime=0;
 w.transport.rappelNeedsRelease=false;
}

export function requestTransport(w){
 const status=transportStatus(w);
 const t=w.transport;
 if(status.action==='board'){
  t.boardingX=w.helicopter.x;
  t.boardingIds=[...status.candidateIds];
  for(const id of t.boardingIds){
   const unit=byId(w,id);
   Object.assign(unit,{transportState:'boarding',state:'march',mode:'walk',rifleAimAngle:null});
   // RC-02: boarding breaks aim continuity but does not reset the reload.
   clearRocketAim(unit);
  }
 }else if(status.action==='unload'){
  for(const id of t.passengerIds)release(w,byId(w,id),status.dropX,status.dropY,'aboard');
  t.passengerIds=[];
 }else return {...status,accepted:false};
 t.holdTime=0;
 return {...status,accepted:true};
}

function cancelBoarding(w){
 const t=w.transport;
 for(const id of t.boardingIds){
  const unit=byId(w,id);
  if(unit)delete unit.transportState;
 }
 t.boardingIds=[];
 t.boardingX=null;
}

export function resolveTransportLoss(w,emit){
 const t=w.transport,h=w.helicopter;
 if(!t||h.hp>0)return;
 cancelBoarding(w);
 for(const id of t.passengerIds){
  const unit=byId(w,id);
  if(!unit)continue;
  clearRocketAim(unit);
  delete unit.transportState;
  delete unit.airliftBoardedWest;
  unit.x=h.x;
  unit.y=groundY(w.level,h.x);
  if(unit.hp>0){
   unit.hp=0;
   emit({type:'transportCasualty',unitId:id,team:unit.team});
  }
 }
 t.passengerIds=[];
 t.holdTime=0;
}

export function stepTransport(w,dt,held,walk,emit){
 const t=w.transport,h=w.helicopter;
 if(!t)return;
 resolveTransportLoss(w,emit);
 if(!held)releaseTransport(w);
 t.passengerIds=t.passengerIds.filter(id=>{
  const unit=byId(w,id);
  if(unit?.hp>0)return true;
  if(unit){
   delete unit.transportState;
   delete unit.airliftBoardedWest;
  }
  return false;
 });
 if(t.descent){
  const descent=t.descent,unit=byId(w,descent.unitId);
  if(held&&(!stableRappel(w)||Math.abs(h.x-descent.x)>TRANSPORT_RULES.pickupDrift))t.rappelNeedsRelease=true;
  descent.y=Math.min(descent.groundY,descent.y+TRANSPORT_RULES.rappelSpeed*dt);
  if(descent.y>=descent.groundY||!(unit?.hp>0)){
   release(w,unit,descent.x,descent.groundY,'rappelling');
   t.descent=null;
  }
  return;
 }
 if(t.boardingIds.length){
  if(!h.grounded||!settled(h)||Math.abs(h.x-t.boardingX)>TRANSPORT_RULES.pickupDrift){
   cancelBoarding(w);
   return;
  }
  t.boardingIds=t.boardingIds.filter(id=>{
   const unit=byId(w,id);
   if(!unit||!canBoard(w,unit)){
    if(unit)delete unit.transportState;
    return false;
   }
   if(w.systems.troops)walk(w,unit,h.x,Math.abs(unit.velocity)*dt);
   if(Math.abs(unit.x-h.x)>TRANSPORT_RULES.boardingTolerance)return true;
   unit.transportState='aboard';
   if(w.airlift)unit.airliftBoardedWest=h.x<w.airlift.pickupBefore;
   unit.observedVelocity=0;
   t.passengerIds.push(id);
   return false;
  });
  if(!t.boardingIds.length)t.boardingX=null;
  return;
 }
 if(held&&t.holdTime>0&&!stableRappel(w))t.rappelNeedsRelease=true;
 if(!held||transportStatus(w).action!=='rappel'){
  t.holdTime=0;
  return;
 }
 t.holdTime+=dt;
 if(t.holdTime+1e-8<TRANSPORT_RULES.rappelHold)return;
 t.holdTime=0;
 const unitId=t.passengerIds.shift();
 const unit=byId(w,unitId);
 clearRocketAim(unit);
 unit.transportState='rappelling';
 t.descent={unitId,...rappelSite(w)};
}
