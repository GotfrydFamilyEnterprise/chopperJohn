import {expect, test} from '@playwright/test';

test.use({viewport: {width: 844, height: 390}});

test('CP-04 Campaign installation and foreground release check preserve saved progress', async ({page}, testInfo) => {
 const progressKey = 'chopperjohn:campaign:first-sorties:v1';
 let published = '2.4.3';
 await page.route(/\/campaign\.html(?:\?|$)/, async route => {
  if (route.request().resourceType() !== 'fetch') {
   if (!new URL(route.request().url()).searchParams.has('release')) return route.continue();
   const response = await route.fetch();
   const body = (await response.text()).replace('name="campaign-version" content="2.4.3"', 'name="campaign-version" content="2.4.4"');
   return route.fulfill({response, body});
  }
  await route.fulfill({contentType: 'text/html', body: `<meta name="campaign-version" content="${published}">`});
 });
 await page.goto('/campaign.html?test');
 await expect(page.locator('.menuVersion')).toContainText('v2.4.3');
 const manifestLink = await page.locator('link[rel=manifest]').getAttribute('href');
 const manifest = await (await page.request.get(manifestLink)).json();
 expect(manifest.start_url).toBe('./campaign.html');
 const update = page.locator('#mainMenu [data-campaign-update]');
 await expect(update).toBeHidden();
 await page.evaluate(key => localStorage.setItem(key, JSON.stringify({schemaVersion: 1, completed: ['first-assault']})), progressKey);
 published = '2.4.4';
 await expect.poll(async () => {
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  return update.isVisible();
 }).toBe(true);
 await expect(update).toHaveText('Reload for v2.4.4');
 await page.screenshot({path: testInfo.outputPath('campaign-update-landscape.png')});
 await update.click();
 await expect(page).toHaveURL(/release=2\.4\.4/);
 await expect(page.locator('.menuVersion')).toContainText('v2.4.4');
 await expect(page.locator('[data-level="ridgeline"]')).toBeEnabled();
});
