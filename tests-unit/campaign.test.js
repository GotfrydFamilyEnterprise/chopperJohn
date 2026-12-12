import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {validateBattlefield,validateCampaign} from '../docs/js/battlefield/campaign/definition.js';
import {readProgress,completeLevel,unlocked,PROGRESS_KEY} from '../docs/js/battlefield/campaign/progress.js';
import {createWorld,stepWorld,worldSnapshot,buyInfantry,explode,aircraftGround,turnAircraft} from '../docs/js/battlefield/campaign/world.js';
import {groundY} from '../docs/js/battlefield/terrain/heightfield.js';
import {updateHelicopter,createHelicopter,parkedOnPad} from '../docs/js/battlefield/aircraft/helicopter.js';
import {spawn,buyCaptureRifle,buySergeant} from '../docs/js/battlefield/campaign/world.js';
import {captureRecruitmentStatus,recruitCaptureRifle} from '../docs/js/battlefield/ai/assaultRecovery.js';
import {TRANSPORT_RULES,releaseTransport,requestTransport,transportStatus} from '../docs/js/battlefield/campaign/transport.js';
import {passengerRocketStatus,releasePassengerRocket} from '../docs/js/battlefield/campaign/passengerRockets.js';
import {labRocketSpread,planTerrainRocket} from '../docs/js/battlefield/terrain/ballistics.js';
import {createSquad,addMember} from '../docs/js/battlefield/ai/squads.js';
const data=id=>JSON.parse(readFileSync('docs/campaign/'+id+'.json'));const manifest=()=>validateCampaign(data('campaign'));
test('CP-01 both JSON battlefields validate/clone, malformed maps/profile/footprints/factions rejected',()=>{
 for(const id of ['first-assault','ridgeline']){const d=data(id),v=validateBattlefield(d);assert.deepEqual(validateBattlefield(v),v);d.world.width=999;assert.notEqual(v.world.width,999);}
 for(const mutate of [d=>d.schemaVersion=2,d=>d.balanceProfile='god',d=>d.bases[1].id=d.bases[0].id,d=>d.bases[1].team=0,d=>d.bases[2].x=1500,d=>d.helipad.x=1400,d=>d.helipad.id=' ',d=>d.factions[0].controller='ai',d=>d.factions[1].team=0,d=>d.factions[0].supply=999,d=>d.factions[1].opening.pop(),d=>d.factions[1].wave.rocket=0,d=>d.objective.target='blue-hq',d=>d.world.width=Infinity]){const d=data('ridgeline');mutate(d);assert.throws(()=>validateBattlefield(d));}
 assert.throws(()=>validateCampaign({...data('campaign'),levels:[{id:'../bad',name:'Bad',file:'../bad.json'}]}));
});
test('CP-04 progression only unlocks from valid blue victories; corrupt/blocked storage and replay are safe',()=>{
 const c=manifest(),map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};const p=readProgress(storage,c);assert.ok(unlocked(c,p,'first-assault'));assert.equal(unlocked(c,p,'ridgeline'),false);assert.equal(completeLevel(c,p,'ridgeline',{winner:0},storage),false);assert.equal(completeLevel(c,p,'first-assault',{winner:1},storage),false);assert.equal(completeLevel(c,p,'first-assault',{winner:null},storage),false);
 assert.ok(completeLevel(c,p,'first-assault',{winner:0},storage));assert.ok(unlocked(c,p,'ridgeline'));completeLevel(c,p,'first-assault',{winner:0},storage);assert.equal(p.completed.length,1);assert.deepEqual(readProgress(storage,c),p);
 map.set(PROGRESS_KEY,'bad');assert.deepEqual(readProgress(storage,c),{completed:[]});map.set(PROGRESS_KEY,JSON.stringify({schemaVersion:1,completed:['ridgeline']}));assert.deepEqual(readProgress(storage,c),{completed:[]});
 const bad={getItem:()=>{throw Error();},setItem:()=>{throw Error();}};const session=readProgress(bad,c);assert.equal(completeLevel(c,session,'first-assault',{winner:0},bad),false);assert.ok(unlocked(c,session,'ridgeline'));
});
test('CP-02 fresh armies/economy, manual blue, paid red, pause and seed replay on both maps',()=>{
 for(const id of ['first-assault','ridgeline']){const a=createWorld(data(id)),b=createWorld(data(id));assert.equal(a.units.length,10);assert.ok(a.bases.filter(x=>!x.main).every(x=>x.state==='UNCLAIMED'));assert.deepEqual(a.commanders.map(c=>c.supply.balance),[120,120]);stepWorld(a,{},1200);for(let i=0;i<10;i++)stepWorld(b,{},120);assert.deepEqual(worldSnapshot(a),worldSnapshot(b));assert.equal(a.commanders[0].supply.purchases,0);assert.ok(a.commanders[1].supply.purchases>0);const bought=buyInfantry(a,'rocket');assert.ok(bought.unit);assert.equal(a.commanders[0].supply.spent,60);assert.equal(buyInfantry(a,'rifle').reason,'deployment-cooldown');a.paused=true;const paused=worldSnapshot(a);stepWorld(a,{},100);assert.deepEqual(worldSnapshot(a),paused);assert.equal(buyInfantry(a,'rifle').unit,null);}
});
test('CP-03 troops follow terrain at bounded speed and real cover blocks bullets; free guard reservations become real posts',()=>{
 const w=createWorld(data('ridgeline'),{systems:{commanders:false,weapons:false,flight:false,repairs:false}});const u=w.units[0];u.x=1350;u.y=groundY(w.level,u.x);u.order={role:'advance'};for(let i=0;i<1200;i++){const old={x:u.x,y:u.y};stepWorld(w);assert.equal(u.y,groundY(w.level,u.x));assert.ok(Math.hypot(u.x-old.x,u.y-old.y)<=47/120+1e-7);}assert.ok(u.y<460);
 const flat=createWorld(data('first-assault'),{systems:{weapons:false,commanders:false,flight:false}});stepWorld(flat,{},4800);assert.ok(flat.bases.filter(b=>!b.main).every(b=>b.slots.rifle.every(id=>id!==null)&&b.slots.rocket[0]!==null));for(const b of flat.bases.filter(b=>!b.main))for(const id of Object.values(b.slots).flat()){const soldier=flat.units.find(u=>u.id===id);assert.ok(soldier.arrived&&soldier.guardBase===b.x);}
});
test('CP-02 shared exposed blast and bunker protection resolve before rocket-only breach',()=>{
 const w=createWorld(data('first-assault'),{systems:{commanders:false,weapons:false,flight:false}});stepWorld(w,{},4800);const b=w.bases.find(b=>b.id==='red-fob'),guards=w.units.filter(u=>u.guardBase===b.x&&u.arrived);const hp=guards.reduce((n,u)=>n+u.hp,0);b.defensePoints=1;explode(w,{team:0},{x:b.x,y:b.y});assert.equal(b.defensePoints,0);assert.ok(Math.abs(guards.reduce((n,u)=>n+u.hp,0)-(hp-1/3))<1e-8);const before=guards.reduce((n,u)=>n+u.hp,0);explode(w,{team:0},{x:b.x,y:b.y});assert.ok(guards.reduce((n,u)=>n+u.hp,0)<before-1/3);
});
test('CP-03 real rifle capture ends mission, freezes clocks, and new attempts reset funds/army',()=>{
 const w=createWorld(data('first-assault'),{systems:{commanders:false,weapons:false,flight:false,repairs:false}});const hq=w.bases.find(b=>b.id==='red-hq');hq.defensePoints=0;w.units=w.units.filter(u=>u.team===0);const u=w.units[0];u.guardBase=null;u.x=hq.x-60;u.y=hq.y;u.order={role:'advance'};stepWorld(w,{},500);assert.equal(w.result,null);stepWorld(w,{},200);assert.equal(w.result.winner,0);assert.ok(u.x>hq.x-60);const stopped=worldSnapshot(w);stepWorld(w,{},1200);assert.deepEqual(worldSnapshot(w),stopped);assert.equal(createWorld(data('first-assault')).commanders[0].supply.balance,120);
});
test('CP-03 helicopter terrain contact, configurable pad, repair/rearm preserve real flight controls',()=>{
 const w=createWorld(data('ridgeline'));assert.ok(aircraftGround(w,1560)<=groundY(w.level,1560));const h=createHelicopter(400,1,700);assert.ok(parkedOnPad(h,400));h.x=400;assert.equal(parkedOnPad(h,400),false);
 const flight=createHelicopter(460);flight.x=1600;flight.y=320;flight.vy=100;flight.grounded=false;updateHelicopter(flight,{},1/120,()=>300,3600);assert.equal(flight.y,277);assert.ok(flight.grounded);assert.equal(flight.hp,65);
 w.helicopter.hp=50;w.helicopter.ammo=0;stepWorld(w,{},120);assert.ok(w.helicopter.hp>54&&w.helicopter.ammo>29);stepWorld(w,{y:-1},240);assert.ok(w.helicopter.y<groundY(w.level,400)-40);const ammo=w.helicopter.ammo;stepWorld(w,{fire:true},120);assert.ok(w.helicopter.ammo<ammo);assert.ok(w.stats.helicopterShots>0);
});

