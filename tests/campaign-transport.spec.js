import {expect, test} from '@playwright/test';

test.use({viewport: {width: 844, height: 390}});

const state = page => page.evaluate(() => campaignTest.snapshot().world);
const advance = (page, ticks) => page.evaluate(ticks => campaignTest.step(ticks), ticks);
const transportButton = page => page.locator('#helicopterTransport');

async function preparePickup(page) {
  await page.goto('/campaign.html?test');
  await page.locator('[data-level="first-assault"]').click();
  await expect.poll(() => page.evaluate(() => campaignTest.snapshot().mode)).toBe('play');

  return page.evaluate(() => {
    const {units, bases} = campaignTest.snapshot().world;
    const friendly = units.filter(unit => unit.team === 0);
    const [rifle, guard] = friendly.filter(unit => unit.type === 'rifle');
    const rocket = friendly.find(unit => unit.type === 'rocket');
    const fob = bases.find(base => base.id === 'blue-fob');
    campaignTest.systems({commanders: false, flight: false, repairs: false, weapons: false});
    campaignTest.patchHelicopter({x: 1000, y: 437, grounded: true});
    for (const unit of units) {
      if (![rifle, rocket, guard].includes(unit)) campaignTest.patchUnit(unit.id, {hp: 0});
    }
    campaignTest.patchUnit(rifle.id, {x: 1070, order: {role: 'advance'}});
    campaignTest.patchUnit(rocket.id, {x: 920, order: {role: 'advance'}});
    campaignTest.patchUnit(guard.id, {x: 1001, guardBase: fob.x, guardSlot: 0});
    campaignTest.step(0);
    return {rifle: rifle.id, rocket: rocket.id, guard: guard.id};
  });
}

function passengers(world) {
  return [...world.transport.passengerIds].sort((a, b) => a - b);
}

test('TR-01/03 landed transport walks two existing troops aboard and unloads them without spending', async ({page}, testInfo) => {
  const {rifle, rocket, guard} = await preparePickup(page);
  const button = transportButton(page);
  const manifest = page.locator('#transportManifest');
  const before = await state(page);
  await expect(button).toBeInViewport();
  await expect(button).toContainText('Board');
  await button.click();

  await advance(page, 1);
  const walking = await state(page);
  expect(walking.transport.boardingIds).toEqual(expect.arrayContaining([rifle, rocket]));
  expect(walking.transport.boardingIds).toHaveLength(2);
  expect(passengers(walking)).toEqual([]);
  const approachingRifle = walking.units.find(unit => unit.id === rifle);
  expect(approachingRifle.x).toBeLessThan(1070);
  expect(1070 - approachingRifle.x).toBeLessThanOrEqual(47 / 120 + 1e-7);
  expect(walking.units.find(unit => unit.id === guard)).toMatchObject({guardBase: 850, hp: 3});

  await advance(page, 120 * 4);
  const loaded = await state(page);
  expect(passengers(loaded)).toEqual([rifle, rocket].sort((a, b) => a - b));
  expect(loaded.transport.boardingIds).toEqual([]);
  await expect(button).toContainText('Unload');
  await expect(manifest).toContainText(/rifle/i);
  await expect(manifest).toContainText(/rocket/i);
  await expect(manifest).toContainText(/2\s*\/\s*2/);
  await expect(manifest).toBeInViewport();
  await page.screenshot({path: testInfo.outputPath('campaign-transport-loaded-landscape.png')});

  await page.evaluate(() => campaignTest.systems({flight: true}));
  await page.locator('#field').focus();
  await page.keyboard.down('KeyW');
  await advance(page, 120);
  await page.keyboard.up('KeyW');
  const lifted = await state(page);
  expect(lifted.helicopter.grounded).toBe(false);
  expect(lifted.helicopter.y).toBeLessThan(loaded.helicopter.y - 30);
  expect(passengers(lifted)).toEqual(passengers(loaded));
  await page.keyboard.down('KeyD');
  await advance(page, 120);
  await page.keyboard.up('KeyD');
  const flown = await state(page);
  expect(flown.helicopter.x).toBeGreaterThan(lifted.helicopter.x + 30);
  expect(passengers(flown)).toEqual(passengers(loaded));

  await page.evaluate(() => {
    campaignTest.systems({flight: false});
    campaignTest.patchHelicopter({x: 1250, y: 437, grounded: true, vx: 0, vy: 0, angle: 0});
    campaignTest.step(0);
  });
  await button.click();
  await advance(page, 1);
  const unloaded = await state(page);
  expect(passengers(unloaded)).toEqual([]);
  for (const [id, hp] of [[rifle, 3], [rocket, 4]]) {
    const soldier = unloaded.units.find(unit => unit.id === id);
    expect(soldier.hp).toBe(hp);
    expect(Math.abs(soldier.x - 1250)).toBeLessThan(40);
    expect(soldier.transportState).toBeFalsy();
  }
  expect(unloaded.commanders[0].supply).toEqual(before.commanders[0].supply);
  expect(unloaded.units.filter(unit => unit.team === 0 && unit.hp > 0)).toHaveLength(3);
});

