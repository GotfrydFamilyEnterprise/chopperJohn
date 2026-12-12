import {prunePlatoons,createPlatoonState,createSergeant,updatePlatoons,activePlatoons,platoonOrder,groupFor,permitsEngagement,PLATOON_TACTICS} from '../ai/platoons.js?v=2.4.0';
import {planTerrainRocket} from '../terrain/ballistics.js?v=2.4.2';
import {planAirShot} from '../combat/airInterception.js?v=2.2.0';
// CP-02/03: pure campaign battlefield. UI injects input/orders; no DOM, storage or clock.
import {validateBattlefield,campaignPlatoonTactic} from './definition.js?v=2.4.1';
import {groundY,terrainContact,visible,walkSurface} from '../terrain/heightfield.js?v=2.2.0';
import {allocateSplash} from '../terrain/splash.js?v=2.2.0';
import {infantryTarget,rifleRound,rifleBearing,updateGroundRocket} from '../combat/groundInfantry.js?v=2.4.2';
import {createSoldier} from '../units/soldierCommon.js?v=2.2.0';
import {createRandom,applyDamage,stationedBase,resolveRifleHit} from '../combat/weapons.js?v=2.2.0';
import {createBase} from '../bases/baseCommon.js?v=2.2.0';
import {assignDefender,releaseDeadDefenders,refreshOccupation,occupied} from '../bases/forwardBase.js?v=2.2.0';
import {rifleAssaultBase,rifleHoldBase} from '../bases/assaultOrders.js?v=2.2.0';
import {capturePoint,rocketDefenseBlast,updateTakeover,headquartersResult} from '../bases/takeover.js?v=2.2.0';
import {createCommander,updateCommander,commanderMovementOrder} from '../ai/redCommander.js?v=2.2.0';
import {purchaseUnit,accrueSupply} from '../economy/supply.js?v=2.2.0';
import {rocketSupportGoal,recruitCaptureRifle} from '../ai/assaultRecovery.js?v=2.4.0';
import {createHelicopter,updateHelicopter,repairHelicopter,turnHelicopter,damageHelicopter} from '../aircraft/helicopter.js?v=2.2.0';
import {updateAircraftSupport} from '../aircraft/aircraftSupport.js?v=2.2.0';
import {updateHelicopterGun,resolveHelicopterHit} from '../combat/helicopterGun.js?v=2.2.0';
import {allocateRocketTargets} from '../combat/rocketAllocation.js?v=2.2.0';
import {updatePrioritizedRocket} from '../combat/targetPriority.js?v=2.2.0';
import {stepBattleRocket,helicopterBurstDamage} from '../combat/airRocketFlight.js?v=2.2.0';
import {segmentBox,soldierBox,boxDistance,lerpAircraft} from '../combat/collision2d.js?v=2.2.0';
import {createTransportState,isFieldUnit,resolveTransportLoss,stepTransport} from './transport.js?v=2.4.2';
import {releasePassengerRocket,stepPassengerRockets} from './passengerRockets.js?v=2.4.2';
export const CAMPAIGN_STEP=1/120;
export const CAMPAIGN_BALANCE=Object.freeze({id:'campaign-v1',blastRadius:40,damageModel:'shared'});
export function record(w,e){if(e.type==='breach'||e.type==='captured'){const base=w.bases.find(b=>b.x===e.baseX);w.metrics[e.type==='breach'?'breaches':'captures'].push({time:w.time,baseId:base?.id,team:e.team});}w.events.push({tick:w.tick,time:w.time,...e});if(w.events.length>512)w.events.shift();}
export function spawn(w,team,type,x){const u={...createSoldier(w.nextId++,team,type,x,groundY(w.level,x)),mode:'walk',shotsFired:0,firstShotAt:null,damageTaken:0};w.units.push(u);return u;}
export function createWorld(input,{seed=input.seed,systems={},platoons=false,transport=false}={}){
 const level=validateBattlefield(input);if(!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw Error('Invalid seed');
 const w={level,seed,time:0,tick:0,nextId:1,nextRoundId:1,paused:false,result:null,units:[],bases:level.bases.map(b=>({...createBase(b.x,b.team,b.type==='hq'),id:b.id,y:groundY(level,b.x)})),projectiles:[],effects:[],events:[],random:createRandom(seed),airRandom:createRandom(seed^0xa17c9e33),stats:{rifleShots:0,rocketShots:0,helicopterShots:0,damage:0,repairs:0},metrics:{firstShot:[null,null],breaches:[],captures:[]},systems:{flight:true,troops:true,weapons:true,projectiles:true,damage:true,repairs:true,commanders:true,platoonRecruitment:false,rifleHold:true,takeover:true,...systems}};
 for(const p of level.terrain.points)Object.freeze(p);Object.freeze(level.terrain.points);Object.freeze(level.terrain);Object.freeze(level.world);Object.freeze(level);
 w.groundPlans=new Map();w.airPlans=new Map();
 w.planGround=(layout,u,t,error=0)=>{const key=[u.team,u.x,u.y,u.rocketFacing,u.rocketShoulderY,t.x,t.observedVelocity||0,error].join(':');if(!w.groundPlans.has(key)){if(w.groundPlans.size>8192)w.groundPlans.clear();w.groundPlans.set(key,planTerrainRocket(layout,u,t,error));}const p=w.groundPlans.get(key);return p?{...p}:null;};
 w.planAir=(u,h)=>{const key=[u.team,u.x,u.y,h.x,h.y,h.observedVx,h.observedVy].join(':');if(!w.airPlans.has(key))w.airPlans.set(key,planAirShot(u,h));return w.airPlans.get(key);};
 if(transport)w.transport=createTransportState();
 if(level.airlift)w.airlift={...level.airlift,delivered:{rifle:false,rocket:false}};
 w.platoons=createPlatoonState(platoons);
 w.platoons.redStrategy=campaignPlatoonTactic(level,1);
 w.helicopter=createHelicopter(groundY(level,level.helipad.x),1,level.helipad.x);
 w.commanders=[0,1].map(team=>{const f=level.factions.find(f=>f.team===team),hq=w.bases.find(b=>b.main&&b.team===team),enemy=w.bases.find(b=>b.main&&b.team!==team);const c=createCommander(team,{rules:{hqX:hq.x,spawnX:f.spawnX,rallyX:f.rallyX,defenseX:f.defenseX,goalX:enemy.x-(team===0?60:-60)},compositions:{intercept:f.wave,assault:{rifle:f.wave.rifle,rocket:f.wave.rocket+1},defense:{rifle:3,rocket:1}}});c.supply.balance=f.supply;if(team===0)c.strategy={mode:'MANUAL',label:'Manual deployment'};return c;});
 for(const f of level.factions)for(const initial of f.opening){const u=spawn(w,f.team,initial.type,initial.x);u.order={role:initial.order==='garrison'?'garrison':'opening-assault'};}
 return w;
}
export function buyInfantry(w,type){if(w.paused||w.result)return {unit:null,reason:'paused-or-finished'};const c=w.commanders[0];return purchaseUnit(c.supply,type,w.units.filter(u=>u.hp>0&&u.team===0).length,kind=>{const u=spawn(w,0,kind,c.rules.spawnX);u.order={role:'garrison'};record(w,{type:'purchase',unitId:u.id,kind});return u;});}
export function buySergeant(w,team=0,strategy=campaignPlatoonTactic(w.level,team)){return createSergeant(w,team,{strategy},(team,type,x)=>spawn(w,team,type,x),e=>record(w,e));}
export function buyCaptureRifle(w,team=0){return recruitCaptureRifle(w,team,(t,k,x)=>spawn(w,t,k,x),e=>record(w,e));}
function fieldUnits(w){return w.transport?w.units.filter(isFieldUnit):w.units;}
function groundTarget(w,u,units,includeBases=false){
 const g=groupFor(w,u),policy=g?PLATOON_TACTICS[g.strategy]:null;
 if(includeBases&&policy?.fortification){
  const dir=u.team===0?1:-1,bases=w.bases.filter(b=>b.team!==u.team&&b.defensePoints>0&&(b.x-u.x)*dir>=225&&Math.abs(b.x-u.x)<=policy.rocketRange).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x));
  for(const b of bases){const target={kind:'base',id:'base:'+b.id,x:b.x,y:b.y,team:b.team,hp:b.defensePoints,observedVelocity:0};if(permitsEngagement(w,u,target)&&w.planGround(w.level,u,target))return target;}
 }
 const target=infantryTarget(w.level,u,units,includeBases?w.bases:[],w.planGround);return permitsEngagement(w,u,target)?target:null;
}
export function turnAircraft(w){
 if(w.paused||w.result||!turnHelicopter(w.helicopter))return false;
 releasePassengerRocket(w);
 return true;
}
export function aircraftGround(w,x){const xs=[x-32,x,x+32,...w.level.terrain.points.filter(([a])=>a>x-32&&a<x+32).map(([a])=>a)];return Math.min(...xs.map(a=>groundY(w.level,a)));}
function damage(w,u,amount,weapon,extra={}){const hit=applyDamage(u,amount);u.damageTaken=(u.damageTaken||0)+hit.amount;w.stats.damage+=hit.amount;record(w,{type:'damage',weapon,...hit,...extra});return hit;}
export function explode(w,p,point){
 const units=fieldUnits(w),radius=CAMPAIGN_BALANCE.blastRadius;w.effects.push({...point,age:0,kind:'blast',radius});record(w,{type:'explosion',x:point.x,y:point.y,team:p.team});
 if(!w.systems.damage)return;
 // Protected bunkers receive their original single shared event, before breach.
 for(const b of w.bases)if(!b.main&&b.team!==p.team&&boxDistance(point,{left:b.x-80,right:b.x+80,top:b.y-70,bottom:b.y})<=25){const guards=units.filter(u=>stationedBase(u,[b]));if(guards.length){b.coverFlash=.2;damage(w,guards[Math.floor(w.random()*guards.length)],1/3,'rocket',{covered:true,baseId:b.id});}}
 const candidates=units.filter(u=>u.hp>0&&u.team!==p.team&&!stationedBase(u,w.bases)).map(u=>({u,d:Math.hypot(u.x-point.x,u.y-point.y)})).filter(({u,d})=>d<radius&&visible(w.level,{x:point.x,y:point.y-.1},{x:u.x,y:u.y-20}));
 const allocation=allocateSplash(candidates.map(({u,d})=>({id:u.id,falloff:1-d/radius})),w.random,'shared');
 for(const share of allocation.shares)damage(w,w.units.find(u=>u.id===share.id),share.amount,'rocket',{covered:false,allocated:share.amount,budget:allocation.budget});
 if(w.systems.takeover)for(const e of rocketDefenseBlast(point,p.team,w.bases))record(w,e);
}
function choices(w,units){return allocateRocketTargets(w.transport?units.filter(u=>u.transportState!=='boarding'):units,w.helicopter.hp>0?w.helicopter:null,{stagger:true,airPlanner:w.planAir,groundSelector:u=>groundTarget(w,u,units,true)});}
function move(w,u,goal,distance){const old=u.x;let next=walkSurface(w.level,u.x,Math.sign(goal-u.x)*Math.min(distance,Math.abs(goal-u.x)));next=Math.max(Math.min(old,goal),Math.min(Math.max(old,goal),next));u.x=Math.max(40,Math.min(w.level.world.width-40,next));u.y=groundY(w.level,u.x);u.phase=((u.phase+(u.x-old)*(u.team===0?1:-1)/44)%1+1)%1;u.observedVelocity=(u.x-old)/CAMPAIGN_STEP;}
function shot(w,u,p,weapon){if(w.metrics.firstShot[u.team]===null)w.metrics.firstShot[u.team]=w.time;p.id=w.nextRoundId++;w.projectiles.push(p);u.shotsFired++;if(u.firstShotAt===null)u.firstShotAt=w.time;w.stats[weapon==='rifle'?'rifleShots':'rocketShots']++;record(w,{type:'launch',weapon,team:u.team,shooterId:u.id,targetKind:p.targetKind??'ground',...p});}
function contactUnit(p,a,b,u){return segmentBox(a,b,p.kind==='helicopterBullet'?soldierBox(u):{left:u.x-7,right:u.x+7,top:u.y-54,bottom:u.y-8});}
function advanceProjectiles(w,previousHelicopter,units){
 w.projectiles=w.projectiles.filter(p=>{
  if(p.kind==='rocket'||p.kind==='airRocket'){
   const start=p.age,end=Math.min(p.flightTime,start+CAMPAIGN_STEP),a={x:p.x,y:p.y},b={x:p.originX+p.vx*end,y:p.originY+p.vy*end+120*end*end},terrain=terrainContact(w.level,a,b);
   let e=stepBattleRocket(p,CAMPAIGN_STEP,previousHelicopter,w.helicopter,groundY(w.level,b.x));
   const hitAge=terrain?start+(end-start)*terrain.t:Infinity;
   if(terrain&&(!e||hitAge<=e.age+1e-9)){p.age=hitAge;p.x=terrain.x;p.y=terrain.y;p.done=true;e={x:p.x,y:p.y,age:hitAge,cause:'ground',team:p.team,hull:lerpAircraft(previousHelicopter,w.helicopter,(hitAge-start)/CAMPAIGN_STEP)};}
   if(e){explode(w,p,e);if(w.systems.damage){const amount=helicopterBurstDamage(e,w.helicopter);if(amount){const dealt=damageHelicopter(w.helicopter,amount);record(w,{type:'helicopterDamage',amount:dealt,cause:e.cause});}}return false;}return true;
  }
  const delay=Math.min(p.spawnDelay||0,CAMPAIGN_STEP);p.spawnDelay=Math.max(0,(p.spawnDelay||0)-CAMPAIGN_STEP);const dt=Math.min(CAMPAIGN_STEP-delay,p.ttl??2);if(dt<=0)return p.ttl>0;
  const a={x:p.originX??p.x,y:p.originY??p.y},b={x:p.x+p.vx*dt,y:p.y+p.vy*dt};delete p.originX;delete p.originY;const terrain=terrainContact(w.level,a,b);let first=terrain?.t??Infinity,victim=null;
  for(const u of units)if(u.hp>0&&u.team!==p.team){const t=contactUnit(p,a,b,u);if(t!==null&&t<first){first=t;victim=u;}}
  p.age+=dt;p.ttl-=dt;p.x=b.x;p.y=b.y;
  if(victim){const hit=w.systems.damage?(p.kind==='helicopterBullet'?resolveHelicopterHit(victim,w.bases,w.airRandom):resolveRifleHit(victim,w.bases,w.random)):{id:victim.id,amount:0,hp:victim.hp};victim.damageTaken=(victim.damageTaken||0)+hit.amount;w.stats.damage+=hit.amount;w.effects.push({x:victim.x,y:victim.y-32,kind:'hit',age:0});record(w,{type:'damage',weapon:p.kind==='helicopterBullet'?'helicopter':'rifle',...hit});return false;}
  if(terrain){record(w,{type:'terrainBlocked',weapon:p.kind});return false;}return p.ttl>0&&p.x>=0&&p.x<=w.level.world.width;
 });
}
export function stepWorld(w,input={},count=1){
 if(!Number.isInteger(count)||count<0||count>36000)throw Error('Invalid step count');
 for(let n=0;n<count;n++){
  if(w.paused||w.result)break;prunePlatoons(w);const dt=CAMPAIGN_STEP;w.airPlans.clear();w.tick++;w.time=w.tick*dt;const oldH={...w.helicopter};
  if(w.systems.flight){updateHelicopter(w.helicopter,input,dt,x=>aircraftGround(w,x),w.level.world.width,{respawn:false,damage:w.systems.damage});}
  if(w.transport)stepTransport(w,dt,!!input.transport,move,e=>record(w,e));
  if(w.systems.commanders){accrueSupply(w.commanders[0].supply,dt);updateCommander(w.commanders[1],dt,[...fieldUnits(w)],w.bases,(type,x)=>{const u=spawn(w,1,type,x);return u;},w.helicopter,{fieldPurchases:!w.platoons.enabled});}
  if(w.platoons.enabled){
   if(w.systems.commanders){const groups=activePlatoons(w,1),recipe=w.level.factions.find(f=>f.team===1).wave;if(groups.length<2&&!groups.some(g=>g.phase==='rally')&&w.units.filter(u=>u.hp>0&&u.team===1).length+recipe.rifle+recipe.rocket<=15)buySergeant(w,1,w.platoons.redStrategy);}
   updatePlatoons(w,(team,type,x)=>spawn(w,team,type,x),e=>record(w,e),{purchases:w.systems.commanders||w.systems.platoonRecruitment});
  }
  if(w.systems.repairs){const before=w.helicopter.hp;repairHelicopter(w.helicopter,dt,groundY(w.level,w.level.helipad.x));w.stats.repairs+=Math.max(0,w.helicopter.hp-before);}
  if(w.systems.flight)updateAircraftSupport(w.helicopter,dt,w.commanders[0].supply,{fire:!!input.fire,rearm:w.systems.repairs,replace:w.systems.commanders,ground:groundY(w.level,w.level.helipad.x)});
  if(w.systems.weapons)for(const p of updateHelicopterGun(w.helicopter,!!input.fire,dt,oldH)){p.id=w.nextRoundId++;w.projectiles.push(p);w.stats.helicopterShots++;}
  const units=fieldUnits(w);
  const platoonOrders=new Map(units.filter(u=>u.hp>0).map(u=>[u.id,platoonOrder(w,u)]));
  const beforeChoices=w.systems.weapons?choices(w,units):new Map(),targets=new Map(units.filter(u=>u.hp>0).map(u=>[u.id,!w.systems.weapons?null:u.type==='rocket'?beforeChoices.get(u.id)?.target:groundTarget(w,u,units)]));
  for(const u of units)if(u.hp>0&&u.transportState!=='boarding'){u.hitFlash=Math.max(0,u.hitFlash-dt);u.observedVelocity=0;u.y=groundY(w.level,u.x);
   if(u.guardBase===null&&!u.platoonId&&!u.order?.captureReinforcement)for(const b of w.bases)if(!b.main&&b.team===u.team&&(b.x-u.x)*(u.team===0?1:-1)<=100&&(b.x-u.x)*(u.team===0?1:-1)>=-80&&assignDefender(b,u))break;
   const engaging=!!targets.get(u.id),formation=platoonOrders.get(u.id),order=formation?null:commanderMovementOrder(w.commanders[u.team],u,units,dt),speed=Math.min(Math.abs(u.velocity)*(engaging?(u.type==='rifle'?.42:0):formation?.sprint?2:1),formation?.speed??order?.maxSpeed??Infinity);u.sprinting=!!formation?.sprint&&!engaging;u.withdrawing=!!formation?.withdraw;
   if(w.systems.troops){let goal=u.team===0?w.level.world.width-40:40;
    if(u.guardBase!==null){const b=w.bases.find(b=>b.x===u.guardBase);goal=b.x+(u.type==='rocket'?0:u.guardSlot===0?-43:43);move(w,u,goal,Math.abs(u.velocity)*dt*(engaging?(u.type==='rifle'?.42:0):1));if(Math.abs(u.x-goal)<1e-6){u.arrived=true;b.slots[u.type][u.guardSlot]=u.id;}}
    else{
     const dir=u.team===0?1:-1;
     const b=w.systems.takeover&&(!formation||formation.allowCapture)?rifleAssaultBase(u,w.bases):null;
     let support=w.systems.takeover&&!formation?rocketSupportGoal(u,w.bases):null;
     // FOB-03: a garrison rocket must be able to walk into reservation range.
     if(support!==null&&u.order?.role==='garrison'&&w.bases.some(base=>
      !base.main&&base.team===u.team&&(base.x-u.x)*dir>=0&&
      base.reservations.rocket[0]===null&&base.slots.rocket[0]===null))support=null;
     if(formation)goal=formation.goalX;else if(support!==null)goal=support;
     const hold=w.systems.takeover&&w.systems.rifleHold&&!formation?.withdraw?rifleHoldBase(u,w.bases):null;
     if(hold)goal=dir*Math.min(goal*dir,(hold.x-dir*120)*dir);
     if(b)goal=formation?Math.max(formation.captureMin,Math.min(formation.captureMax,capturePoint(b,u.team))):capturePoint(b,u.team);
     const recovering=support!==null&&(goal-u.x)*dir<0&&!engaging;
     move(w,u,goal,(b?Math.abs(u.velocity)*(engaging?.42:formation?.sprint?2:1):recovering?Math.abs(u.velocity):speed)*dt);
    }
   }
   u.mode='walk';u.state=engaging?(u.type==='rifle'?'fireWalk':'fireStop'):u.arrived?'guard':'march';
  }
  const afterChoices=w.systems.weapons?choices(w,units):new Map();
  for(const u of units)if(u.hp>0&&u.transportState!=='boarding'){const choice=afterChoices.get(u.id);if(u.type==='rifle'){
    const target=w.systems.weapons?groundTarget(w,u,units):null;u.rifleAimAngle=rifleBearing(u,target);u.fireCooldown=Math.max(0,u.fireCooldown-dt);if(target&&u.fireCooldown<=1e-8){shot(w,u,rifleRound(u,target),'rifle');u.fireCooldown=.32;}
   }else if(w.systems.weapons){u.rocketAssignment=choice?.kind??null;u.rocketAllocation=choice?.allocation??null;let p;
    if(choice?.kind==='air'){p=updatePrioritizedRocket(u,choice,dt,w.random,w.airRandom);u.rocketAimAngle=u.rocketGoal?Math.atan2(u.rocketGoal.vy,u.rocketGoal.vx):null;}
    else{const kind=choice?.kind??null;if(u.rocketTargetKind!==kind){u.rocketTargetId=null;u.rocketAimTime=0;}u.rocketTargetKind=kind;p=updateGroundRocket(w.level,u,choice?.target??null,dt,w.time,w.random,w.planGround);}
    if(p)shot(w,u,p,'rocket');
   }
  }
  if(w.transport)stepPassengerRockets(w,units,dt,!!input.passengerRocket,shot);
  if(w.systems.projectiles)advanceProjectiles(w,oldH,units);
  if(w.transport)resolveTransportLoss(w,e=>record(w,e));
  w.effects=w.effects.filter(e=>(e.age+=dt)<.65);const alive=new Set(w.units.filter(u=>u.hp>0).map(u=>u.id));
  for(const b of w.bases){b.coverFlash=Math.max(0,(b.coverFlash||0)-dt);if(!b.main){releaseDeadDefenders(b,alive);refreshOccupation(b);b.flagProgress=Math.max(0,Math.min(1,b.flagProgress+(occupied(b)||b.everCaptured?1:-1)*dt*.8));}}
  if(w.systems.takeover){const events=w.bases.map(b=>updateTakeover(b,units,dt)).filter(Boolean);for(const e of events)record(w,e);w.result=headquartersResult(events,w.time);if(w.result)releasePassengerRocket(w);}
 }
 return w;
}
export function worldSnapshot(w){return {...(w.airlift?{airlift:structuredClone(w.airlift)}:{}),...(w.transport?{transport:structuredClone(w.transport)}:{}),levelId:w.level.id,seed:w.seed,tick:w.tick,time:w.time,paused:w.paused,result:structuredClone(w.result),units:structuredClone(w.units),bases:structuredClone(w.bases),helicopter:{...w.helicopter},projectiles:structuredClone(w.projectiles),events:structuredClone(w.events),stats:{...w.stats},metrics:structuredClone(w.metrics),platoons:structuredClone(w.platoons),commanders:structuredClone(w.commanders),randomState:w.random.state(),airRandomState:w.airRandom.state()};}