// CAP-01/03, CP-02: controlled regression setups, not natural balance wins.
function recoveryWorld(team=0){const w=createWorld(data('first-assault'),{platoons:true,systems:{commanders:false,flight:false,repairs:false}});w.units=[];w.helicopter.hp=0;w.bases=w.bases.filter(b=>b.main&&b.team!==team);return w;}
for(const team of[0,1])test(`CAP-01 rocket physically recovers from beyond HQ and fires, team${team}`,()=>{
 const w=recoveryWorld(team),base=w.bases[0],u=spawn(w,team,'rocket',team===0?w.level.world.width-40:40),dir=team===0?1:-1;
 const squad=createSquad(99,'assault',{rifle:0,rocket:1},0,w.commanders[team].rules);squad.phase='advance';squad.goalX=base.x-dir*60;addMember(squad,u);w.commanders[team].squads.push(squad);
 const initial=u.x,hp=u.hp;for(let n=0;n<120*35;n++){const x=u.x;stepWorld(w);assert.ok(Math.abs(u.x-x)<=33/120+1e-7);}
 assert.ok((initial-u.x)*dir>100);assert.ok(u.shotsFired>0);assert.ok(base.defensePoints<6);assert.equal(base.team,1-team);assert.equal(base.captureProgress,0);assert.equal(u.hp,hp);
});
for(const team of[0,1])test(`PL-02 overshot platoon retains enemy objective and recovers launchers, team${team}`,()=>{
 const w=recoveryWorld(team),base=w.bases[0],edge=team===0?w.level.world.width-40:40;w.commanders[team].rules.spawnX=edge;
 const {group}=buySergeant(w,team,'siege');assert.ok(group);group.phase='advance';group.launchedAt=0;
 for(const slot of group.slots){const u=spawn(w,team,slot.type,edge);u.platoonId=group.id;u.platoonSlot=slot.index;u.order={role:'platoon',platoonId:group.id};slot.unitId=u.id;slot.joined=true;}
 for(let n=0;n<120*35&&!w.stats.rocketShots;n++)stepWorld(w);
 assert.equal(group.objectiveId,base.id);assert.ok(w.stats.rocketShots>0);assert.ok(w.units.some(u=>u.type==='rocket'&&(edge-u.x)*(team===0?1:-1)>100));
});
for(const team of[0,1])test(`CP-02 explicit capped capture recruitment pays, preserves guards and walks past friendly vacancies, team${team}`,()=>{
 const w=createWorld(data('first-assault'),{systems:{commanders:false,flight:false,repairs:false,weapons:false}});w.units=[];
 for(let i=0;i<15;i++)spawn(w,team,'rocket',w.commanders[team].rules.spawnX);
 const guard=w.units[0],base=w.bases.find(b=>!b.main&&b.team===team);guard.guardBase=base.x;const guardHP=guard.hp;
 const result=buyCaptureRifle(w,team);assert.ok(result.unit);assert.equal(result.unit.x,w.commanders[team].rules.spawnX);assert.equal(result.unit.hp,3);
 assert.equal(w.units.filter(u=>u.hp>0&&u.team===team).length,15);assert.equal(w.units.filter(u=>u.retired).length,1);assert.equal(guard.hp,guardHP);
 assert.equal(w.commanders[team].supply.spent,25);assert.equal(w.commanders[team].supply.balance,95);assert.equal(w.commanders[team].supply.ledger.length,1);assert.equal(w.commanders[team].supply.cooldown,2);
 stepWorld(w,{},120*25);assert.equal(result.unit.guardBase,null);assert.ok((result.unit.x-base.x)*(team===0?1:-1)>0);assert.equal(result.unit.order.captureReinforcement,true);
});
test('CP-02 failed/paused/finished/cooldown/poor cap orders do not retire or charge, and guards cannot be exchanged',()=>{
 for(const mode of['paused','finished','cooldown','poor','factory']){
  const w=recoveryWorld();for(let i=0;i<15;i++)spawn(w,0,'rocket',500);const account=w.commanders[0].supply;
  if(mode==='paused')w.paused=true;if(mode==='finished')w.result={winner:0};if(mode==='cooldown')account.cooldown=1;if(mode==='poor')account.balance=24;
  const before=worldSnapshot(w),r=mode==='factory'?recruitCaptureRifle(w,0,()=>null):buyCaptureRifle(w);assert.equal(r.unit,null);assert.deepEqual(worldSnapshot(w),before);
 }
 const w=recoveryWorld();for(let i=0;i<15;i++){const u=spawn(w,0,'rocket',500);u.guardBase=500;}assert.equal(captureRecruitmentStatus(w),'no-field-rocketeer');assert.equal(buyCaptureRifle(w).unit,null);
 assert.equal(captureRecruitmentStatus(w,2),'invalid-faction');
});
for(const team of[0,1])test(`CAP-03 full rocket army can recover a real HQ capture without restarting, team${team}`,()=>{
 const w=recoveryWorld(team),base=w.bases[0];w.systems.weapons=false;base.defensePoints=0;base.x=team===0?1000:1800;
 for(let i=0;i<15;i++)spawn(w,team,'rocket',team===0?w.level.world.width-40:40);
 const r=buyCaptureRifle(w,team);assert.ok(r.unit);stepWorld(w,{},120*5);assert.equal(base.team,1-team);assert.ok(Math.abs(r.unit.x-w.commanders[team].rules.spawnX)<=47*5+1e-7);
 for(let i=0;i<120*80&&!w.result;i++)stepWorld(w);assert.equal(w.result?.winner,team);assert.equal(base.team,team);assert.equal(w.commanders[team].supply.spent,25);
});
for(const team of [0,1]) test(`CAP-03/CP-02/PL-02/03 explicit capture rifle stays independent of a capped assembling platoon, team ${team}`,()=>{
 const w=recoveryWorld(team);
 Object.assign(w.systems,{weapons:false,platoonRecruitment:true});
 const [base]=w.bases;
 base.defensePoints=0;
 const {group}=buySergeant(w,team,'siege');
 assert.ok(group);
 const rifleSlots=group.slots.filter(slot=>slot.type==='rifle');
 assert.ok(rifleSlots.length>0);
 const {rules,supply}=w.commanders[team];
 for(let i=0;i<14;i++) spawn(w,team,'rocket',rules.spawnX).order={role:'advance'};
 assert.equal(w.units.filter(unit=>unit.hp>0).length,15);
 // Isolate the assembly interaction after the sergeant deployment cooldown.
 supply.cooldown=0;
 const {unit}=buyCaptureRifle(w,team);
 assert.ok(unit);
 assert.equal(unit.x,rules.spawnX);
 assert.equal(supply.cooldown,2);
 assert.equal(w.units.filter(unit=>unit.hp>0).length,15);
 assert.equal(w.units.filter(unit=>unit.retired).length,1);

 stepWorld(w);
 assert.deepEqual(unit.order,{role:'advance',captureReinforcement:true});
 assert.ok(!unit.platoonId);
 assert.ok(rifleSlots.every(slot=>slot.unitId===null));
 assert.equal(group.phase,'rally');
 assert.equal(group.blockReason,'unit-limit');
 assert.ok(group.slots.some(slot=>slot.type==='rocket'&&slot.unitId!==null));

 let firstInteriorTick;
 for(let i=0;i<120*80&&!w.result;i++){
  const previousX=unit.x;
  stepWorld(w);
  assert.ok(Math.abs(unit.x-previousX)<=47/120+1e-7);
  if(base.captureProgress>0) firstInteriorTick??=w.tick;
 }
 assert.ok(firstInteriorTick>120*5);
 assert.ok(w.tick-firstInteriorTick>=120*5-1);
 assert.equal(w.result?.winner,team);
 assert.equal(base.team,team);
 assert.ok(w.events.some(event=>event.type==='captured'&&event.capturerId===unit.id));
 assert.equal(group.phase,'rally');
 assert.equal(unit.order.captureReinforcement,true);
 assert.equal(w.units.filter(unit=>unit.hp>0).length,15);
 assert.deepEqual(supply.ledger.map(entry=>entry.cost),[25,25]);
});
for(const team of [0,1]) test(`CP-02/FOB-03 garrison rocketeer physically posts with a nearby breached enemy FOB, team ${team}`,()=>{
 const level=data('first-assault');
 const friendly=level.bases.find(base=>base.type==='fob'&&base.team===team);
 const hostile=level.bases.find(base=>base.type==='fob'&&base.team!==team);
 const direction=team===0?1:-1;
 hostile.x=friendly.x+direction*190;
 const w=createWorld(level,{systems:{commanders:false,flight:false,repairs:false}});
 w.units=[];
 w.helicopter.hp=0;
 const base=w.bases.find(base=>base.id===friendly.id);
 w.bases.find(base=>base.id===hostile.id).defensePoints=0;
 const startX=base.x-direction*200;
 const unit=spawn(w,team,'rocket',startX);
 unit.order={role:'garrison',baseX:base.x};

 stepWorld(w);
 assert.ok((unit.x-startX)*direction>0);
 assert.equal(unit.guardBase,null);
 assert.equal(base.reservations.rocket[0],null);
 assert.equal(base.slots.rocket[0],null);
 for(let tick=0;tick<2400&&!unit.arrived;tick++){
  const previousX=unit.x;
  stepWorld(w);
  assert.ok(Math.abs(unit.x-previousX)<=33/120+1e-7);
  if(!unit.arrived) assert.equal(base.slots.rocket[0],null);
 }
 assert.equal(unit.x,base.x);
 assert.equal(unit.guardBase,base.x);
 assert.equal(base.reservations.rocket[0],unit.id);
 assert.equal(base.slots.rocket[0],unit.id);
 assert.equal(unit.arrived,true);
});

