// Check the built catalog's real consumer examples, not a second recipe fixture.
// Run after build:ai and build:agent. Requests are fulfilled from local release
// assets, so this check never depends on publication/CDN availability.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { readFile } from 'node:fs/promises';
import puppeteer from 'puppeteer';
import { classesFromCss } from './lib/css-classes.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const ctx = JSON.parse(await read('ai-context.json'));
assert.ok(ctx.appBuilder, 'Build the AI catalog before checking recipes');
const starter = ctx.recipes.find((r) => r.name === ctx.appBuilder.starter);
const appRecipes = ctx.recipes.filter((r) => ctx.appBuilder.recipeNames.includes(r.name));
const origin = 'http://farvist-recipes.test/';
const cdn = `https://cdn.jsdelivr.net/npm/farvist@${ctx.version}/`;
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const section = (text, name) => {
  const start = `<!-- ${name}:start -->`, end = `<!-- ${name}:end -->`;
  assert.equal(text.split(start).length, 2, `one ${name} start marker`);
  assert.equal(text.split(end).length, 2, `one ${name} end marker`);
  return text.split(start)[1].split(end)[0].trim();
};
let browser;
const dependencies = new Map();

before(async () => {
  for (const [path, contentType] of [['dist/farvist.min.css', 'text/css'], ['assets/farvist.js', 'text/javascript']]) {
    dependencies.set(cdn + path, { body: await read(path), contentType });
  }
  browser = await puppeteer.launch({ headless: true });
});
after(async () => { if (browser) await browser.close(); });

test('catalog recipes use supported classes and are preserved in human and agent outputs', async () => {
  const pkg = JSON.parse(await read('package.json'));
  assert.equal(ctx.version, pkg.version);
  assert.equal(appRecipes.length, ctx.appBuilder.recipeNames.length);
  assert.equal(new Set(ctx.recipes.map((r) => r.name)).size, ctx.recipes.length);
  const builds = {
    full: new Set(classesFromCss(await read('dist/farvist.css'))),
    slim: new Set(classesFromCss(await read('dist/farvist-slim.css'))),
  };
  const docs = await read('docs/index.html');
  const references = await read('skills/farvist/references/recipes.md');
  assert.equal(references, await read('.well-known/skills/farvist/references/recipes.md'));
  const fullContext = await read('llms-full.txt');
  const htmlFence = (html) => '```html\n' + html + '\n```';
  for (const recipe of [starter, ...appRecipes]) {
    assert.ok(recipe.integration && recipe.description, `${recipe.name}: integration contract`);
    for (const build of recipe.builds) {
      assert.ok(builds[build], `${recipe.name}: known build`);
      for (const [, value] of recipe.html.matchAll(/\bclass="([^"]*)"/g)) {
        for (const name of value.split(/\s+/).filter(Boolean)) {
          assert.ok(builds[build].has(name), `${recipe.name}: ${name} exists in ${build}`);
        }
      }
    }
    assert.ok(references.includes(htmlFence(recipe.html)), `${recipe.name}: agent reference is exact`);
    assert.ok(references.includes(recipe.integration), `${recipe.name}: integration notes survive generation`);
    assert.ok(fullContext.includes(htmlFence(recipe.html)), `${recipe.name}: full context is exact`);
    assert.ok(docs.includes('<pre class="snippet" tabindex="0"><code>' + escapeHtml(recipe.html)), `${recipe.name}: docs example is exact`);
  }
  assert.equal(section(await read('README.md'), 'app-quickstart'), htmlFence(starter.html));
  assert.equal(section(docs, 'app-quickstart'), `<pre class="snippet" tabindex="0"><code>${escapeHtml(starter.html)}</code></pre>`);
  for (const [, url] of starter.html.matchAll(/(?:src|href)="(https:[^"]+)"/g)) {
    assert.ok(dependencies.has(url), `starter dependency must pin this exact release: ${url}`);
  }
});

