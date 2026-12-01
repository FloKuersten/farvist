// Use Pa11y's supported API directly; no glob expansion or external web server.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pa11y from 'pa11y';
import puppeteer from 'puppeteer';
import packageMetadata from '../package.json' with { type: 'json' };
import { snapshotSite, startPreview } from './lib/site-preview.mjs';

const releaseAssets = [
  'dist/farvist.min.css', 'dist/farvist-ai.min.css', 'assets/farvist.js',
  'assets/favicon.svg', 'assets/favicon-32.png', 'assets/apple-touch-icon.png',
];
const adScript = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6218580857599399';
const fontStylesheets = new Set([
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@500;600;700;800&display=swap',
]);

export function releaseDependencies(files, version) {
  assert.match(version, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
  // Requests select from this fixed map; they can never become filesystem reads.
  return new Map(releaseAssets.map((path) => {
    const file = files.get('/' + path);
    assert.ok(file && Buffer.isBuffer(file.body), `Missing built release asset: ${path}`);
    return [`https://cdn.jsdelivr.net/npm/farvist@${version}/${path}`, {
      body: file.body, contentType: file.type,
    }];
  }));
}

async function prepareAuditPage(page, origin, dependencies) {
  const failures = [];
  const blockedAds = new WeakSet();
  let blockedAdRequested = false;
  const pending = new Set();
  await page.setCacheEnabled(false);
  await page.setBypassServiceWorker(true);
  await page.setRequestInterception(true);
  page.on('pageerror', (error) => failures.push(`Browser error: ${error.message}`));
  page.on('console', (message) => {
    // Chromium reports an SRI rejection as a console error even when the
    // response is 200 and requestfinished fires instead of requestfailed.
    if (message.type() === 'error' && !(blockedAdRequested && message.location().url === adScript)) {
      failures.push(`Browser console error: ${message.text()}`);
    }
  });
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  page.on('requestfailed', (request) => {
    if (!blockedAds.has(request)) failures.push(`Request failed: ${request.url()} (${request.failure()?.errorText})`);
  });
  page.on('request', (request) => {
    const handle = async () => {
      const address = request.url();
      const url = new URL(address);
      const type = request.resourceType();
      if (request.method() === 'GET' && address === adScript && type === 'script') {
        // Never initialize advertising or create impressions during local tests.
        // Only this known bootstrap request is exempt from failure reporting.
        blockedAds.add(request);
        blockedAdRequested = true;
        await request.abort('blockedbyclient');
        return;
      }
      if (request.method() === 'GET' && dependencies.has(address)) {
        // Preserve the actual CDN URL and browser-enforced integrity attributes.
        await request.respond({ status: 200, headers: { 'access-control-allow-origin': '*' }, ...dependencies.get(address) });
        return;
      }
      // axe also fetches the stylesheet while inspecting computed styles.
      const font = fontStylesheets.has(address)
        || (type === 'font' && url.origin === 'https://fonts.gstatic.com'
          && /^\/s\/(?:inter|jetbrainsmono|manrope)\/[a-zA-Z0-9_/-]+\.(?:woff2?|ttf)$/.test(url.pathname)
          && !url.search && !url.hash);
      const inlineImage = type === 'image' && address.startsWith('data:image/');
      if (request.method() === 'GET' && !url.username && !url.password
        && (url.origin === origin || font || inlineImage)) {
        await request.continue();
        return;
      }
      failures.push(`Unexpected resource: ${address}`);
      await request.abort('blockedbyclient');
    };
    const operation = handle().catch((error) => failures.push(`Request interception failed: ${error.message}`));
    pending.add(operation);
    void operation.finally(() => pending.delete(operation));
  });
  return {
    async verify(timeout) {
      // Pa11y's networkidle2 can finish with two resources still in flight.
      await page.waitForNetworkIdle({ idleTime: 100, timeout });
      await Promise.all(pending);
      assert.equal(failures.length, 0, `Resource validation failed:\n${failures.join('\n')}`);
    },
  };
}

export async function auditPages(config, origin, {
  audit = pa11y, launch = (options) => puppeteer.launch(options), log = console.log,
  files = snapshotSite(), version = packageMetadata.version,
} = {}) {
  assert.ok(Array.isArray(config.urls) && config.urls.length, 'Accessibility URL list must not be empty');
  const urls = config.urls.map((entry) => {
    assert.equal(typeof entry, 'string', 'Accessibility URLs must be explicit strings');
    const url = new URL(entry);
    assert.equal(url.origin, 'http://localhost:4000', 'Accessibility checks must target the local preview');
    assert.ok(!url.username && !url.password && !url.hash, 'Invalid accessibility URL');
    const target = new URL(url.pathname + url.search, origin);
    assert.equal(target.origin, new URL(origin).origin, 'Accessibility URL cannot escape the local preview');
    return target.href;
  });
  assert.equal(new Set(urls).size, urls.length, 'Accessibility URLs must not be duplicated');
  const { chromeLaunchConfig, ...defaults } = config.defaults || {};
  // Pa11y installs another interceptor for these options; this static-site audit
  // owns routing and must always navigate using an ordinary GET.
  assert.ok(!defaults.headers || !Object.keys(defaults.headers).length, 'Accessibility headers are not supported');
  assert.ok(!defaults.method || defaults.method.toUpperCase() === 'GET', 'Accessibility checks require GET');
  assert.ok(!defaults.postData && !defaults.ignoreUrl, 'Accessibility checks must navigate to each page');
  const dependencies = releaseDependencies(files, version);
  const browser = await launch(chromeLaunchConfig);
  const report = { total: urls.length, passes: 0, issues: 0, errors: 0, results: [] };
  try {
    for (const url of urls) {
      let page;
      try {
        const response = await fetch(url, { method: 'HEAD', redirect: 'error', signal: AbortSignal.timeout(defaults.timeout || 40000) });
        assert.equal(response.status, 200, `Page returned HTTP ${response.status}`);
        // Pa11y supports a supplied page, but listeners forbid reusing it for
        // another audit and its caller is responsible for closing the page.
        page = await browser.newPage();
        const resources = await prepareAuditPage(page, origin, dependencies);
        const result = await audit(url, { ...defaults, browser, page });
        await resources.verify(defaults.timeout || 40000);
        assert.ok(Array.isArray(result.issues), 'Pa11y did not return an issue list');
        report.issues += result.issues.length;
        if (!result.issues.length) report.passes++;
        report.results.push({ url, issues: result.issues });
        log(`${result.issues.length ? 'FAIL' : 'PASS'} ${new URL(url).pathname}: ${result.issues.length} accessibility issues`);
        for (const issue of result.issues) log(`  ${issue.code}: ${issue.message} (${issue.selector})`);
      } catch (error) {
        report.errors++;
        report.results.push({ url, error: error.message });
        log(`ERROR ${new URL(url).pathname}: ${error.message}`);
      } finally { if (page) await page.close(); }
    }
  } finally { await browser.close(); }
  log(`Accessibility: ${report.passes}/${report.total} pages passed, ${report.issues} issues, ${report.errors} execution errors`);
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const config = JSON.parse(readFileSync(new URL('../.pa11yci.json', import.meta.url), 'utf8'));
  const files = snapshotSite();
  const site = await startPreview({ files });
  try {
    const report = await auditPages(config, site.origin, { files });
    process.exitCode = report.errors ? 1 : report.issues ? 2 : 0;
  } finally { await site.close(); }
}
