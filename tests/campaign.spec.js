import {test,expect} from '@playwright/test';
const snap=page=>page.evaluate(()=>campaignTest.snapshot());
const ready=async page=>{await page.goto('/campaign.html?test');await expect(page.locator('[data-level="first-assault"]')).toBeEnabled();};
const start=async(page,id='first-assault')=>{await page.click('[data-level="'+id+'"]');await expect.poll(async()=>(await snap(page)).mode).toBe('play');};
async function setupCapture(page,winner=0){await page.evaluate(winner=>{const s=campaignTest.snapshot().world,hq=s.bases.find(b=>b.main&&b.team!==winner),u=s.units.find(u=>u.team===winner&&u.type==='rifle');campaignTest.systems({commanders:false,weapons:false,flight:false,repairs:false});for(const v of s.units)if(v.team!==winner)campaignTest.patchUnit(v.id,{hp:0});campaignTest.patchBase(hq.id,{defensePoints:0});campaignTest.patchUnit(u.id,{x:hq.x+(winner===0?-43:43),y:hq.y,guardBase:null,guardSlot:null,arrived:false,order:{role:'advance'}});},winner);}
test('CP-01/04 campaign menu locks second mission, freezes world, displays version/copyright and is reachable from skirmish',async({page})=>{
 await ready(page);await expect(page.locator('[data-level="ridgeline"]')).toBeDisabled();await expect(page.locator('.menuVersion')).toContainText('2.2.0');await expect(page.locator('.menuFooter')).toHaveText('© 2026 Ilya Gotfryd');expect((await snap(page)).world).toBeNull();await page.waitForTimeout(150);expect((await snap(page)).world).toBeNull();
 for(const [name,size]of[['portrait',{width:390,height:844}],['landscape',{width:844,height:390}]]){await page.setViewportSize(size);for(const id of ['first-assault','ridgeline']){const r=await page.locator('[data-level="'+id+'"]').boundingBox();expect(r.x).toBeGreaterThanOrEqual(0);expect(r.y+r.height).toBeLessThanOrEqual(size.height);}await page.screenshot({path:'docs/quality/evidence/campaign-menu-'+name+'.png'});}
 await page.goto('/battlefield.html');await page.getByRole('link',{name:/Campaign/}).click();await expect(page.locator('[data-level="first-assault"]')).toBeEnabled();expect(await page.evaluate(()=>typeof window.campaignTest)).toBe('undefined');
});
test('CP-02 actual level, manual paid deployment, physics inputs and paused state work in both orientations',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await ready(page);await start(page);const first=(await snap(page)).world;expect(first.units).toHaveLength(10);expect(first.commanders.map(c=>c.supply.balance)).toEqual([120,120]);expect(first.bases.filter(b=>!b.main).every(b=>b.state==='UNCLAIMED')).toBe(true);
 await page.evaluate(()=>campaignTest.step(1200));expect((await snap(page)).world.commanders[0].supply.purchases).toBe(0);await page.click('#blueRifle');expect((await snap(page)).world.commanders[0].supply.spent).toBe(25);await expect(page.locator('#blueRocket')).toBeDisabled();await page.evaluate(()=>campaignTest.step(240));await page.click('#blueRocket');expect((await snap(page)).world.commanders[0].supply.spent).toBe(85);
 await page.keyboard.down('KeyW');await page.evaluate(()=>campaignTest.step(180));await page.keyboard.up('KeyW');expect((await snap(page)).world.helicopter.y).toBeLessThan(400);await page.keyboard.down('Space');await page.evaluate(()=>campaignTest.step(120));await page.keyboard.up('Space');expect((await snap(page)).world.stats.helicopterShots).toBeGreaterThan(0);
 await page.click('#menuToggle');await page.click('#pause');const paused=await snap(page);await page.evaluate(()=>campaignTest.step(120));expect(await snap(page)).toEqual(paused);
 for(const [name,size]of[['portrait',{width:390,height:844}],['landscape',{width:844,height:390}]]){await page.setViewportSize(size);for(const id of ['pilotStick','heliFire','heliTurn','blueRifle','blueRocket','menuToggle']){const r=await page.locator('#'+id).boundingBox();expect(r.x).toBeGreaterThanOrEqual(0);expect(r.x+r.width).toBeLessThanOrEqual(size.width);expect(r.y+r.height).toBeLessThanOrEqual(size.height);}await page.screenshot({path:'docs/quality/evidence/campaign-flight-'+name+'.png'});}
 expect(errors).toEqual([]);
});
test('CP-03/04 real HQ capture unlocks, saves and advances to a fresh JSON ridge battlefield',async({page})=>{
 await ready(page);await start(page);await setupCapture(page);await page.evaluate(()=>campaignTest.step(599));expect((await snap(page)).mode).toBe('play');await page.evaluate(()=>campaignTest.step(1));expect((await snap(page)).world.result.winner).toBe(0);await expect(page.locator('#resultNext')).toBeVisible();const finished=await snap(page);await page.evaluate(()=>campaignTest.step(120));expect(await snap(page)).toEqual(finished);await page.screenshot({path:'docs/quality/evidence/campaign-victory.png'});
 await page.click('#resultNext');await expect.poll(async()=>(await snap(page)).world?.levelId).toBe('ridgeline');const next=(await snap(page)).world;expect(next.tick).toBe(0);expect(next.units).toHaveLength(10);expect(next.commanders.map(c=>c.supply.balance)).toEqual([120,120]);expect(next.helicopter.hp).toBe(100);expect(next.helicopter.ammo).toBe(120);expect(next.bases.find(b=>b.id==='red-fob').y).toBe(385);
 await page.setViewportSize({width:844,height:390});await page.click('#menuToggle');await page.click('#jumpRed');await page.screenshot({path:'docs/quality/evidence/campaign-ridgeline-landscape.png'});await setupCapture(page);await page.evaluate(()=>campaignTest.step(600));await expect(page.locator('#resultText')).toContainText('The next mission is unlocked');await expect(page.locator('#resultNext')).toBeVisible();await page.click('#resultMenu');await expect(page.locator('#campaignProgress')).toContainText('2 / 5 complete');await page.reload();await expect(page.locator('[data-level="ridgeline"]')).toBeEnabled();expect((await snap(page)).progress.completed).toHaveLength(2);
});
test('CP-04 defeat cannot unlock next, retry resets army/resources, ending flight returns to stopped menu',async({page})=>{
 await ready(page);await start(page);await setupCapture(page,1);await page.evaluate(()=>campaignTest.step(600));await expect(page.locator('#resultTitle')).toHaveText('Defeat');await expect(page.locator('#resultNext')).toBeHidden();expect((await snap(page)).progress.completed).toEqual([]);await page.click('#resultNewGame');await expect.poll(async()=>(await snap(page)).mode).toBe('play');expect((await snap(page)).world.tick).toBe(0);expect((await snap(page)).world.units).toHaveLength(10);await page.click('#menuToggle');await page.click('#endSession');expect((await snap(page)).world).toBeNull();await expect(page.locator('[data-level="ridgeline"]')).toBeDisabled();
});
test('CP-01 failed/invalid JSON preserves menu and retries successfully; no partial battlefield',async({page})=>{
 await page.route('**/campaign/campaign.json',r=>r.fulfill({status:503,body:'offline'}));await page.goto('/campaign.html?test');await expect(page.locator('#campaignError')).toContainText('503');await page.unroute('**/campaign/campaign.json');await page.click('#retryLoad');await expect(page.locator('[data-level="first-assault"]')).toBeEnabled();
 await page.route('**/campaign/first-assault.json',r=>r.fulfill({json:{schemaVersion:99}}));await page.click('[data-level="first-assault"]');await expect(page.locator('#campaignError')).toContainText('Invalid battlefield');expect((await snap(page)).world).toBeNull();await page.unroute('**/campaign/first-assault.json');await start(page);expect((await snap(page)).world.levelId).toBe('first-assault');
});
test('CP-04 blocked persistent storage retains session unlock and honestly reports that it was not saved',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}}));await ready(page);await start(page);await setupCapture(page);await page.evaluate(()=>campaignTest.step(600));await expect(page.locator('#resultText')).toContainText('could not be saved');await page.click('#resultMenu');await expect(page.locator('[data-level="ridgeline"]')).toBeEnabled();await expect(page.locator('#campaignProgress')).toContainText('could not be saved');await page.reload();await expect(page.locator('[data-level="ridgeline"]')).toBeDisabled();
});

