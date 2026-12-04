// CAP-01/03, CP-02: recover unresolved objectives; never grant capture to rockets.
import {purchaseStatus,purchaseUnit,SUPPLY_RULES} from '../economy/supply.js?v=2.2.0';
export function nearestEnemyBase(unit,bases){
 return bases.filter(b=>b.team!==unit.team).sort((a,b)=>Math.abs(a.x-unit.x)-Math.abs(b.x-unit.x)||(a.x-b.x)*(unit.team===0?1:-1))[0]??null;
}
export function rocketSupportGoal(unit,bases){
 if(unit.type!=='rocket'||unit.guardBase!==null)return null;
 const base=nearestEnemyBase(unit,bases);return base?base.x-(unit.team===0?1:-1)*300:null;
}
const living=(w,team)=>w.units.filter(u=>u.hp>0&&u.team===team);
function retiree(w,team){return living(w,team).filter(u=>u.type==='rocket'&&u.guardBase===null&&!u.transportState).sort((a,b)=>Number(!!a.platoonId)-Number(!!b.platoonId)||a.hp-b.hp||a.id-b.id)[0]??null;}
export function captureRecruitmentStatus(w,team=0){
 if(![0,1].includes(team))return 'invalid-faction';
 if(w.paused||w.result)return 'paused-or-finished';
 if(!w.bases.some(b=>b.team!==team))return 'no-capture-objective';
 const count=living(w,team).length;
 if(count>SUPPLY_RULES.unitLimit)return 'unit-limit';
 if(count===SUPPLY_RULES.unitLimit&&!retiree(w,team))return 'no-field-rocketeer';
 return purchaseStatus(w.commanders[team].supply,'rifle',count-(count===SUPPLY_RULES.unitLimit?1:0));
}
// Explicit player command. Retirement and the normal HQ purchase are atomic;
// failed/paused/unaffordable orders never discard an existing paid soldier.
export function recruitCaptureRifle(w,team=0,spawn,emit=()=>{}){
 const reason=captureRecruitmentStatus(w,team);if(reason!=='ready')return {unit:null,reason};
 const count=living(w,team).length,victim=count===SUPPLY_RULES.unitLimit?retiree(w,team):null;
 const result=purchaseUnit(w.commanders[team].supply,'rifle',count-(victim?1:0),()=>{
  const unit=spawn(team,'rifle',w.commanders[team].rules.spawnX);if(!unit)return null;
  unit.order={role:'advance',captureReinforcement:true};
  if(victim){victim.hp=0;victim.retired=true;emit({type:'unitRetired',team,unitId:victim.id,refund:0});}
  return unit;
 });
 if(result.unit)emit({type:'captureRecruit',team,unitId:result.unit.id,retiredId:victim?.id??null});
 return result;
}
