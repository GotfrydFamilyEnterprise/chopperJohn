import {expect, test} from '@playwright/test';

test.use({viewport: {width: 844, height: 390}});

const firstAssault = '**/campaign/first-assault.json';
const snapshot = page => page.evaluate(() => campaignTest.snapshot());

async function openCampaign(page, tactic) {
  if (tactic) {
    await page.route(firstAssault, async route => {
      const response = await route.fetch();
      const map = await response.json();
      for (const faction of map.factions) faction.platoonTactic = tactic;
      await route.fulfill({response, json: map});
    });
  }
  await page.goto('/campaign.html?test');
  await page.locator('[data-level="first-assault"]').click();
}

async function openTactics(page) {
  await page.locator('#menuToggle').click();
  const selector = page.getByLabel('Next platoon strategy');
  await selector.scrollIntoViewIfNeeded();
  await expect(selector).toBeInViewport();
  return selector;
}

test('PL-01/04 selects Protected Siege and deploys a normal-price Campaign sergeant', async ({page}, testInfo) => {
  await openCampaign(page);
  await expect.poll(async () => (await snapshot(page)).mode).toBe('play');
  const selector = await openTactics(page);
  await expect(selector).toHaveValue('siege');
  const initial = (await snapshot(page)).world;
  expect(initial.platoons.redStrategy).toBe('assault');

  await selector.selectOption({label: 'Protected Siege'});
  await expect(selector).toHaveValue('protected-siege');
  await page.locator('#menuToggle').click();
  await page.locator('#blueSergeant').click();

  const deployed = (await snapshot(page)).world;
  const group = deployed.platoons.groups.find(group => group.team === 0);
  expect(group.strategy).toBe('protected-siege');
  expect(deployed.units.find(unit => unit.id === group.leaderId)).toMatchObject({hp: 3, x: 170});
  expect(deployed.commanders[0].supply).toMatchObject({spent: 25, balance: 95, cooldown: 2});

  await openTactics(page);
  const status = page.locator('#platoonStatus');
  await expect(status).toContainText('Protected Siege');
  await status.evaluate(element => element.scrollIntoView({block: 'nearest'}));
  await expect(selector).toBeInViewport();
  await page.screenshot({path: testInfo.outputPath('campaign-protected-siege-landscape.png')});
  await selector.selectOption('spread');
  expect((await snapshot(page)).world.platoons.groups[0].strategy).toBe('protected-siege');
});

test('CP-01/02 configured Protected Siege reaches red recruitment and resets the blue selector', async ({page}) => {
  await openCampaign(page, 'protected-siege');
  await expect.poll(async () => (await snapshot(page)).mode).toBe('play');
  const selector = await openTactics(page);
  await expect(selector).toHaveValue('protected-siege');
  await selector.selectOption('assault');
  await page.locator('#menuToggle').click();
  await page.evaluate(() => campaignTest.step(120 * 20));

  const active = (await snapshot(page)).world;
  const red = active.platoons.groups.find(group => group.team === 1);
  expect(red.strategy).toBe('protected-siege');
  expect(active.commanders[1].supply.ledger).toContainEqual(
    expect.objectContaining({unitId: red.leaderId, type: 'rifle', cost: 25}),
  );
  expect(active.platoons.groups.filter(group => group.team === 0)).toEqual([]);
  expect(active.commanders[0].supply.spent).toBe(0);

  await openTactics(page);
  await expect(selector).toHaveValue('assault');
  await page.getByRole('button', {name: 'Retry level'}).click();
  await expect.poll(async () => (await snapshot(page)).world?.tick).toBe(0);
  await openTactics(page);
  await expect(selector).toHaveValue('protected-siege');
  const reset = (await snapshot(page)).world;
  expect(reset.platoons.groups).toEqual([]);
  expect(reset.commanders.map(commander => commander.supply.balance)).toEqual([120, 120]);
});

test('CP-01 invalid mission tactics fail to load without creating a world', async ({page}) => {
  await openCampaign(page, 'invalid-tactic');
  await expect(page.locator('#campaignError')).toContainText('Invalid battlefield');
  expect(await snapshot(page)).toMatchObject({mode: 'menu', world: null});
});