test('CAP-01 Campaign rocketeer recovers after passing enemy HQ and launches real rockets',async({page})=>{
 await page.setViewportSize({width:844,height:390});await ready(page);await start(page);
 const id=await page.evaluate(()=>{const w=campaignTest.snapshot().world;campaignTest.systems({commanders:false,flight:false,repairs:false});for(const u of w.units)campaignTest.patchUnit(u.id,{hp:0});return campaignTest.spawn(0,'rocket',2760);});
 await page.evaluate(()=>campaignTest.step(120*14));const w=(await snap(page)).world,u=w.units.find(u=>u.id===id),hq=w.bases.find(b=>b.id==='red-hq');expect(u.x).toBeLessThan(2600);expect(u.shotsFired).toBeGreaterThan(0);expect(hq.defensePoints).toBeLessThan(6);expect(hq.team).toBe(1);expect(hq.captureProgress).toBe(0);
 await page.click('#menuToggle');await page.click('#jumpRed');await page.mouse.move(500,180);await page.mouse.down();await page.mouse.move(200,180);await page.mouse.up();await page.screenshot({path:'docs/quality/evidence/campaign-rocket-recovery.png'});
});
test('CP-02/PL-02 a capped capture rifle walks past guards and an assembling platoon',async({page})=>{
 await page.setViewportSize({width:844,height:390});await ready(page);await start(page);
 await page.evaluate(()=>{
  campaignTest.systems({weapons:false,flight:false,repairs:false});
  for(const u of campaignTest.snapshot().world.units)campaignTest.patchUnit(u.id,{hp:0});
 });
 await page.click('#blueSergeant');
 const guardId=await page.evaluate(()=>{
  const w=campaignTest.snapshot().world,base=w.bases.find(b=>b.id==='blue-fob');
  const guardId=campaignTest.spawn(0,'rocket',base.x);
  campaignTest.patchUnit(guardId,{guardBase:base.x,guardSlot:0,arrived:true});
  for(let i=0;i<13;i++)campaignTest.spawn(0,'rocket',2760);
  campaignTest.step(240);
  campaignTest.systems({commanders:false});
  for(const u of campaignTest.snapshot().world.units)if(u.team===1)campaignTest.patchUnit(u.id,{hp:0});
  return guardId;
 });
 const capture=page.locator('#blueCapture');
 await expect(page.locator('#blueRifle')).toBeDisabled();
 await page.click('#menuToggle');await page.click('#pause');await page.click('#menuToggle');
 await capture.scrollIntoViewIfNeeded();await expect(capture).toBeDisabled();
 const paused=await snap(page);
 expect((await page.evaluate(()=>campaignTest.interact.click('blueCapture'))).ok).toBe(false);
 expect(await snap(page)).toEqual(paused);
 await page.click('#pause');await page.click('#menuToggle');
 await capture.scrollIntoViewIfNeeded();
 await expect(capture).toBeInViewport();await expect(capture).toBeEnabled();
 await expect(capture).toContainText('retire rocket');
 await page.screenshot({path:'docs/quality/evidence/campaign-capture-recruit-landscape.png'});
 await capture.click();
 let w=(await snap(page)).world;
 const fresh=w.units.find(u=>u.hp>0&&u.team===0&&u.type==='rifle'&&!u.isSergeant);
 expect(fresh.x).toBe(170);expect(fresh.hp).toBe(3);
 expect(w.units.filter(u=>u.hp>0&&u.team===0)).toHaveLength(15);
 expect(w.units.filter(u=>u.retired)).toHaveLength(1);
 expect(w.units.find(u=>u.id===guardId)).toEqual(paused.world.units.find(u=>u.id===guardId));
 const beforeSupply=paused.world.commanders[0].supply;
 expect(w.commanders[0].supply.spent-beforeSupply.spent).toBe(25);
 expect(w.commanders[0].supply.balance).toBeCloseTo(beforeSupply.balance-25);
 await expect(capture).toBeDisabled();
 await page.click('#menuToggle');await page.evaluate(()=>campaignTest.step(120*25));
 w=(await snap(page)).world;
 const r=w.units.find(u=>u.id===fresh.id),group=w.platoons.groups.find(g=>g.team===0);
 expect(group.phase).toBe('rally');
 expect(group.slots.filter(slot=>slot.type==='rifle').every(slot=>slot.unitId===null)).toBe(true);
 expect(r.order.captureReinforcement).toBe(true);expect(r.platoonId==null).toBe(true);
 expect(r.x).toBeGreaterThan(w.bases.find(b=>b.id==='blue-fob').x);expect(r.guardBase).toBeNull();
 expect(w.commanders[0].supply.spent).toBe(beforeSupply.spent+25);
});

