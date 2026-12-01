// Keep the shipped free blocks, their copyable notices and current product
// documentation consistent. Historical changelog entries and generic pricing
// demos are not product offers. This is a focused regression gate, not a general
// natural-language or legal-policy classifier.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const requiredDocuments = new Set([
  'README.md', 'pro/README.md',
  'index.html', 'marketing.html', 'pro/index.html', 'templates/index.html',
  'terms/index.html', 'about/index.html',
]);
// Old launch drafts are currently ignored local files. Check them if they ever
// become tracked, but do not require or publish a maintainer's private drafts.
const productDocuments = new Set([...requiredDocuments, 'LAUNCH-KIT.md', 'LAUNCH-POSTS.md']);
const publicHtml = /^(?:(?:examples|docs|pro|privacy|blog|themer|templates|about|contact|terms|ai)\/.*|index|marketing|404)\.html$/;
const blockPath = /^pro\/blocks\/[^/]+\.html$/;
const lines = (text) => text.replace(/\r\n?/g, '\n');

// Flatten markup for prose checks, including common encoded spaces/dollar signs.
// Keep the original text for exact license and COPY-marker checks below.
function prose(text) {
  return text.replace(/<[^>]*>/g, ' ')
    .replace(/&(?:nbsp|#160|#xA0);/gi, ' ')
    .replace(/&(?:dollar|#36|#x24);/gi, '$')
    .replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
}

const retiredOffers = [
  /\bfarvist(?:rap)?\s+pro\b/i,
  /\bpro\s+(?:pack|assets)\b/i,
  /\bearly[\s-]+access\b/i,
  /\bcommercial(?:ly)?[\s-]+licen[cs]ed\b/i,
  /\b(?:requires?|under|covered by)\s+(?:a\s+)?commercial\s+licen[cs]e\b/i,
  /\$(?:39|149)(?![\d.])/,
];
const falseNoticeClaims = [
  /\bno\s+attribution\b/i,
  /\bwithout\s+attribution\b/i,
  /\battribution[\s-]+free\b/i,
  /\b(?:may|can)\s+(?:omit|remove|discard)\s+(?:the\s+)?(?:copyright|licen[cs]e|permission)\s+notices?\b/i,
  /\b(?:no|without)\s+(?:copyright|licen[cs]e|permission)\s+notices?\b/i,
];
const visibleCreditWaiver = /\b(?:no\s+(?:visible|on[\s-]page)\s+(?:credit|attribution)|(?:visible|on[\s-]page)\s+(?:credit|attribution)(?:\s+(?:in|on)\s+(?:your|the)\s+(?:interface|website|site|page))?\s+(?:is\s+)?(?:not\s+required|optional))\b/i;

function preservesNotices(text) {
  return /\b(?:keep|preserve|retain|includ(?:e[sd]?|ing)|must\s+(?:accompany|remain))\b/i.test(text)
    && /\bcopyright\b/i.test(text)
    && /\b(?:permission|licen[cs]e)\s+notices?\b/i.test(text);
}

/** Pure validator: fixtures can prove regressions without editing repository files. */
export function validateProductClaims({ license, legacyLicense, blocks, documents }) {
  const failures = [];
  const fail = (file, code, message) => failures.push({ file, code, message });
  if (!license || !license.startsWith('MIT License')) {
    fail('LICENSE', 'root-license', 'Expected the established root MIT license.');
  }
  if (legacyLicense !== license) {
    fail('pro/LICENSE-PRO.txt', 'legacy-license', 'Legacy license must match the root LICENSE byte for byte.');
  }

  const blockNames = Object.keys(blocks).sort();
  if (blockNames.length !== 10 || blockNames.some((file) => !blockPath.test(file))) {
    fail('pro/blocks', 'block-count', 'The maintained inventory must contain exactly ten HTML blocks.');
  }
  const licenseText = lines(license ?? '').trim();
  for (const [file, source] of Object.entries(blocks)) {
    const from = [...source.matchAll(/<!--[^<>]*\bCOPY FROM HERE\b[^<>]*-->/g)];
    const to = [...source.matchAll(/<!--[^<>]*\bTO HERE\b[^<>]*-->/g)];
    if (from.length !== 1 || to.length !== 1 || from[0].index >= to[0].index) {
      fail(file, 'copy-markers', 'Expected one ordered pair of COPY FROM HERE / TO HERE comment markers.');
      continue;
    }
    const copy = source.slice(from[0].index + from[0][0].length, to[0].index);
    const comments = [...copy.matchAll(/<!--([\s\S]*?)-->/g)].map((match) => match[1]);
    if (!licenseText || !comments.some((comment) => lines(comment).includes(licenseText))) {
      fail(file, 'copy-license', 'The copyable region must include the complete root MIT notice in an HTML comment.');
    }
    // The sample UI may describe fictitious commercial plans. Only its comment
    // headers describe the Farvist block itself and must not promise a paid pack.
    const header = prose([...source.matchAll(/<!--([\s\S]*?)-->/g)].map((match) => match[1]).join('\n'));
    if ([...retiredOffers, /\bsample\b/i, /\bfull\s+pack\b/i, /\b100\s*\+/].some((pattern) => pattern.test(header))) {
      fail(file, 'retired-block-offer', 'Block comments must describe the shipped free block, not a sample or paid pack.');
    }
    const wrapper = prose(source.slice(0, from[0].index) + source.slice(to[0].index + to[0][0].length));
    if (retiredOffers.some((pattern) => pattern.test(wrapper))) {
      fail(file, 'retired-block-offer', 'The block title and copying instructions must not advertise a retired paid pack.');
    }
  }

  for (const file of requiredDocuments) {
    if (typeof documents[file] !== 'string') {
      fail(file, 'missing-document', 'Missing maintained product document.');
    }
  }
  const inventory = [...(documents['pro/README.md'] ?? '').matchAll(/\]\(\s*(?:\.\/)?(blocks\/[^\s)#]+\.html)(?:\s+"[^"]*")?\s*\)/g)]
    .map((match) => `pro/${match[1]}`);
  if (new Set(inventory).size !== inventory.length
    || inventory.length !== blockNames.length
    || inventory.some((file) => !Object.hasOwn(blocks, file))) {
    fail('pro/README.md', 'block-inventory', 'README links must list every block exactly once, with no nonexistent blocks.');
  }

  for (const [file, source] of Object.entries(documents)) {
    const text = prose(source);
    if (productDocuments.has(file) && retiredOffers.some((pattern) => pattern.test(text))) {
      fail(file, 'retired-product-offer', 'Current product documentation must not advertise retired Pro or early-access offers.');
    }
    if (falseNoticeClaims.some((pattern) => pattern.test(text))) {
      fail(file, 'notice-waiver', 'MIT permits use without visible credit but still requires copyright and permission notices.');
    }
    if (visibleCreditWaiver.test(text) && !preservesNotices(text)) {
      fail(file, 'missing-notice-condition', 'A visible-credit waiver must also explain preserving copyright and permission/license notices.');
    }
  }
  return failures;
}

export function readProductSources(repository = root) {
  // Only tracked content can enter the release; leave unrelated local files alone.
  const paths = execFileSync('git', ['ls-files', '-z'], { cwd: repository, encoding: 'utf8' }).split('\0').filter(Boolean);
  const read = (file) => readFileSync(join(repository, file), 'utf8');
  const blocks = Object.fromEntries(paths.filter((file) => blockPath.test(file)).map((file) => [file, read(file)]));
  const documents = Object.fromEntries(paths.filter((file) => productDocuments.has(file) || publicHtml.test(file)).map((file) => [file, read(file)]));
  return { license: read('LICENSE'), legacyLicense: read('pro/LICENSE-PRO.txt'), blocks, documents };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sources = readProductSources();
  const failures = validateProductClaims(sources);
  if (failures.length) {
    console.error(`check-product-claims: ${failures.length} problem(s)`);
    for (const { file, message } of failures) console.error(`  ${file}: ${message}`);
    process.exitCode = 1;
  } else {
    console.log(`check-product-claims: ten blocks inventoried, copyable MIT notices intact, ${Object.keys(sources.documents).length} documents checked`);
  }
}
