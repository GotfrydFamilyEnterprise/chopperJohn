import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createWorld,spawn,buyCaptureRifle,buySergeant,stepWorld,worldSnapshot} from '/workspace/chopperJohn-recovery/docs/js/battlefield/campaign/world.js';
import {nearestEnemyBase,captureRecruitmentStatus,recruitCaptureRifle} from '/workspace/chopperJohn-recovery/docs/js/battlefield/ai/assaultRecovery.js';
const data=id=>JSON.parse(readFileSync('/workspace/chopperJohn-recovery/docs/campaign/'+id+'.json'));
let passed=0;
function check(name,run){run();passed++;console.log('PASS '+name);}
function world(id='first-assault',team=0){const w=createWorld(data(id),{platoons:true,systems:{commanders:false,flight:false,repairs:false}});w.units=[];w.helicopter.hp=0;w.bases=w.bases.filter(b=>b.main&&b.team!==team);return w;}
for(const id of ['first-assault','ridgeline'])for(const team of [0,1])for(const strategy of ['assault','siege','spread'])check(`${id}/${team}/${strategy} overshot real rockets breach without capture`,()=>{
 const w=world(id,team),base=w.bases[0],edge=team===0?w.level.world.width-40:40;w.commanders[team].rules.spawnX=edge;
 const {group}=buySergeant(w,team,strategy);group.phase='advance';group.launchedAt=0;
 for(const slot of group.slots){const u=spawn(w,team,slot.type,edge);u.platoonId=group.id;u.platoonSlot=slot.index;u.order={role:'platoon',platoonId:group.id};slot.unitId=u.id;slot.joined=true;}
 let maxMove=0;for(let n=0;n<120*45&&!w.stats.rocketShots;n++){const positions=w.units.map(u=>u.x);stepWorld(w);maxMove=Math.max(maxMove,...w.units.map((u,i)=>Math.abs(u.x-positions[i])));}
 assert.equal(group.objectiveId,base.id);assert.ok(w.stats.rocketShots>0);assert.ok(maxMove<=47/120+1e-7);assert.equal(base.team,1-team);
});
for(const team of [0,1])check(`cap atomicity team${team} repeated commands and invalid state`,()=>{
 const w=world('first-assault',team);for(let i=0;i<15;i++)spawn(w,team,'rocket',500);const guard=w.units[0];guard.guardBase=500;
 const a=buyCaptureRifle(w,team),before=worldSnapshot(w);assert.ok(a.unit);assert.equal(buyCaptureRifle(w,team).unit,null);assert.deepEqual(worldSnapshot(w),before);assert.equal(w.units.filter(u=>u.retired).length,1);assert.equal(w.units.filter(u=>u.hp>0).length,15);assert.equal(guard.hp,4);
 const snap=worldSnapshot(w);assert.equal(buyCaptureRifle(w,2).unit,null);assert.deepEqual(worldSnapshot(w),snap);
 const over=world('first-assault',team);for(let i=0;i<16;i++)spawn(over,team,'rocket',500);assert.equal(captureRecruitmentStatus(over,team),'unit-limit');const b=worldSnapshot(over);assert.equal(buyCaptureRifle(over,team).unit,null);assert.deepEqual(worldSnapshot(over),b);
});
for(const team of [0,1])check(`recovering launcher preserves valid AA stop/aim then resumes after aircraft loss team${team}`,()=>{
 const w=world('first-assault',team),dir=team===0?1:-1;w.bases[0].x=team===0?1950:850;const u=spawn(w,team,'rocket',team===0?2100:700);
 Object.assign(w.helicopter,{team:1-team,hp:100,x:u.x+dir*350,y:220,observedVx:0,observedVy:0,vx:0,vy:0});const start=u.x;stepWorld(w,{},120);
 assert.equal(u.x,start);assert.ok(w.events.some(e=>e.type==='launch'&&e.targetKind==='air'));w.helicopter.hp=0;stepWorld(w,{},120);assert.ok((start-u.x)*dir>30);
});
check('nearest objective includes broken enemy but excludes owned and mirrored tie order',()=>{
 const bases=[{id:'west',x:800,team:1,defensePoints:0},{id:'east',x:1200,team:1,defensePoints:6},{id:'owned',x:1000,team:0}];assert.equal(nearestEnemyBase({team:0,x:1000},bases).id,'west');assert.equal(nearestEnemyBase({team:1,x:1000},bases.map(b=>({...b,team:1-b.team}))).id,'east');
});
for(const team of [0,1])check(`capture recruit cannot be stolen into unfinished platoon team${team}`,()=>{
 const w=world('first-assault',team);w.systems.weapons=false;const hq=w.bases[0];hq.defensePoints=0;
 const {group}=buySergeant(w,team);for(let i=0;i<14;i++)spawn(w,team,'rocket',w.commanders[team].rules.spawnX);w.commanders[team].supply.cooldown=0;
 const r=buyCaptureRifle(w,team);assert.ok(r.unit);stepWorld(w);assert.equal(r.unit.order.captureReinforcement,true);assert.ok(!r.unit.platoonId);assert.ok(!group.slots.some(s=>s.unitId===r.unit.id));
});
console.log(`${passed} independent probes PASS`);
