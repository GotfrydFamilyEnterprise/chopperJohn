import {expect, test} from '@playwright/test';

test.use({viewport: {width: 844, height: 390}});

const state = page => page.evaluate(() => campaignTest.snapshot().world);
const step = (page, ticks) => page.evaluate(ticks => campaignTest.step(ticks), ticks);
const button = page => page.locator('#helicopterTransport');
const objective = page => page.locator('#airliftObjective');
const pending = {rifle: false, rocket: false};
const complete = {rifle: true, rocket: true};
const dropX = 2130;

async function startMission(page, level) {
  if (level === 'ridgeline') {
    await page.addInitScript(() => localStorage.setItem(
      'chopperjohn:campaign:first-sorties:v1',
      JSON.stringify({schemaVersion: 1, completed: ['first-assault']}),
    ));
  }
  await page.goto('/campaign.html?test');
  await page.locator(`[data-level="${level}"]`).click();
  await expect.poll(async () => (await state(page))?.levelId).toBe(level);
}

async function boardWestOfRidge(page) {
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
    return [rifle.id, rocket.id];
  });
  await expect(button(page)).toHaveText('Board');
  await button(page).click();
  await step(page, 360);
  const boarded = await state(page);
  expect(boarded.transport.passengerIds).toEqual(expect.arrayContaining(ids));
  expect(boarded.airlift.delivered).toEqual(pending);
  return ids;
}

async function placeAtDropZone(page, grounded) {
  await page.evaluate(({x, grounded}) => {
    // The east slope drops 50 pixels over 300 world units after x2020.
    const ground = at => 335 + (at - 2020) / 6;
    campaignTest.systems({flight: false});
    campaignTest.patchHelicopter({
      x, y: grounded ? ground(x - 32) - 23 : ground(x) - 70, grounded,
      vx: 0, vy: 0, observedVx: 0, observedVy: 0, angle: 0, rotorAngle: 0,
    });
    campaignTest.step(0);
  }, {x: dropX, grounded});
}

test('TR-04 Ridgeline airlift credits landed unload after flight and clears on retry', async ({page}, testInfo) => {
  await startMission(page, 'ridgeline');
  await expect(objective(page)).toBeInViewport();
  await expect(objective(page)).toContainText(/airlift/i);
  const ids = await boardWestOfRidge(page);

  await page.evaluate(() => campaignTest.systems({flight: true}));
  await page.locator('#field').focus();
  await page.keyboard.down('KeyW');
  await step(page, 180);
  await page.keyboard.down('KeyD');
  await page.evaluate(targetX => {
    for (let block = 0; block < 100 && campaignTest.snapshot().world.helicopter.x < targetX; block++) {
      campaignTest.step(12);
    }
  }, 2040);
  await page.keyboard.up('KeyD');
  await page.keyboard.up('KeyW');
  const flown = await state(page);
  expect(flown.helicopter).toMatchObject({grounded: false});
  expect(flown.helicopter.x).toBeGreaterThanOrEqual(2040);
  expect(flown.helicopter.x).toBeLessThan(2220);
  expect(flown.transport.passengerIds).toEqual(expect.arrayContaining(ids));
  expect(flown.airlift.delivered).toEqual(pending);
  await page.screenshot({path: testInfo.outputPath('ridgeline-airlift-approach-landscape.png')});

  await placeAtDropZone(page, true);
  await expect(button(page)).toHaveText('Unload');
  expect((await state(page)).airlift.delivered).toEqual(pending);
  await page.screenshot({path: testInfo.outputPath('ridgeline-airlift-unload-landscape.png')});
  await button(page).click();
  const unloaded = await state(page);
  expect(unloaded.transport.passengerIds).toEqual([]);
  expect(unloaded.airlift.delivered).toEqual(complete);
  expect(unloaded.result).toBeNull();
  await expect(objective(page)).toContainText(/complete/i);

  await page.locator('#menuToggle').click();
  await page.getByRole('button', {name: 'Retry level'}).click();
  await expect.poll(async () => (await state(page))?.airlift?.delivered).toEqual(pending);
  const retried = await state(page);
  expect(retried.tick).toBe(0);
  expect(retried.transport.passengerIds).toEqual([]);
  await expect(objective(page)).toBeInViewport();
  await expect(objective(page)).toContainText('0/2');
});

test('TR-04 Ridgeline airlift credits each rappel on ground contact', async ({page}, testInfo) => {
  await startMission(page, 'ridgeline');
  await boardWestOfRidge(page);
  await placeAtDropZone(page, false);
  await expect(button(page)).toHaveText('Rappel');

  const {x, y, width, height} = await button(page).boundingBox();
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  await step(page, 78);
  const descending = await state(page);
  expect(descending.transport.descent?.y).toBeLessThan(descending.transport.descent?.groundY);
  expect(descending.airlift.delivered).toEqual(pending);
  await page.screenshot({path: testInfo.outputPath('ridgeline-airlift-rappel-landscape.png')});
  await page.mouse.up();
  await step(page, 120);
  const first = await state(page);
  const deliveredType = first.units.find(unit => unit.id === descending.transport.descent.unitId).type;
  expect(first.airlift.delivered).toEqual({...pending, [deliveredType]: true});
  expect(first.transport.descent).toBeNull();
  await expect(objective(page)).toContainText('1/2');
  await expect(button(page)).toHaveText('Rappel');

  await page.mouse.down();
  await step(page, 78);
  expect((await state(page)).airlift.delivered).toEqual(first.airlift.delivered);
  await page.mouse.up();
  await step(page, 120);
  expect((await state(page)).airlift.delivered).toEqual(complete);
  await expect(objective(page)).toContainText(/complete/i);
});

test('CP-01 First assault has no optional airlift objective', async ({page}) => {
  await startMission(page, 'first-assault');
  expect((await state(page)).airlift).toBeUndefined();
  await expect(objective(page)).toBeHidden();
  await expect(button(page)).toBeInViewport();
});
