import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {validateBattlefield,validateCampaign} from '../docs/js/battlefield/campaign/definition.js';
import {readProgress,completeLevel,unlocked,PROGRESS_KEY} from '../docs/js/battlefield/campaign/progress.js';
import {createWorld,stepWorld,worldSnapshot,buyInfantry,explode,aircraftGround} from '../docs/js/battlefield/campaign/world.js';
import {accrueSupply} from '../docs/js/battlefield/economy/supply.js';
import {groundY} from '../docs/js/battlefield/terrain/heightfield.js';
import {updateHelicopter,createHelicopter,parkedOnPad} from '../docs/js/battlefield/aircraft/helicopter.js';
import {spawn,buyCaptureRifle,buySergeant} from '../docs/js/battlefield/campaign/world.js';
import {captureRecruitmentStatus,recruitCaptureRifle} from '../docs/js/battlefield/ai/assaultRecovery.js';
import {createSquad,addMember} from '../docs/js/battlefield/ai/squads.js';
const data=id=>JSON.parse(readFileSync('docs/campaign/'+id+'.json'));const manifest=()=>validateCampaign(data('campaign'));
test('CP-01 catalog battlefields validate/clone, malformed maps/profile/footprints/factions rejected',()=>{
 for(const {id,name} of manifest().levels){const d=data(id),v=validateBattlefield(d);assert.equal(v.id,id);assert.equal(v.name,name);assert.deepEqual(validateBattlefield(v),v);d.world.width=999;assert.notEqual(v.world.width,999);}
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

for (const id of ['river-crossing', 'high-pass', 'twin-outposts']) {
 test('CP-01/03 new mission supports a physical breach and capture route: '+id,()=>{
  const input=data(id);
  const level=validateBattlefield(input);
  assert.deepEqual(validateBattlefield(level),level);
  assert.equal(level.factions.find(f=>f.team===0).platoonTactic,'protected-siege');
  const world=createWorld(level,{systems:{commanders:false,flight:false,repairs:false}});
  assert.deepEqual(world.commanders.map(c=>c.supply.balance),[120,120]);
  assert.equal(world.units.length,10);
  const objectives=world.bases.filter(base=>base.team===1).sort((a,b)=>a.x-b.x);
  // Isolate the terrain route. Launch field rockets from HQ with defense and AI disabled.
  world.units=[];
  const launch=role=>{spawn(world,0,'rocket',world.commanders[0].rules.spawnX).order={role};};
  launch('garrison');
  for(const base of objectives)launch('advance');
  const recruits=new Set();
  for(let second=0;second<480&&!world.result;second++){
   stepWorld(world,{},120);
   if(world.result)break;
   accrueSupply(world.commanders[0].supply,1);
   const base=objectives.find(target=>target.team===1&&target.defensePoints===0&&!recruits.has(target.id));
   if(base&&buyCaptureRifle(world).unit)recruits.add(base.id);
  }
  assert.equal(world.result?.winner,0);
  const order=objectives.map(base=>base.id);
  assert.deepEqual(world.metrics.breaches.map(event=>event.baseId),order);
  assert.deepEqual(world.metrics.captures.map(event=>event.baseId),order);
  assert.equal(world.commanders[0].supply.spent,25*objectives.length);
 });
}