function transportWorld(levelId='first-assault'){
 const w=createWorld(data(levelId),{transport:true,platoons:true,systems:{commanders:false,flight:false,weapons:false,repairs:false,takeover:false}});
 w.units=[];
 return w;
}
function placeTransport(w,x,height=0){
 const y=groundY(w.level,x);
 Object.assign(w.helicopter,{x,y:y-(height?height+12:23),grounded:!height,vx:0,vy:0,angle:0});
}
function fieldSoldier(w,type,x){
 const unit=spawn(w,0,type,x);
 unit.order={role:'advance'};
 return unit;
}
function boardAtPad(w){
 placeTransport(w,400);
 const rifle=fieldSoldier(w,'rifle',385),rocket=fieldSoldier(w,'rocket',420);
 assert.equal(requestTransport(w).accepted,true);
 stepWorld(w,{},120);
 assert.deepEqual(w.transport.passengerIds,[rifle.id,rocket.id]);
 return [rifle,rocket];
}
test('TR-01 nearest eligible field soldiers physically approach, board, and unload with identity and orders',()=>{
 const w=transportWorld();
 const rifle=fieldSoldier(w,'rifle',375),rocket=fieldSoldier(w,'rocket',455);
 const farther=fieldSoldier(w,'rifle',470),outOfRange=fieldSoldier(w,'rocket',625);
 const reserved=fieldSoldier(w,'rifle',398);
 const friendly=w.bases.find(base=>!base.main&&base.team===0);
 const activeGarrison=fieldSoldier(w,'rocket',399),garrisonWithoutVacancy=fieldSoldier(w,'rifle',396);
 friendly.reservations.rifle=[reserved.id,9999];
 activeGarrison.order={role:'garrison',baseX:friendly.x};
 garrisonWithoutVacancy.order={role:'garrison'};
 const capture=fieldSoldier(w,'rifle',400),sergeant=fieldSoldier(w,'rifle',401),member=fieldSoldier(w,'rifle',402);
 capture.order.captureReinforcement=true;
 sergeant.isSergeant=true;
 member.platoonId=99;
 spawn(w,1,'rifle',400);
 assert.deepEqual(transportStatus(w).candidateIds,[garrisonWithoutVacancy.id,rifle.id]);
 garrisonWithoutVacancy.hp=0;
 assert.deepEqual(transportStatus(w).candidateIds,[rifle.id,rocket.id]);
 const ledger=structuredClone(w.commanders[0].supply),nextId=w.nextId;
 Object.assign(rocket,{rocketAimTime:.66,rocketAimAngle:.1,rocketAirAim:.2,rocketGoal:{angle:.1},
  rocketTargetId:77,rocketTargetKind:'ground',rocketCooldown:1.25,lastRocketAt:.1,lastRocketAngle:.15});
 assert.equal(requestTransport(w).accepted,true);
 assert.equal(rocket.rocketAimTime,0);
 for(const key of ['rocketAimAngle','rocketAirAim','rocketGoal','rocketTargetId','rocketTargetKind','lastRocketAt','lastRocketAngle'])assert.equal(rocket[key],null);
 assert.equal(rocket.rocketCooldown,1.25);
 assert.deepEqual(w.transport.boardingIds,[rifle.id,rocket.id]);
 assert.deepEqual(w.transport.passengerIds,[]);
 rocket.hp=2.75;
 const orders=[structuredClone(rifle.order),structuredClone(rocket.order)];
 const start=[rifle.x,rocket.x];
 stepWorld(w);
 for(const [index,unit] of [rifle,rocket].entries()){
  assert.notEqual(unit.x,start[index]);
  assert.ok(Math.abs(unit.x-start[index])<=Math.abs(unit.velocity)/120+1e-8);
 }
 stepWorld(w,{},240);
 assert.deepEqual(w.transport.passengerIds,[rifle.id,rocket.id]);
 assert.equal(farther.transportState,undefined);
 assert.equal(outOfRange.transportState,undefined);
 assert.equal(requestTransport(w).action,'unload');
 assert.deepEqual(w.transport.passengerIds,[]);
 for(const [index,unit] of [rifle,rocket].entries()){
  assert.equal(unit.x,w.helicopter.x);
  assert.equal(unit.y,groundY(w.level,unit.x));
  assert.deepEqual(unit.order,orders[index]);
  assert.equal(unit.transportState,undefined);
 }
 assert.equal(rocket.hp,2.75);
 assert.equal(rocket.rocketCooldown,1.25);
 assert.equal(w.nextId,nextId);
 assert.deepEqual(w.commanders[0].supply,ledger);
});

