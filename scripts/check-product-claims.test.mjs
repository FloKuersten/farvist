import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { validateProductClaims } from './check-product-claims.mjs';

const license = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8');
const notice = 'No visible credit is required. Keep the copyright and permission notices in copies or substantial portions.';

function fixture() {
  const blocks = Object.fromEntries(Array.from({ length: 10 }, (_, index) => [
    `pro/blocks/block-${index}.html`,
    `<!doctype html>\n<!-- COPY FROM HERE -->\n<!-- Free Farvist block -->\n<!--\n${license.trim()}\n-->\n<section>Example UI</section>\n<!-- TO HERE -->`,
  ]));
  const documents = Object.fromEntries([
    'README.md', 'LAUNCH-KIT.md', 'LAUNCH-POSTS.md', 'pro/README.md',
    'index.html', 'marketing.html', 'pro/index.html', 'templates/index.html',
    'terms/index.html', 'about/index.html',
  ].map((file) => [file, `Free Farvist framework, templates and blocks. MIT licensed. ${notice}`]));
  documents['pro/README.md'] += '\n' + Object.keys(blocks).map((file) => `[Block](${file.slice(4)})`).join('\n');
  return { license, legacyLicense: license, blocks, documents };
}

function rejected(change, code) {
  const sources = fixture();
  change(sources);
  assert.ok(validateProductClaims(sources).some((failure) => failure.code === code), `Expected ${code}`);
}

test('accepts ten fully licensed free blocks and an exact README inventory', () => {
  assert.deepEqual(validateProductClaims(fixture()), []);
});

test('accepts equivalent line endings in HTML but preserves legacy license bytes', () => {
  const sources = fixture();
  for (const file of Object.keys(sources.blocks)) sources.blocks[file] = sources.blocks[file].replace(/\r?\n/g, '\r\n');
  assert.deepEqual(validateProductClaims(sources), []);
  sources.legacyLicense += '\n';
  assert.ok(validateProductClaims(sources).some((failure) => failure.code === 'legacy-license'));
});

test('rejects a commercial license at the legacy path', () => {
  rejected((sources) => { sources.legacyLicense = 'Commercial use requires purchase.'; }, 'legacy-license');
});

for (const [name, change] of [
  ['notice outside the copy markers', (source) => source.replace(`<!--\n${license.trim()}\n-->`, '') + `\n<!--\n${license.trim()}\n-->`],
  ['short license reference', (source) => source.replace(license.trim(), 'MIT licensed; see LICENSE')],
  ['missing copyright', (source) => source.replace(/Copyright[^\r\n]+/, '')],
  ['visible license text instead of a source comment', (source) => source.replace(`<!--\n${license.trim()}\n-->`, `<pre>${license.trim()}</pre>`)],
]) {
  test(`rejects ${name}`, () => {
    rejected((sources) => { sources.blocks['pro/blocks/block-0.html'] = change(sources.blocks['pro/blocks/block-0.html']); }, 'copy-license');
  });
}

for (const [name, change] of [
  ['missing markers', (source) => source.replace('COPY FROM HERE', 'START')],
  ['reversed markers', (source) => source.replace('COPY FROM HERE', 'TEMP').replace('TO HERE', 'COPY FROM HERE').replace('TEMP', 'TO HERE')],
  ['duplicate markers', (source) => source + '\n<!-- TO HERE -->'],
]) {
  test(`rejects ${name}`, () => {
    rejected((sources) => { sources.blocks['pro/blocks/block-0.html'] = change(sources.blocks['pro/blocks/block-0.html']); }, 'copy-markers');
  });
}

for (const [name, change] of [
  ['missing block', (sources) => { delete sources.blocks['pro/blocks/block-0.html']; }],
  ['unlisted block', (sources) => { sources.blocks['pro/blocks/extra.html'] = sources.blocks['pro/blocks/block-0.html']; }],
  ['duplicate link', (sources) => { sources.documents['pro/README.md'] += '\n[Duplicate](blocks/block-0.html)'; }],
  ['missing inventory entry', (sources) => { sources.documents['pro/README.md'] = sources.documents['pro/README.md'].replace('[Block](blocks/block-0.html)', ''); }],
  ['nonexistent inventory entry', (sources) => { sources.documents['pro/README.md'] = sources.documents['pro/README.md'].replace('blocks/block-0.html', 'blocks/nonexistent.html'); }],
]) {
  test(`rejects ${name}`, () => rejected(change, 'block-inventory'));
}

