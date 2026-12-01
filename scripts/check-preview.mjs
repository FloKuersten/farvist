import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, symlinkSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import pa11y from 'pa11y';
import { auditPages, releaseDependencies } from './check-accessibility.mjs';
import { snapshotSite, startPreview } from './lib/site-preview.mjs';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'farvist-preview-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  execFileSync('git', ['init', '--quiet', root]);
  const files = {
    'index.html': '<h1>Public home</h1>', 'docs/index.html': '<h1>Documentation</h1>',
    'assets/home.css': 'body { color: black; }', '.well-known/skills/farvist/SKILL.md': 'Public skill',
    'package.json': '{"private":true}', '.env': 'LOCAL_SECRET', 'assets/private.php.txt': 'PRIVATE_SCRIPT',
    'assets/private.pem': 'PRIVATE_KEY', 'assets/.hidden.txt': 'HIDDEN', 'assets/home.css.map': 'SOURCE_MAP',
  };
  for (const [name, contents] of Object.entries(files)) {
    const path = join(root, name);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  execFileSync('git', ['-C', root, 'add', '--', ...Object.keys(files)]);
  writeFileSync(join(root, 'assets/untracked.html'), 'UNTRACKED_LOCAL_DATA');
  return root;
}

test('preview snapshots only tracked public files and serves no private paths', async (t) => {
  const root = fixture(t);
  const files = snapshotSite(root);
  assert.deepEqual([...files.keys()].sort(), [
    '/.well-known/skills/farvist/SKILL.md', '/assets/home.css', '/docs/index.html', '/index.html',
  ]);
  const site = await startPreview({ files });
  try {
    writeFileSync(join(root, 'index.html'), 'CHANGED_AFTER_START');
    assert.equal(await (await fetch(site.origin + '/?v=1.9.0')).text(), '<h1>Public home</h1>');
    const head = await fetch(site.origin + '/assets/home.css', { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
    assert.equal(head.headers.get('x-content-type-options'), 'nosniff');
    const redirect = await fetch(site.origin + '/docs', { redirect: 'manual' });
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get('location'), '/docs/');
    assert.equal(await (await fetch(site.origin + '/docs/')).text(), '<h1>Documentation</h1>');
    for (const path of ['/.env', '/package.json', '/.git/config', '/assets/untracked.html',
      '/assets/private.php.txt', '/assets/private.pem', '/assets/.hidden.txt', '/assets/home.css.map',
      '/assets/%2e%2e/.env', '/assets/%2e%2e%2f.env']) {
      assert.equal((await fetch(site.origin + path)).status, 404, path);
    }
    assert.equal((await fetch(site.origin + '/', { method: 'POST' })).status, 405);
    const foreignHost = await new Promise((resolve, reject) => {
      const req = request(site.origin, { headers: { Host: 'untrusted.example' } }, (res) => { res.resume(); resolve(res.statusCode); });
      req.on('error', reject);
      req.end();
    });
    assert.equal(foreignHost, 400);
  } finally { await site.close(); }
});

test('a public file replaced by an external symlink is rejected', { skip: process.platform === 'win32' }, (t) => {
  const root = fixture(t);
  const outside = mkdtempSync(join(tmpdir(), 'farvist-private-'));
  t.after(() => rmSync(outside, { recursive: true, force: true }));
  writeFileSync(join(outside, 'secret'), 'PRIVATE');
  rmSync(join(root, 'assets/home.css'));
  symlinkSync(join(outside, 'secret'), join(root, 'assets/home.css'));
  assert.throws(() => snapshotSite(root), /escapes repository/);
});

test('a public file cannot alias a private file inside the repository', { skip: process.platform === 'win32' }, (t) => {
  const root = fixture(t);
  rmSync(join(root, 'assets/home.css'));
  symlinkSync(join(root, '.env'), join(root, 'assets/home.css'));
  assert.throws(() => snapshotSite(root), /symlink alias/);
});

test('accessibility runner preserves settings, checks every URL, and reports all failure types', async () => {
  const files = new Map(['/', '/issues/', '/throws/'].map((path) => [path + 'index.html', {
    type: 'text/html', body: Buffer.from('<h1>Test</h1>'),
  }]));
  const site = await startPreview({ files });
  const config = { defaults: { runners: ['axe'], ignore: ['color-contrast'], standard: 'WCAG2AA', wait: 600,
    chromeLaunchConfig: { headless: true } },
  urls: ['/', '/issues/', '/throws/', '/missing/'].map((path) => 'http://localhost:4000' + path) };
  const checked = [];
  const allowedFonts = [];
  let closed = 0;
  let pagesClosed = 0;
  const pages = [];
  const browser = {
    close: async () => { closed++; },
    newPage: async () => {
      const page = Object.assign(new EventEmitter(), {
        setCacheEnabled: async () => {}, setBypassServiceWorker: async () => {},
        setRequestInterception: async () => {}, waitForNetworkIdle: async () => {},
        close: async () => { pagesClosed++; },
      });
      pages.push(page);
      return page;
    },
  };
  try {
    const report = await auditPages(config, site.origin, {
      launch: async (options) => { assert.deepEqual(options, config.defaults.chromeLaunchConfig); return browser; },
      audit: async (url, options) => {
        assert.equal(options.browser, browser);
        assert.equal(options.page, pages.at(-1));
        assert.deepEqual(options.runners, ['axe']);
        assert.deepEqual(options.ignore, ['color-contrast']);
        assert.equal(options.standard, 'WCAG2AA');
        assert.equal(options.wait, 600);
        // axe fetches CSS separately, and Google can negotiate TTF rather than
        // WOFF2. Both must remain allowed without opening unrelated origins.
        for (const [address, type] of [
          ['https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap', 'fetch'],
          ['https://fonts.gstatic.com/s/inter/v20/font-file.ttf', 'font'],
        ]) options.page.emit('request', {
          url: () => address, method: () => 'GET', resourceType: () => type,
          continue: async () => { allowedFonts.push(address); },
          abort: async () => { throw new Error('Valid font was blocked'); },
        });
        const path = new URL(url).pathname;
        checked.push(path);
        if (path === '/throws/') throw new Error('Audit crashed');
        return { issues: path === '/issues/' ? [{ code: 'fixture', message: 'Missing label', selector: 'input' }] : [] };
      }, log: () => {},
    });
    assert.deepEqual(checked, ['/', '/issues/', '/throws/']);
    assert.equal(report.total, 4);
    assert.equal(report.passes, 1);
    assert.equal(report.issues, 1);
    assert.equal(report.errors, 2);
    assert.equal(report.results.length, 4);
    assert.equal(closed, 1);
    assert.equal(pagesClosed, 3);
    assert.equal(new Set(pages).size, 3, 'every Pa11y audit gets a fresh page');
    assert.equal(allowedFonts.length, 6);
  } finally { await site.close(); }
});

function releaseFixture() {
  return new Map([
    ['/dist/farvist.min.css', { type: 'text/css', body: Buffer.from('body { color: black; background: white; }') }],
    ['/dist/farvist-ai.min.css', { type: 'text/css', body: Buffer.from('body { color: black; }') }],
    ['/assets/farvist.js', { type: 'text/javascript', body: Buffer.from('window.releaseScriptLoaded = true;') }],
    ['/assets/favicon.svg', { type: 'image/svg+xml', body: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>') }],
    ['/assets/favicon-32.png', { type: 'image/png', body: Buffer.from('unused fixture') }],
    ['/assets/apple-touch-icon.png', { type: 'image/png', body: Buffer.from('unused fixture') }],
  ]);
}

test('release dependency map requires all built assets and only maps exact versioned URLs', () => {
  const files = releaseFixture();
  const dependencies = releaseDependencies(files, '1.2.3');
  assert.equal(dependencies.size, 6);
  assert.equal(dependencies.get('https://cdn.jsdelivr.net/npm/farvist@1.2.3/assets/farvist.js').body,
    files.get('/assets/farvist.js').body);
  for (const url of ['https://cdn.jsdelivr.net/npm/farvist@1/assets/farvist.js',
    'https://cdn.jsdelivr.net/npm/farvist@1.2.3/assets/farvist.js?modified=1',
    'https://cdn.jsdelivr.net/npm/farvist@1.2.3/private.txt']) assert.ok(!dependencies.has(url));
  files.delete('/assets/farvist.js');
  assert.throws(() => releaseDependencies(files, '1.2.3'), /Missing built release asset: assets\/farvist.js/);
  assert.throws(() => releaseDependencies(releaseFixture(), '../private'), /ERR_ASSERTION|must match/);
});

test('real browser audit preserves SRI, blocks ads, and rejects broken or unexpected resources', { timeout: 120000 }, async () => {
  const files = releaseFixture();
  const cdn = 'https://cdn.jsdelivr.net/npm/farvist@1.2.3/';
  const ad = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6218580857599399';
  const hash = (path) => createHash('sha384').update(files.get('/' + path).body).digest('base64');
  const script = `<script src="${cdn}assets/farvist.js" integrity="sha384-${hash('assets/farvist.js')}" crossorigin="anonymous"></script>`;
  const style = `<link rel="stylesheet" href="${cdn}dist/farvist.min.css" integrity="sha384-${hash('dist/farvist.min.css')}" crossorigin="anonymous">`;
  const cases = {
    valid: `${style}${script}<script async src="${ad}" crossorigin="anonymous"></script>`,
    missing: '<script src="/assets/missing.js"></script>',
    stale: `<script src="${cdn.replace('@1.2.3/', '@1.2.2/')}assets/farvist.js"></script>`,
    unexpected: `<script src="${cdn}assets/unexpected.js"></script>`,
    integrity: script.replace(hash('assets/farvist.js'), createHash('sha384').update('different bytes').digest('base64')),
    thirdparty: '<script src="https://untrusted.invalid/unexpected.js"></script>',
    violation: `${script}<button></button>`,
  };
  for (const [name, content] of Object.entries(cases)) {
    files.set(`/${name}/index.html`, { type: 'text/html', body: Buffer.from(`<!doctype html><html lang="en"><head><title>Audit fixture</title><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E">${content}</head><body><main><h1>Audit fixture</h1></main></body></html>`) });
  }
  const site = await startPreview({ files });
  const responses = [];
  const failures = [];
  try {
    const report = await auditPages({ defaults: { runners: ['axe'], standard: 'WCAG2AA', wait: 0, timeout: 15000 },
      urls: Object.keys(cases).map((name) => `http://localhost:4000/${name}/`) }, site.origin, {
      files, version: '1.2.3', log: () => {},
      audit: async (url, options) => {
        options.page.on('response', (response) => responses.push(response.url()));
        options.page.on('requestfailed', (request) => failures.push(request.url()));
        const result = await pa11y(url, options);
        if (new URL(url).pathname === '/valid/') {
          assert.equal(await options.page.evaluate(() => window.releaseScriptLoaded), true, 'actual SRI-pinned script executes');
          assert.equal(await options.page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(255, 255, 255)', 'actual SRI-pinned CSS applies');
        }
        return result;
      },
    });
    assert.equal(report.passes, 1, JSON.stringify(report));
    assert.equal(report.errors, 5, JSON.stringify(report));
    assert.ok(report.issues > 0, 'a real accessibility violation must still be reported');
    const resultFor = (name) => report.results.find((result) => new URL(result.url).pathname === `/${name}/`);
    assert.match(resultFor('missing').error, /HTTP 404|Request failed/);
    for (const name of ['stale', 'unexpected', 'thirdparty']) assert.match(resultFor(name).error, /Unexpected resource/);
    assert.match(resultFor('integrity').error, /Request failed|integrity/i);
    assert.ok(resultFor('violation').issues.some((issue) => /button-name/.test(issue.code)));
    assert.ok(failures.includes(ad), 'the known ad bootstrap is aborted');
    assert.ok(!responses.includes(ad), 'advertising never receives a response or initializes');
    assert.ok(responses.includes(cdn + 'assets/farvist.js'), 'CDN URLs stay unchanged');
  } finally { await site.close(); }
});

test('empty, duplicate or external accessibility targets cannot silently pass', async () => {
  const deps = { launch: async () => { throw new Error('Browser must not launch for invalid configuration'); }, log: () => {} };
  for (const urls of [[], ['https://example.com/'], ['http://localhost:4000//example.com/path'],
    ['http://localhost:4000/', 'http://localhost:4000/']]) {
    await assert.rejects(auditPages({ urls }, 'http://127.0.0.1:12345', deps), (error) => error.code === 'ERR_ASSERTION');
  }
});