test('TR-02 rappel uses fixed terrain point, completes after drift and requires a fresh hold',()=>{
 const w=transportWorld();
 const [rifle,rocket]=boardAtPad(w);
 placeTransport(w,1250,-1);
 assert.equal(transportStatus(w).reason,'unsafe-drop');
 stepWorld(w,{transport:true},120);
 assert.equal(w.transport.descent,null);
 placeTransport(w,1250,75);
 const site=transportStatus(w);
 const ticks=Math.round(TRANSPORT_RULES.rappelHold*120);
 assert.equal(site.action,'rappel');
 assert.equal(requestTransport(w).accepted,false);
 stepWorld(w,{transport:true},ticks-1);
 w.helicopter.vx=50;
 stepWorld(w,{transport:true});
 w.helicopter.vx=0;
 stepWorld(w,{transport:true},ticks+1);
 assert.equal(w.transport.descent,null);
 assert.equal(transportStatus(w).reason,'release-to-rappel');
 stepWorld(w);
 stepWorld(w,{transport:true},ticks-1);
 assert.equal(w.transport.descent,null);
 stepWorld(w,{transport:true});
 const descent=w.transport.descent;
 assert.equal(descent.unitId,rifle.id);
 assert.equal(descent.x,site.dropX);
 assert.equal(descent.groundY,site.dropY);
 assert.equal(descent.y,descent.startY);
 assert.deepEqual(w.transport.passengerIds,[rocket.id]);
 w.helicopter.vx=50;
 w.helicopter.x+=70;
 stepWorld(w,{transport:true},20);
 assert.equal(w.transport.descent.x,site.dropX);
 assert.ok(w.transport.descent.y>descent.startY);
 w.helicopter.vx=0;
 w.systems.troops=false;
 stepWorld(w,{transport:true},240);
 assert.equal(w.transport.descent,null);
 assert.equal(rifle.x,site.dropX);
 assert.equal(rifle.y,site.dropY);
 assert.deepEqual(w.transport.passengerIds,[rocket.id]);
 assert.equal(transportStatus(w).reason,'release-to-rappel');
 releaseTransport(w);
 assert.equal(transportStatus(w).action,'rappel');
 stepWorld(w,{transport:true},ticks);
 assert.equal(w.transport.descent.unitId,rocket.id);

 const stable=transportWorld();
 const stableUnits=boardAtPad(stable);
 placeTransport(stable,1250,75);
 stable.systems.troops=false;
 stepWorld(stable,{transport:true},320);
 assert.equal(stable.transport.descent,null);
 assert.deepEqual(stable.transport.passengerIds,[]);
 assert.ok(stableUnits.every(unit=>unit.transportState===undefined&&unit.x===1250));
});