test('CP-01/04 original saves continue through three authored missions in horizontal view',async({page})=>{
 await page.setViewportSize({width:844,height:390});
 await page.addInitScript(()=>{
  const key='chopperjohn:campaign:first-sorties:v1';
  if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({schemaVersion:1,completed:['first-assault','ridgeline']}));
 });
 await ready(page);
 const missions=['river-crossing','high-pass','twin-outposts'];
 await expect(page.locator('#campaignProgress')).toContainText('2 / 5 complete');
 const first=page.locator('[data-level="first-assault"]');
 const last=page.locator('[data-level="twin-outposts"]');
 await first.scrollIntoViewIfNeeded();await expect(first).toBeInViewport();
 await last.scrollIntoViewIfNeeded();await expect(last).toBeInViewport();await expect(last).toBeDisabled();
 await page.screenshot({path:'docs/quality/evidence/campaign-expanded-landscape.png'});
 await start(page,missions[0]);
 for(const [i,id] of missions.entries()){
  await expect.poll(async()=>(await snap(page)).world?.levelId).toBe(id);
  const fresh=(await snap(page)).world;
  expect(fresh.tick).toBe(0);expect(fresh.units).toHaveLength(10);
  expect(fresh.commanders.map(c=>c.supply.balance)).toEqual([120,120]);
  await page.click('#menuToggle');await page.click('#jumpRed');
  await page.screenshot({path:'docs/quality/evidence/campaign-'+id+'-landscape.png'});
  await setupCapture(page);
  await page.evaluate(()=>campaignTest.step(599));
  expect((await snap(page)).mode).toBe('play');
  await page.evaluate(()=>campaignTest.step(1));
  expect((await snap(page)).world.result.winner).toBe(0);
  if(i<missions.length-1)await page.click('#resultNext');
 }
 await expect(page.locator('#resultText')).toContainText('All missions complete');
 await expect(page.locator('#resultNext')).toBeHidden();
 await page.click('#resultMenu');
 await expect(page.locator('#campaignProgress')).toContainText('5 / 5 complete');
 await page.reload();await expect(last).toBeEnabled();
 expect((await snap(page)).progress.completed).toEqual(['first-assault','ridgeline',...missions]);
 await start(page,missions[2]);
 expect((await snap(page)).world.bases.filter(b=>!b.main&&b.team===1)).toHaveLength(2);
 expect((await snap(page)).world.tick).toBe(0);
});