async function openStarter(t, { width = 360, javascript = true } = {}) {
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.setViewport({ width, height: 900 });
  await page.setJavaScriptEnabled(javascript);
  await page.setRequestInterception(true);
  const unexpected = [], errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => {
    if (request.url() === origin) return void request.respond({ contentType: 'text/html', body: starter.html });
    const dependency = dependencies.get(request.url());
    if (dependency) return void request.respond(dependency);
    // Browsers may request a favicon even though the starter needs none.
    if (request.url() === origin + 'favicon.ico') return void request.respond({ status: 204 });
    unexpected.push(request.url());
    void request.abort();
  });
  await page.evaluateOnNewDocument(() => { localStorage.clear(); });
  await page.goto(origin, { waitUntil: 'networkidle0' });
  t.after(() => { assert.deepEqual(errors, [], 'no browser errors'); assert.deepEqual(unexpected, [], 'no undeclared network requests'); });
  return page;
}

test('single-file app: mobile menu, skip link, theme, native details and honest preview form', async (t) => {
  const page = await openStarter(t);
  await page.keyboard.press('Tab');
  assert.equal(await page.$eval(':focus', (el) => el.className), 'skip-link');
  await page.keyboard.press('Enter');
  assert.equal(await page.$eval(':focus', (el) => el.id), 'app-main');
  assert.equal(await page.$eval('#app-nav', (el) => getComputedStyle(el).display), 'none');
  await page.click('[data-fv-nav-toggle]');
  assert.equal(await page.$eval('[data-fv-nav-toggle]', (el) => el.getAttribute('aria-expanded')), 'true');
  await page.click('[data-fv-theme-toggle]');
  assert.equal(await page.$eval('html', (el) => el.getAttribute('data-theme')), 'light');
  await page.click('[data-fv-theme-toggle]');
  assert.equal(await page.$eval('html', (el) => el.getAttribute('data-theme')), null);
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('[data-fv-nav-toggle]', (el) => el.getAttribute('aria-expanded')), 'false');
  await page.click('#projects summary');
  assert.equal(await page.$eval('#projects details', (el) => el.open), true);
  assert.equal(await page.$eval('#profile button', (el) => el.disabled && el.type === 'submit'), true);
  await page.type('#profile-name', 'A project owner');
  await page.keyboard.press('Enter');
  assert.equal(page.url(), origin + '#app-main', 'preview does not submit or navigate');
  const semantics = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const controls = [...document.querySelectorAll('input, select, textarea')];
    const refs = [...document.querySelectorAll('[aria-controls], [aria-labelledby], [aria-describedby], label[for]')];
    return {
      unique: new Set(ids).size === ids.length,
      main: document.querySelectorAll('main').length,
      labeled: controls.every((el) => el.labels?.length > 0),
      references: refs.every((el) => ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for'].every((name) =>
        !el.hasAttribute(name) || el.getAttribute(name).split(/\s+/).every((id) => document.getElementById(id)))),
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  assert.deepEqual(semantics, { unique: true, main: 1, labeled: true, references: true, overflow: false });
});

test('wide layout and no-JavaScript fallback keep navigation and card content usable', async (t) => {
  const page = await openStarter(t, { width: 1280, javascript: false });
  assert.equal(await page.$eval('#app-nav', (el) => getComputedStyle(el).display), 'flex');
  assert.equal(await page.$eval('[data-fv-nav-toggle]', (el) => getComputedStyle(el).display), 'none');
  const positions = await page.$$eval('#projects article', (els) => els.map((el) => el.getBoundingClientRect().top));
  assert.equal(positions[0], positions[1], 'cards share a row on wide screens');
  await page.setViewport({ width: 360, height: 900 });
  assert.equal(await page.$eval('#app-nav', (el) => getComputedStyle(el).display), 'flex');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
});

test('reduced motion and forced colors preserve usable keyboard focus', async (t) => {
  const page = await openStarter(t);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  assert.equal(await page.$eval('html', (el) => getComputedStyle(el).scrollBehavior), 'auto');
  const session = await page.createCDPSession();
  await session.send('Emulation.setEmulatedMedia', { features: [
    { name: 'forced-colors', value: 'active' }, { name: 'prefers-reduced-motion', value: 'reduce' },
  ] });
  await page.focus('#profile-name');
  await page.keyboard.press('Tab');
  const focus = await page.$eval(':focus', (el) => {
    const style = getComputedStyle(el);
    return { id: el.id, visible: el.matches(':focus-visible'), outline: style.outlineStyle, width: parseFloat(style.outlineWidth) };
  });
  assert.equal(focus.id, 'profile-email');
  assert.ok(focus.visible && focus.outline !== 'none' && focus.width >= 2, 'forced-colors keyboard outline remains visible');
});