test('TR-01/02 aboard and descending soldiers keep cap slots and stay outside combat, capture, adoption and rocket retirement',()=>{
 const w=transportWorld();
 const [rifle,rocket]=boardAtPad(w);
 const hostile=w.bases.find(base=>base.team===1&&base.main);
 hostile.defensePoints=0;
 // Stale coordinates would otherwise put the two passengers directly in hit and capture range.
 for(const unit of [rifle,rocket])Object.assign(unit,{x:hostile.x,y:hostile.y});
 for(let i=0;i<13;i++)spawn(w,0,'rifle',170).order={role:'garrison'};
 assert.equal(buyInfantry(w,'rifle').reason,'unit-limit');
 assert.equal(buySergeant(w).reason,'unit-limit');
 assert.equal(buyCaptureRifle(w).reason,'no-field-rocketeer');
 assert.deepEqual(w.transport.passengerIds,[rifle.id,rocket.id]);
 assert.equal(w.commanders[0].supply.spent,0);
 const defender=spawn(w,1,'rifle',hostile.x+60);
 w.systems.troops=false;
 w.systems.weapons=true;
 w.systems.takeover=true;
 w.projectiles.push({kind:'rifleBullet',x:hostile.x+10,y:hostile.y-30,vx:-2500,vy:0,age:0,ttl:1,team:1});
 explode(w,{team:1},{x:hostile.x,y:hostile.y-1});
 stepWorld(w);
 assert.equal(w.projectiles.length,1);
 assert.equal(defender.shotsFired,0);
 assert.equal(hostile.captureProgress,0);
 assert.equal(rifle.hp,3);
 assert.equal(rocket.hp,4);
 placeTransport(w,hostile.x,80);
 stepWorld(w,{transport:true},Math.round(TRANSPORT_RULES.rappelHold*120));
 assert.equal(w.transport.descent?.unitId,rifle.id);
 assert.equal(hostile.captureProgress,0);
 explode(w,{team:1},{x:hostile.x,y:hostile.y-1});
 assert.equal(rifle.hp,3);
 assert.equal(buyCaptureRifle(w).reason,'no-field-rocketeer');

 // In an open-cap rally, the roster slots remain empty even when the two
 // transport units' old positions are in the adoption radius.
 w.units=w.units.filter(unit=>unit===rifle||unit===rocket);
 const {group}=buySergeant(w);
 rifle.x=rocket.x=group.rallyX;
 stepWorld(w);
 assert.ok(group.slots.every(slot=>slot.unitId===null));
});