for (const offer of ['Farvist Pro', 'Pro pack', 'early-access buyers', 'commercially-licensed blocks', '$39 one-time', '$149 team license']) {
  test(`rejects the retired product offer: ${offer}`, () => {
    rejected((sources) => { sources.documents['pro/README.md'] += `\n${offer}`; }, 'retired-product-offer');
  });
}

for (const header of ['Farvist Pro - Block', 'SAMPLE', 'full pack has 100+']) {
  test(`rejects a stale block header: ${header}`, () => {
    rejected((sources) => {
      sources.blocks['pro/blocks/block-0.html'] = sources.blocks['pro/blocks/block-0.html'].replace('Free Farvist block', header);
    }, 'retired-block-offer');
  });
}

test('rejects retired block claims outside the copy region too', () => {
  rejected((sources) => {
    sources.blocks['pro/blocks/block-0.html'] = '<title>Farvist Pro sample</title>\n' + sources.blocks['pro/blocks/block-0.html'];
  }, 'retired-block-offer');
  rejected((sources) => {
    sources.blocks['pro/blocks/block-0.html'] += '\n<!-- SAMPLE -->';
  }, 'retired-block-offer');
});

test('allows generic pricing demo content inside the copy region', () => {
  const sources = fixture();
  sources.blocks['pro/blocks/block-0.html'] = sources.blocks['pro/blocks/block-0.html'].replace('Example UI',
    '<h2>Pro</h2><p>$39 one-time or $149 team plan. $19/month. Figma kit. Upgrade to Pro.</p>');
  // Public HTML gets the attribution checks; the example plans are not Farvist offers.
  sources.documents['pro/blocks/block-0.html'] = sources.blocks['pro/blocks/block-0.html'];
  assert.deepEqual(validateProductClaims(sources), []);
});

for (const claim of ['no attribution required', 'without attribution', 'attribution-free', 'You may remove the copyright notice', 'No license notice required']) {
  test(`rejects a misleading notice waiver: ${claim}`, () => {
    rejected((sources) => { sources.documents['docs/guide.html'] = `<p>${claim}</p>`; }, 'notice-waiver');
  });
}

test('detects false claims across markup and encoded spacing', () => {
  rejected((sources) => { sources.documents['about/index.html'] = '<p>no <strong>attribution</strong>&nbsp;required</p>'; }, 'notice-waiver');
  rejected((sources) => { sources.documents['pro/README.md'] += 'Buy for &#36;39'; }, 'retired-product-offer');
});

test('requires notice preservation alongside a visible-credit waiver', () => {
  rejected((sources) => { sources.documents['terms/index.html'] = 'No visible credit is required.'; }, 'missing-notice-condition');
});

test('requires notice preservation with the README interface-credit wording', () => {
  const sources = fixture();
  const condition = 'Include the copyright and permission notices in all copies or substantial portions of the software; ';
  sources.documents['README.md'] = `MIT — use it in personal or commercial projects. ${condition}visible credit in your interface is not required. See [LICENSE](LICENSE).`;
  assert.deepEqual(validateProductClaims(sources), []);
  sources.documents['README.md'] = sources.documents['README.md'].replace(condition, '');
  assert.ok(validateProductClaims(sources).some((failure) => failure.file === 'README.md' && failure.code === 'missing-notice-condition'));
});

test('accepts alternative accurate credit and notice wording', () => {
  const sources = fixture();
  sources.documents['about/index.html'] = 'On-page attribution is optional. Retain the copyright and license notices when distributing copies.';
  assert.deepEqual(validateProductClaims(sources), []);
});

test('allows an explicit statement that no separate commercial license applies', () => {
  const sources = fixture();
  sources.documents['README.md'] += ' There is no separate commercial license or paid tier.';
  assert.deepEqual(validateProductClaims(sources), []);
});

test('does not require ignored local launch drafts in a checkout', () => {
  const sources = fixture();
  delete sources.documents['LAUNCH-KIT.md'];
  delete sources.documents['LAUNCH-POSTS.md'];
  assert.deepEqual(validateProductClaims(sources), []);
});

test('fails closed if a maintained product document disappears', () => {
  rejected((sources) => { delete sources.documents['terms/index.html']; }, 'missing-document');
});
