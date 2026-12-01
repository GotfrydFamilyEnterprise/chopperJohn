// Recovery diagnostic only. Reads a worktree and mutates isolated worlds in memory.
// Exit1 is the known unresolved feature failure; exit0 is the desired future result.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]||'/workspace/chopperJohn-recovery');
const {createWorld,spawn,buySergeant,buyCaptureRifle,stepWorld}=await import(pathToFileURL(root+'/docs/js/battlefield/campaign/world.js'));
if(typeof buyCaptureRifle!=='function')throw Error('This checkout has no issue48 WIP. Point the diagnostic at the preserved feature worktree.');
const level=JSON.parse(readFileSync(root+'/docs/campaign/first-assault.json'));
const results=[];
for(const team of[0,1]){
 const w=createWorld(level,{platoons:true,systems:{commanders:false,weapons:false,flight:false,repairs:false}});w.units=[];
 const {group}=buySergeant(w,team,'siege');
 for(let i=0;i<14;i++)spawn(w,team,'rocket',w.commanders[team].rules.spawnX);
 w.commanders[team].supply.cooldown=0;
 const {unit}=buyCaptureRifle(w,team);if(!unit)throw Error('Setup failed to purchase capture rifle');
 stepWorld(w);
 results.push({team,living:w.units.filter(u=>u.hp>0&&u.team===team).length,spent:w.commanders[team].supply.spent,groupPhase:group.phase,composition:group.composition,missingRifleSlots:group.slots.filter(s=>s.type==='rifle'&&s.unitId===null).length,captureOrderPreserved:unit.order?.captureReinforcement===true,independent:!unit.platoonId,actualOrder:unit.order});
}
const failed=results.some(r=>!r.captureOrderPreserved||!r.independent);
console.log(JSON.stringify({diagnostic:'issue48 capture-order adoption',worktree:root,expected:'capture rifle remains independent and keeps its explicit order',state:failed?'FAIL_KNOWN_BLOCKER':'PASS',results},null,2));
process.exitCode=failed?1:0;