test('TR-03 takeoff cancels boarding, pause freezes actions, crash loses cabin occupants while current rope reaches ground',()=>{
 const w=transportWorld();
 placeTransport(w,400);
 const unit=fieldSoldier(w,'rifle',500);
 assert.equal(requestTransport(w).accepted,true);
 placeTransport(w,400,60);
 stepWorld(w);
 assert.equal(unit.transportState,undefined);
 assert.deepEqual(w.transport.boardingIds,[]);
 unit.hp=0;
 const [rifle,rocket]=boardAtPad(w);
 placeTransport(w,1200,60);
 w.paused=true;
 const paused=worldSnapshot(w);
 assert.equal(requestTransport(w).reason,'paused-or-finished');
 stepWorld(w,{transport:true},120);
 assert.deepEqual(worldSnapshot(w),paused);
 w.paused=false;
 stepWorld(w,{transport:true},Math.round(TRANSPORT_RULES.rappelHold*120));
 assert.equal(w.transport.descent.unitId,rifle.id);
 w.helicopter.hp=0;
 w.systems.troops=false;
 stepWorld(w,{transport:true},240);
 assert.equal(rifle.hp,3);
 assert.equal(rifle.x,1200);
 assert.equal(rifle.transportState,undefined);
 assert.equal(rocket.hp,0);
 assert.equal(rocket.transportState,undefined);
 assert.equal(w.transport.descent,null);
 assert.deepEqual(w.transport.passengerIds,[]);
 assert.equal(w.events.filter(event=>event.type==='transportCasualty').length,1);
 assert.equal(transportStatus(w).reason,'aircraft-unavailable');
 assert.equal(worldSnapshot(createWorld(data('first-assault'))).transport,undefined);
});

test('TR-04 airlift definition is optional, round-trips and rejects unreachable or inverted routes',()=>{
 const level=data('ridgeline');
 const selected={pickupBefore:1560,dropFrom:2040,dropTo:2220};
 assert.deepEqual(validateBattlefield(level).airlift,selected);
 assert.deepEqual(validateBattlefield(validateBattlefield(level)).airlift,selected);
 for(const airlift of [null,{},[],{...selected,pickupBefore:80},{...selected,pickupBefore:2040},
  {...selected,dropFrom:2220},{...selected,dropTo:3521},{...selected,dropTo:'2220'},
  {...selected,dropFrom:Infinity}]){
  assert.throws(()=>validateBattlefield({...level,airlift}),/invalid airlift route/);
 }
 assert.equal(Object.hasOwn(validateBattlefield(data('first-assault')),'airlift'),false);
 assert.equal(Object.hasOwn(worldSnapshot(transportWorld()),'airlift'),false);
});

test('TR-04 Ridgeline credits each living role at actual unload or completed rappel without spending Supply',()=>{
 const w=transportWorld('ridgeline');
 placeTransport(w,1300);
 const rifle=fieldSoldier(w,'rifle',1280);
 const rocket=fieldSoldier(w,'rocket',1320);
 const nextId=w.nextId,account=structuredClone(w.commanders[0].supply);
 assert.equal(requestTransport(w).accepted,true);
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});
 stepWorld(w,{},120);
 assert.deepEqual(w.transport.passengerIds,[rifle.id,rocket.id]);
 placeTransport(w,w.airlift.dropFrom,65);
 const holdTicks=Math.round(TRANSPORT_RULES.rappelHold*120);
 stepWorld(w,{transport:true},holdTicks);
 assert.equal(w.transport.descent?.unitId,rifle.id);
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});
 stepWorld(w,{},120);
 assert.deepEqual(w.airlift.delivered,{rifle:true,rocket:false});
 assert.ok(rifle.hp>0);
 placeTransport(w,w.airlift.dropTo);
 assert.equal(requestTransport(w).action,'unload');
 assert.equal(rocket.x,w.airlift.dropTo);
 assert.deepEqual(w.airlift.delivered,{rifle:true,rocket:true});
 assert.equal(w.nextId,nextId);
 assert.deepEqual(w.commanders[0].supply,account);
 assert.equal(w.result,null);
 assert.deepEqual(worldSnapshot(w).airlift,w.airlift);
 assert.deepEqual(transportWorld('ridgeline').airlift.delivered,{rifle:false,rocket:false});
});