test('TR-02/03 real touch cancellation clears rappel hold and drift prevents a second descent', async ({page, context}, testInfo) => {
  const {rifle, rocket} = await preparePickup(page);
  const button = transportButton(page);
  await button.click();
  await advance(page, 120 * 4);
  const cargo = [rifle, rocket].sort((a, b) => a - b);
  expect(passengers(await state(page))).toEqual(cargo);
  await page.evaluate(() => {
    campaignTest.patchHelicopter({x: 1250, y: 390, grounded: false});
    campaignTest.step(0);
  });
  await expect(button).toContainText('Rappel');

  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
  const {x, y, width, height} = await button.boundingBox();
  const hold = () => cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart', touchPoints: [{id: 1, x: x + width / 2, y: y + height / 2}],
  });
  const release = type => cdp.send('Input.dispatchTouchEvent', {type, touchPoints: []});

  await hold();
  await advance(page, 18);
  expect((await state(page)).transport.holdTime).toBeGreaterThan(0);
  await release('touchCancel');
  await advance(page, 70);
  const canceled = await state(page);
  expect(canceled.transport).toMatchObject({descent: null, holdTime: 0});
  expect(passengers(canceled)).toEqual(cargo);

  await hold();
  await advance(page, 78);
  const descending = await state(page);
  expect(descending.transport.descent).not.toBeNull();
  const {unitId, x: dropX, y: dropY, groundY} = descending.transport.descent;
  expect(cargo).toContain(unitId);
  expect(dropY).toBeLessThan(groundY);
  const remaining = cargo.find(id => id !== unitId);
  expect(passengers(descending)).toEqual([remaining]);
  await page.screenshot({path: testInfo.outputPath('campaign-transport-rappel-landscape.png')});

  await page.evaluate(() => campaignTest.patchHelicopter({vx: 40, observedVx: 40}));
  await advance(page, 120 * 3);
  const finished = await state(page);
  expect(finished.transport.descent).toBeNull();
  expect(passengers(finished)).toEqual([remaining]);
  expect(finished.units.find(unit => unit.id === unitId)).toMatchObject({y: groundY});
  const landed = finished.units.find(unit => unit.id === unitId);
  expect(landed.transportState).toBeFalsy();
  expect(Math.abs(landed.x - dropX)).toBeLessThan(47 * 3);

  await page.evaluate(() => campaignTest.patchHelicopter({vx: 0, observedVx: 0}));
  await advance(page, 70);
  expect(passengers(await state(page))).toEqual([remaining]);
  await release('touchEnd');
  await hold();
  await advance(page, 55);
  expect((await state(page)).transport.descent?.unitId).toBe(remaining);
  await release('touchEnd');
});
