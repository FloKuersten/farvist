import assert from 'node:assert/strict';
import { before, after, test } from 'node:test';
import puppeteer from 'puppeteer';
import { startPreview } from './lib/site-preview.mjs';

let site, browser;
before(async () => {
  site = await startPreview();
  browser = await puppeteer.launch({ headless: true });
});
after(async () => { await browser?.close(); await site?.close(); });

async function openDashboard(t, width = 390, javascript = true) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const errors = [];
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(10000);
  await page.setViewport({ width, height: 900 });
  await page.setJavaScriptEnabled(javascript);
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.origin === site.origin && request.method() === 'GET') return request.continue();
    if (!['fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname)) errors.push(request.url());
    return request.abort();
  });
  await page.goto(site.origin + '/examples/dashboard.html');
  return page;
}

test('mobile navigation, keyboard focus, responsive transitions and project filters', async t => {
  const page = await openDashboard(t);
  const nav = '#workspace-navigation';
  const expanded = () => page.$eval(nav, el => el.open);
  assert.equal(await expanded(), false);
  await page.focus(nav + ' summary');
  await page.keyboard.press('Enter');
  assert.equal(await expanded(), true);
  await page.keyboard.press('Escape');
  assert.equal(await expanded(), false);
  await page.keyboard.press('Enter');
  await page.click(nav + ' a[href="#projects"]');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'projects');
  assert.equal(await expanded(), false);
  await page.type('#project-search', 'Ada');
  const shown = () => page.$$eval('[data-project-row]:not([hidden])', rows => rows.length);
  assert.equal(await shown(), 2);
  await page.select('#status-filter', 'complete');
  assert.equal(await shown(), 0);
  await page.focus('#clear-filters');
  await page.keyboard.press('Enter');
  assert.equal(await shown(), 5);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'project-search');
  for (const width of [320, 390, 820, 1024, 1181, 1440]) {
    await page.setViewport({ width, height: 900 });
    await page.waitForFunction(() => document.querySelector('#workspace-navigation').open === (innerWidth > 820));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll('.project-table .badge')].every(badge =>
        badge.scrollWidth <= badge.clientWidth + 1 &&
        badge.getBoundingClientRect().right <= document.querySelector('#projects').getBoundingClientRect().right)),
    'No clipped status or page overflow at ' + width);
  }
});

test('project creation rejects duplicates, inserts plain text, updates totals and resets on reload', async t => {
  const page = await openDashboard(t, 1280);
  await page.click('#open-project');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'project-name');
  await page.type('#project-name', '  STUDIO WEBSITE  ');
  await page.keyboard.press('Enter');
  assert.match(await page.$eval('#project-error', el => el.textContent), /already exists/);
  await page.$eval('#project-name', el => el.select());
  const title = '<b>New workspace</b>';
  await page.keyboard.type(title);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.activeElement.id === 'open-project');
  assert.equal(await page.$eval('.project-name', el => el.textContent), title);
  assert.equal(await page.$('.project-name b'), null);
  assert.equal(await page.$eval('#total-projects', el => el.textContent), '6');
  await page.click('[data-task]:not(:checked)');
  assert.match(await page.$eval('#task-count', el => el.textContent), /2 of 3/);
  await page.reload();
  assert.equal(await page.$eval('#total-projects', el => el.textContent), '5');
  await page.click('#open-project');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.activeElement.id === 'open-project');
});

test('static preview and accessibility preferences', async t => {
  const preview = await openDashboard(t, 360, false);
  assert.equal(await preview.$eval('#open-project', el => el.disabled), true);
  assert.equal(await preview.$$eval('[data-project-row]', rows => rows.length), 5);
  assert.ok(await preview.$('#workspace-navigation a[href="#team"]'));
  const page = await openDashboard(t);
  const client = await page.createCDPSession();
  await client.send('Emulation.setEmulatedMedia', { features: [
    { name: 'forced-colors', value: 'active' }, { name: 'prefers-reduced-motion', value: 'reduce' },
  ] });
  await page.focus('#project-search');
  assert.equal(await page.$eval('#project-search', el => getComputedStyle(el).outlineStyle), 'solid');
  assert.equal(await page.$eval('.workspace-heading', el => getComputedStyle(el).animationName), 'none');
});
