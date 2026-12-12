import {expect, test} from '@playwright/test';

test.use({viewport: {width: 844, height: 390}});

const state = page => page.evaluate(() => campaignTest.snapshot().world);
const step = (page, ticks) => page.evaluate(ticks => campaignTest.step(ticks), ticks);
const transport = page => page.locator('#helicopterTransport');
const rockets = page => page.locator('#passengerRocket');

async function loadPassengers(page, mission) {
  if (mission === 'ridgeline') {
    await page.addInitScript(() => localStorage.setItem(
      'chopperjohn:campaign:first-sorties:v1',
      JSON.stringify({schemaVersion: 1, completed: ['first-assault']}),
    ));
  }
  await page.goto('/campaign.html?test');
  await page.locator(`[data-level="${mission}"]`).click();
  await expect.poll(async () => (await state(page))?.levelId).toBe(mission);
  await expect(rockets(page)).toBeHidden();

  const ids = await page.evaluate(() => {
    const {units} = campaignTest.snapshot().world;
    const rifle = units.find(unit => unit.team === 0 && unit.type === 'rifle' && unit.order.role === 'opening-assault');
    const rocket = units.find(unit => unit.team === 0 && unit.type === 'rocket' && unit.order.role === 'opening-assault');
    campaignTest.systems({commanders: false, flight: false, repairs: false, weapons: false});
    campaignTest.patchHelicopter({x: 700, y: 437, grounded: true});
    for (const unit of units) {
      if (unit.id !== rifle.id && unit.id !== rocket.id) campaignTest.patchUnit(unit.id, {hp: 0});
    }
    campaignTest.patchUnit(rifle.id, {x: 665});
    campaignTest.patchUnit(rocket.id, {x: 745});
    campaignTest.step(0);
    return {rifle: rifle.id, rocket: rocket.id};
  });
  await expect(transport(page)).toHaveText('Board');
  await transport(page).click();
  await step(page, 360);
  expect((await state(page)).transport.passengerIds).toEqual([ids.rifle, ids.rocket]);
  return ids;
}

async function hold(page, control) {
  const {x, y, width, height} = await control.boundingBox();
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
}

test('TR-05 aboard rocketeer aims and reloads a normal rocket through the Rockets control', async ({page}, testInfo) => {
  const ids = await loadPassengers(page, 'first-assault');
  await page.evaluate(() => {
    campaignTest.patchHelicopter({x: 1550, y: 350, grounded: false});
    campaignTest.systems({weapons: true});
    campaignTest.step(0);
  });
  const control = rockets(page);
  const status = page.locator('#passengerRocketStatus');
  await expect(control).toHaveAccessibleName('Rockets');
  await expect(control).toBeInViewport();
  await expect(control).toBeEnabled();
  await expect(status).toContainText('Hold to aim');
  await step(page, 120);
  const before = await state(page);
  expect(before.stats.rocketShots).toBe(0);

  await hold(page, control);
  await step(page, 24);
  const aiming = await state(page);
  const gunner = world => world.units.find(unit => unit.id === ids.rocket);
  expect(aiming.stats.rocketShots).toBe(before.stats.rocketShots);
  expect(gunner(aiming).rocketAimTime).toBeGreaterThan(0);
  await expect(status).toContainText('Aiming');
  await page.screenshot({path: testInfo.outputPath('campaign-passenger-rocket-aim-landscape.png')});

  await step(page, 66);
  const launched = await state(page);
  expect(launched.stats.rocketShots).toBe(before.stats.rocketShots + 1);
  expect(launched.helicopter.ammo).toBe(before.helicopter.ammo);
  expect(launched.stats.helicopterShots).toBe(before.stats.helicopterShots);
  expect(launched.projectiles).toContainEqual(expect.objectContaining({
    kind: 'rocket', team: 0, shooterId: ids.rocket,
  }));
  expect(gunner(launched).rocketCooldown).toBeGreaterThan(2.8);
  await expect(status).toContainText('Reloading');
  await page.screenshot({path: testInfo.outputPath('campaign-passenger-rocket-reload-landscape.png')});
  await page.mouse.up();
  await step(page, 380);
  const reloaded = await state(page);
  expect(gunner(reloaded).rocketCooldown).toBe(0);
  expect(reloaded.stats.rocketShots).toBe(launched.stats.rocketShots);
  expect(reloaded.bases.find(base => base.id === 'red-fob').defensePoints).toBeLessThan(20);
  await expect(status).toContainText('Hold to aim');

  await page.locator('#menuToggle').click();
  await page.locator('#pause').click();
  await expect(control).toBeVisible();
  await expect(control).toBeDisabled();
  await page.locator('#menuToggle').click();
  await page.locator('#pause').click();
  await expect(control).toBeEnabled();

  await page.evaluate(() => {
    campaignTest.patchHelicopter({x: 1550, y: 437, grounded: true});
    campaignTest.step(0);
  });
  await expect(control).toBeInViewport();
  await expect(transport(page)).toHaveText('Unload');
  await transport(page).click();
  expect((await state(page)).transport.passengerIds).toEqual([]);
  await expect(control).toBeHidden();
});

test('TR-02/04/06 high and low Ridgeline rappels earn credit on touchdown, and drift requires a fresh hold', async ({page}, testInfo) => {
  const {rifle, rocket} = await loadPassengers(page, 'ridgeline');
  await page.evaluate(() => {
    campaignTest.patchHelicopter({x: 2130, y: 130, grounded: false});
    campaignTest.step(0);
  });
  await expect(transport(page)).toHaveText('Rappel');
  await hold(page, transport(page));
  await step(page, 108);
  const descending = await state(page);
  const {descent} = descending.transport;
  expect(descent).toMatchObject({unitId: rifle, x: 2130});
  expect(descent.groundY - descent.startY).toBeGreaterThan(100);
  expect(descending.airlift.delivered).toEqual({rifle: false, rocket: false});
  await page.screenshot({path: testInfo.outputPath('campaign-high-rappel-landscape.png')});

  await page.evaluate(() => campaignTest.patchHelicopter({x: 2150, vx: 40, observedVx: 40}));
  await step(page, 380);
  const landed = await state(page);
  expect(landed.transport.descent).toBeNull();
  expect(landed.transport.passengerIds).toEqual([rocket]);
  expect(landed.airlift.delivered).toEqual({rifle: true, rocket: false});
  await page.evaluate(() => campaignTest.patchHelicopter({y: 325, vx: 0, observedVx: 0}));
  await step(page, 90);
  expect((await state(page)).transport.passengerIds).toEqual([rocket]);
  await page.mouse.up();

  await hold(page, transport(page));
  await step(page, 50);
  const lowDescent = (await state(page)).transport.descent;
  expect(lowDescent).toMatchObject({unitId: rocket});
  expect(lowDescent.groundY - lowDescent.startY).toBeLessThan(35);
  await step(page, 120);
  await page.mouse.up();
  const complete = await state(page);
  expect(complete.transport.passengerIds).toEqual([]);
  expect(complete.airlift.delivered).toEqual({rifle: true, rocket: true});
  await expect(rockets(page)).toBeHidden();
});