test('TR-04 walking, out-of-zone trips, eastern boarding and lost cargo do not earn credit',()=>{
 const w=transportWorld('ridgeline');
 const rifle=fieldSoldier(w,'rifle',2100);
 stepWorld(w,{},120);
 assert.ok(rifle.x>2100);
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});

 // The request is made west of the line, but the aircraft is east when this soldier actually boards.
 const rocket=fieldSoldier(w,'rocket',1580);
 placeTransport(w,w.airlift.pickupBefore-5);
 assert.equal(requestTransport(w).accepted,true);
 placeTransport(w,w.airlift.pickupBefore+1);
 stepWorld(w,{},120);
 assert.deepEqual(w.transport.passengerIds,[rocket.id]);
 placeTransport(w,2100);
 assert.equal(requestTransport(w).action,'unload');
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});
 rocket.x=2500;

 rifle.x=1295;
 placeTransport(w,1300);
 requestTransport(w);
 stepWorld(w,{},120);
 assert.deepEqual(w.transport.passengerIds,[rifle.id]);
 placeTransport(w,2039);
 requestTransport(w);
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});

 // Previous western boarding is consumed by the out-of-zone drop.
 requestTransport(w);
 stepWorld(w);
 placeTransport(w,2100);
 requestTransport(w);
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});

 rocket.x=1295;
 placeTransport(w,1300);
 requestTransport(w);
 stepWorld(w,{},120);
 assert.deepEqual(w.transport.passengerIds,[rocket.id]);
 placeTransport(w,2100);
 w.helicopter.hp=0;
 stepWorld(w);
 assert.equal(rocket.hp,0);
 assert.deepEqual(w.airlift.delivered,{rifle:false,rocket:false});
});

test('TR-04 repeated deliveries of one role do not count as a mixed airlift',()=>{
 const w=transportWorld('ridgeline');
 for(let i=0;i<2;i++){
  placeTransport(w,1300);
  fieldSoldier(w,'rifle',1295);
  requestTransport(w);
  stepWorld(w);
  placeTransport(w,2110);
  assert.equal(requestTransport(w).action,'unload');
  assert.deepEqual(w.airlift.delivered,{rifle:true,rocket:false});
 }
});

test('TR-04 the live Ridgeline opening troops can fly over the ridge and fight after delivery',()=>{
 const w=createWorld(data('ridgeline'),{transport:true,platoons:true});
 const h=w.helicopter;
 const advance=(seconds,controller,complete,label)=>{
  for(let tick=0;tick<seconds*120&&!complete();tick++)stepWorld(w,controller());
  assert.ok(complete(),label);
 };
 const clamp=(value,limit)=>Math.max(-limit,Math.min(limit,value));
 const fly=(x,y,transport=false)=>{
  const vx=clamp((x-h.x)*1.2,180),vy=clamp((y-h.y)*1.3,65);
  return {x:clamp((vx-h.vx)*.016,1),y:clamp((vy-h.vy)*.010,1),transport};
 };
 assert.equal(requestTransport(w).action,'board');
 advance(9,()=>({}),()=>w.transport.passengerIds.length===2,'board both opening soldiers');
 const deliveredRocket=w.units.find(unit=>w.transport.passengerIds.includes(unit.id)&&unit.type==='rocket');
 assert.ok(deliveredRocket);
 const targetX=(w.airlift.dropFrom+w.airlift.dropTo)/2,targetY=groundY(w.level,targetX)-67;
 advance(10,()=>fly(h.x,142),()=>h.y<165,'climb above the ridge');
 advance(25,()=>fly(targetX,150),()=>Math.abs(h.x-targetX)<12&&Math.abs(h.vx)<10,'cross the ridge');
 advance(12,()=>fly(targetX,targetY),()=>Math.abs(h.y-targetY)<20&&transportStatus(w).action==='rappel'&&h.x>=w.airlift.dropFrom&&h.x<=w.airlift.dropTo,'establish low hover over the marked zone');
 advance(8,()=>fly(targetX,targetY,true),()=>Object.values(w.airlift.delivered).every(Boolean),'deliver both soldiers');
 assert.equal(w.commanders[0].supply.spent,0);
 assert.ok(w.commanders[1].supply.purchases>0);
 const outpost=w.bases.find(base=>base.id==='red-fob'),initialDefense=outpost.defensePoints;
 advance(15,()=>fly(targetX,125),()=>deliveredRocket.shotsFired>0,'delivered rocketeer fires');
 advance(12,()=>fly(1600,155),()=>outpost.defensePoints<initialDefense,'rocket reaches enemy outpost');
});

test('TR-05 a seated rocketeer uses normal Campaign trajectory, breach, aim and reload from the fuselage',()=>{
 const w=transportWorld(),[,rocketeer]=boardAtPad(w);
 const target=w.bases.find(base=>base.id==='red-fob');
 const h=w.helicopter,ammo=h.ammo;
 placeTransport(w,target.x-400,72);
 Object.assign(w.systems,{weapons:true,takeover:true,troops:false});
 const ready=passengerRocketStatus(w);
 assert.equal(ready.available,true);
 assert.equal(ready.unitId,rocketeer.id);
 stepWorld(w,{},120);
 assert.equal(rocketeer.shotsFired,0);
 stepWorld(w,{passengerRocket:true},83);
 assert.equal(rocketeer.shotsFired,0);
 assert.equal(passengerRocketStatus(w).targetId,'base:'+target.id);
 stepWorld(w,{passengerRocket:true});
 assert.equal(rocketeer.shotsFired,1);
 const launch=w.events.find(event=>event.type==='launch'&&event.passenger);
 assert.equal(launch.shooterId,rocketeer.id);
 assert.equal(launch.kind,'rocket');
 assert.equal(launch.targetKind,'base');
 assert.equal(launch.spread,labRocketSpread(400));
 const solution=planTerrainRocket(w.level,{team:0,x:h.x,y:h.y,rocketShoulderY:h.y,rocketFacing:1},target,launch.error);
 for(const key of ['originX','originY','vx','vy','flightTime','impactX'])assert.equal(launch[key],solution[key]);
 assert.equal(w.stats.rocketShots,1);
 assert.equal(h.ammo,ammo);
 assert.equal(rocketeer.rocketCooldown,3);
 const defense=target.defensePoints;
 stepWorld(w,{passengerRocket:true},359);
 assert.equal(rocketeer.shotsFired,1);
 assert.equal(rocketeer.rocketAimTime,0);
 assert.ok(target.defensePoints<defense);
 stepWorld(w,{passengerRocket:true},83);
 assert.equal(rocketeer.shotsFired,1);
 stepWorld(w,{passengerRocket:true});
 assert.equal(rocketeer.shotsFired,2);
 placeTransport(w,1450);
 assert.equal(requestTransport(w).action,'unload');
 assert.equal(rocketeer.rocketCooldown,3);
 assert.equal(rocketeer.rocketAimTime,0);
 assert.equal(passengerRocketStatus(w).available,false);
 assert.equal(w.commanders[0].supply.spent,0);
});

test('TR-05 passenger rocket aim follows pilot facing and resets on target change, release, turning and crash',()=>{
 const w=transportWorld(),[,rocketeer]=boardAtPad(w);
 placeTransport(w,1550,72);
 Object.assign(w.systems,{weapons:true,troops:false});
 const east=spawn(w,1,'rifle',1800),west=spawn(w,1,'rifle',1250);
 stepWorld(w,{passengerRocket:true},70);
 assert.equal(passengerRocketStatus(w).targetId,east.id);
 east.hp=0;
 stepWorld(w,{passengerRocket:true},20);
 assert.equal(rocketeer.shotsFired,0);
 assert.equal(passengerRocketStatus(w).targetId,'base:red-fob');
 releasePassengerRocket(w);
 assert.equal(passengerRocketStatus(w).aimTime,0);
 stepWorld(w,{passengerRocket:true},30);
 assert.equal(turnAircraft(w),true);
 assert.equal(passengerRocketStatus(w).available,false);
 assert.equal(passengerRocketStatus(w).aimTime,0);
 stepWorld(w,{passengerRocket:true},85);
 assert.equal(rocketeer.shotsFired,0);
 w.helicopter.turnTime=0;
 stepWorld(w,{passengerRocket:true},83);
 assert.equal(passengerRocketStatus(w).targetId,west.id);
 assert.equal(rocketeer.shotsFired,0);
 stepWorld(w,{passengerRocket:true});
 const launch=w.events.find(event=>event.type==='launch'&&event.passenger);
 assert.equal(launch.targetId,west.id);
 assert.ok(launch.vx<0);
 w.paused=true;
 assert.equal(passengerRocketStatus(w).available,false);
 const frozen=worldSnapshot(w);
 stepWorld(w,{passengerRocket:true},120);
 assert.deepEqual(worldSnapshot(w),frozen);
 w.paused=false;
 w.helicopter.hp=0;
 stepWorld(w,{passengerRocket:true},120);
 assert.equal(rocketeer.hp,0);
 assert.equal(passengerRocketStatus(w).available,false);
 assert.equal(rocketeer.shotsFired,1);
});

test('TR-06 stable rappelling works below and above the old height band and keeps the rope above ground',()=>{
 for(const height of [8,280]){
  const w=transportWorld(),[rifle]=boardAtPad(w);
  w.systems.troops=false;
  placeTransport(w,1250,height);
  assert.equal(transportStatus(w).action,'rappel');
  stepWorld(w,{transport:true},Math.round(TRANSPORT_RULES.rappelHold*120));
  const descent=w.transport.descent;
  assert.equal(descent.unitId,rifle.id);
  assert.equal(descent.groundY-descent.startY,height);
  const descentTicks=Math.ceil(height/TRANSPORT_RULES.rappelSpeed*120);
  stepWorld(w,{},descentTicks-1);
  assert.equal(w.transport.descent,descent);
  assert.ok(descent.y<descent.groundY);
  stepWorld(w);
  assert.equal(w.transport.descent,null);
  assert.equal(rifle.x,1250);
  assert.equal(rifle.y,groundY(w.level,1250));
  assert.equal(rifle.transportState,undefined);
 }
});
