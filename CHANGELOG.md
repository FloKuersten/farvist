# Changelog

All notable changes to Farvist are documented here. Versions follow [SemVer](https://semver.org).

## [1.10.0] — 2027-01-01

### App starters and builder patterns
- Restore visible keyboard outlines in forced colors, including switch and segmented-control proxies. Keep the AI add-on scoped to its own controls.
- Upgrade the dashboard with responsive navigation, real local project search/filtering and a validated create-project flow. Demo data remains in the page; no backend is connected.
- Add a portable workspace-settings starter with labeled inputs, native validation, safe text previews and reset behavior. The template gallery now offers ten MIT-licensed HTML downloads.
- Add accessible navigation, form, card and theme recipes to the machine-readable catalog, with shared quickstart examples in human and agent documentation.
- Separate consumer installation from repository development instructions. Keep existing framework APIs and all ten free MIT blocks compatible.
- Add browser regressions for app interactions, mobile layouts, keyboard focus, motion preferences and forced colors; audit the two new settings routes for accessibility.

### Maintenance
- Test and update Stylelint 18, its SCSS standard configuration and Puppeteer 26 together on Node 24. Remove an obsolete, already-disabled Stylelint rule; retain active lint/security checks.
- Refresh locked development dependencies and pinned GitHub Actions, resolving the development-only audit findings.

## [1.9.1] — 2026-12-01

### Documentation and licensing clarity
- Reconcile the free block catalog with Farvist's existing MIT offering: document all ten blocks and remove obsolete paid-tier prices, early-access promises and premium-pack claims.
- Preserve the legacy block-license URL with the complete MIT license, and include the license inside every block's copyable region.
- Clarify that visible interface credit is optional while copyright and permission notices must accompany copies or substantial portions of the software. Label the pricing block's content as an example.
- Add a product-claims gate covering inventory, license notices and contradictory sales or attribution claims.

### Maintenance
- Update locked development tooling and pinned GitHub Actions from reviewed Dependabot PRs #26 and #27.
- Include the template stylesheet in the npm publishing workflow's generated-artifact freshness check.
- Audit all ten block pages for accessibility, and make prepublication starter audits use the exact built CDN asset bytes. Keep third-party ad frames outside the local first-party audit and verify real CDN delivery after publication.
- Refresh package references, site assets and downloadable template starters for 1.9.1. Framework APIs remain compatible with 1.9.0.

## Website update — 2026-11-14

- Make all nine templates available as downloadable HTML starters with complete, copyable source and direct previews.
- Pin the exported CSS and JavaScript to Farvist 1.9.0 with integrity checks, embed the icon sprite, and resolve documentation links so starters work outside the repository.
- Add a mobile-friendly, keyboard-accessible source viewer with clear loading, retry and clipboard states. Preview and download links also work without JavaScript.
- Generate the starters from the maintained examples and verify them in clean consumer folders. Keep the npm package at 1.9.0; website delivery now has a separate verified path.

## [1.9.0] — 2026-11-04

### Website motion edition
- Refresh the homepage with a layered glass hero, pointer-responsive perspective, orbital details, scroll entrances and hover feedback.
- Add a motion lab with Drift, Orbit and Stack presets, keyboard-accessible duration/travel controls and matching, copyable CSS examples.
- Respect system reduced-motion preferences, provide a persistent pause control and suspend decorative motion while the page is hidden. Content remains available without JavaScript.
- Move site styles into `scss/site/home.scss`, compile and prefix them during the normal build, and version homepage CSS/JavaScript URLs with every release.
- Add browser regressions for motion preferences, controls, keyboard input, mobile layout, static fallback and existing theme/navigation behavior.

The motion lab and its styles are website examples. The framework's public API and CSS bundles remain compatible with 1.8.6.

### Development security
- Remove the legacy preview and accessibility wrappers that pulled in vulnerable minimatch, redirect and validation dependencies. Run Pa11y directly with the existing 27-page configuration and a local server limited to tracked public assets.
- Remove the now-unneeded brace-expansion compatibility patch and add regressions for preview file isolation and accessibility failure reporting.

## [1.8.6] — 2026-10-25

### Security
- Update vulnerable development dependencies, including follow-redirects, Pa11y CI, Puppeteer, Zod, Undici and fast-uri. Both the full dependency audit and production audit report zero vulnerabilities at release validation.
- Require CI to reject dependency advisories at every severity, including development dependencies.
- Harden website delivery with an explicit static-file allowlist and nginx guards that reject server scripts, private files, keys, databases, backups, source maps and disguised filenames while preserving ACME certificate renewal.

### Release maintenance
- Refresh package metadata, generated references, website asset versions and exact-version install examples for 1.8.6.

## [1.8.5] — 2026-10-16

### Security
- Replace backtracking CLI import/comment/tag matching with forward-only scans so malformed project files cannot stall validation below the existing 5 MB file limit. Preserve source positions, stylesheet discovery, and normal diagnostics; index repeated position/sample lookups instead of rescanning prefixes.
- Add bounded-process regressions for malformed imports, comments, links, styles and icons, plus import/tag recovery and diagnostic-position cases.
- Flush complete CLI reports before exiting so large JSON results are not truncated when piped on Linux.
- Update the command-palette article to show the current disabled-item and URL checks, and clarify that HTML insertion requires trusted or sanitized markup.

## [1.8.4] — 2026-10-15

### Release delivery
- Configure npm trusted publishing for the repository's `publish.yml` workflow with direct publishing permission. Version 1.8.3 was published using the local 2FA fallback and has no build provenance.
- Pin the release npm CLI, disable release dependency caching, and verify the public tarball integrity and provenance repository, workflow, tag and commit after publishing. Fresh-install signature verification is required before the workflow succeeds.
- Retried releases still verify published bytes and provenance; an existing version alone no longer counts as successful verification.

### Website and documentation
- Generate the homepage release badge and link from the package version, alongside its structured metadata.
- Version local CSS and JavaScript URLs on every site page so cached assets from an earlier release do not outlive a website update.
- Refresh the website with the released security fixes and security-reporting contact file.
- Correct the documented development Node version and JavaScript bundle size.

## [1.8.3] — 2026-10-14

### Security
- `Farvist.theme()` and the start-up restore from `localStorage` accept only identifier-like skin names (a letter, then letters, digits, `_` or `-`, at most 32 characters). Any other stored value is ignored instead of being written into `data-theme`; custom skins keep working.
- Command palette items whose `data-fv-command` starts with `//` or `/\` are no longer treated as same-origin paths. They dispatch `fv:command` like any other app command, so protocol-relative destinations cannot trigger navigation. `#fragment`, `/path` and `http(s)://` values remain supported.
- Command destinations also reject embedded control characters, which browsers can strip to turn a local-looking path into a protocol-relative URL. Local paths are parsed and checked against the current origin before navigation. Explicit HTTP(S) destinations remain supported.
- The toast close button's `×` is a text node. `assets/farvist.js` now contains no `innerHTML` or other HTML sink and runs under a strict Content Security Policy or Trusted Types.
- `SECURITY.md` ships in the npm package; `.well-known/security.txt` provides reporting contacts for website deployment.

### Repository
- Dependabot (npm and GitHub Actions), CodeQL and dependency review run on the repository; CI also audits development dependencies at the critical level.
- Add a GitHub Actions workflow for npm trusted publishing with provenance (`.github/workflows/publish.yml`). The workflow refuses to publish unless the release tag matches `package.json` and CI passed on the commit. npm rejected its first publish because no trusted publisher was configured; 1.8.3 used the local 2FA fallback and has no build provenance.
- Manual publish retries also require a matching version tag. Publishing requires a successful main-branch run of `ci.yml` on that exact commit and publishes the already-verified tarball without rebuilding it during publication.
- `docs/SECURITY-HEADERS.md` lists the response headers farvist.com should send, as nginx and Cloudflare configuration.

### Validation and fixes
- Five new browser regressions cover redirect normalization, allowed navigation, theme validation and restoration, and enforced Trusted Types.
- Theme inputs reject non-string values instead of coercing them, and saved `dark` or `default` selections restore the default theme consistently.
- See `docs/VALIDATION.md` for release checks and the remaining development-only `braces` advisory.

## [1.8.2] — 2026-10-12

### Safety fixes
- Command palettes skip disabled, hidden and inert commands, and recheck availability before activation.
- Clipboard helpers report success only when copying succeeds, return `Promise<boolean>`, and keep fallback copying within an active modal.
- The validator rejects missing option values, oversized files and non-regular files. Empty or incomplete scans exit with status 2 and report `complete: false`; automatic CSS discovery reads only relative paths.
- Updated development dependencies remove eight affected dependency entries. Runtime dependency audits are clean; ten development entries remain affected by the unpatched `braces` advisory GHSA-vfj7-8cjw-p6xm.

### Validation
- Added 19 safety regression tests covering command activation, clipboard failures, bounded reads and incomplete scans.
- CI uses Node.js 24, pinned actions, read-only permissions and a runtime dependency audit gate.
- See `docs/VALIDATION.md` for measured results, CI evidence and remaining limitations.

## [1.8.1] — 2026-09-17
**Quality patch.** An adversarial review of 1.8.0 confirmed 20 defects. Four were regressions that 1.8.0 introduced, several were 1.8.0 fixes that only held in the cases its gates happened to test, and some were claims in the 1.8.0 notes that were not true. Each was reproduced before fixing. Each fix below has a gate, and each gate was run against 1.8.0 and fails there.
### Fixed — regressions in 1.8.0
- **The navbar painted over what authors put on it.** 1.8.0 moved the navbar's frost to a `::before` layer so a dropdown below the bar could blur the page. That layer sat on top of the bar's own background and ignored its border-radius. `.navbar.bg-dark` painted rgb(34,39,57) instead of rgb(11,15,29), an inline green background was washed out, and the square corners of the layer showed outside a `.rounded-2xl` bar. The navbar is restored exactly to 1.7.7. The original problem is now solved on the menu: a `.dropdown-menu` inside `.navbar` uses the opaque `--fv-surface-solid`, because glass cannot frost through a glass ancestor (the bar is a Backdrop Root). Its luma spread over the stripe test is 3.2, against 114.3 in 1.7.7. **Visible change:** menus inside the navbar are opaque rather than translucent.
- **Light `.alert-primary` heading and link fell to 3.95:1** (9.29:1 in 1.7.7) once 1.8.0 removed the per-theme patch. They now use `--fv-primary-tint-text`: 5.86:1 on the page, 6.24:1 in a card, and 5.88:1 on `dawn`. That passes AA but is lower than 1.7.7's heavy-ink patch.
- **`.form-select` lost its arrow in forced-colors mode** (Windows High Contrast). 1.8.0 drew the chevron with `linear-gradient()` so it follows the `--fv-muted` token, and forced-colors mode strips every non-`url()` background image, so the select looked like a text input. Under `forced-colors: active` the native arrow now returns (`appearance: auto`).
- **Re-branding stopped recolouring `.text-primary` and alert headings.** 1.8.0 read `--fv-primary-text`, which on the dark theme compiled to a constant, so `:root { --fv-primary: … }` moved buttons and fills but left coloured text in the old violet. It is now a runtime mix, `color-mix(in srgb, var(--fv-primary) 72%, #fff)`, which gives exactly the old value for the default violet. The skins keep their hand-tuned text colours, so when you re-brand on top of a skin, set `--fv-primary-text` too.
### Fixed — 1.8.0 fixes that were incomplete
- **Coloured text that 1.8.0's gate never measured still failed AA: 62 cases.**
  - Callout titles (36 cases): light warning 1.58 → 6.30, light info 1.71 → 6.49, dark primary in a card 2.86 → 4.75.
  - Alert headings and links (18 cases): the light primary ones above, plus `.alert-secondary` in cards on every dark scheme, 3.96–4.31 → 5.33–5.80.
  - The "Copied" state of copy buttons (8 cases): light 1.82 → 6.75, dawn 1.86 → 6.11.

  All of these now read the `--fv-{color}-text` tokens. The dark themes gained `--fv-secondary-text` (the slate secondary is the palette's only mid-luminance hue). **Visible change:** because of that, soft secondary badges and chips on dark schemes go from 7.1–9.0:1 to 5.1–6.5:1, still AA.
- **The prompt composer's auto-grow fallback** (engines without `field-sizing: content`) only followed typing. It stayed tall after an app cleared it on submit (144px where native gives 44px) and after `form.reset()` (118px). A pre-filled composer in a closed dialog or tab was sized to 0px and opened showing 1 of 5 lines. It didn't re-wrap when its width changed. It overrode author-set heights (170px instead of 128px). In Chrome it wrote an inline height on fields that had opted out with `field-sizing: fixed`.

  The JS now:
  - runs only where `CSS.supports('field-sizing', 'content')` is false;
  - re-measures after submit and reset handlers, and when a field becomes visible or changes width;
  - leaves hidden fields and author-set heights alone.

  Setting `.value` from script outside a submit or reset still needs an `input` event or `Farvist.enhance()` in those engines.
- **`npx farvist check`:**
  - **On `farvist-ai` pages it reported the host's own classes as errors.** 1.8.0 skipped host classes by their first word, and Bootstrap shares first words with the kit, so `btn-group`, `btn-close`, `table-striped`, `is-invalid`, `toast-header`, `visually-hidden-focusable` and `prose-lg` were flagged. Now only the kit's own class families (those the slim build leaves out) are judged there, and `wrong-build` never applies on the AI build.
  - **Classes from the project's own stylesheets were flagged**, and the skill told agents to "fix every error". Stylesheets a file links (`<link href="../site.css">`) or imports (`import './styles.css'`) by relative path are now read automatically. `--css` covers CSS that arrives another way, and the skill, README, docs and `llms.txt` now document it.
  - **Framework bindings, comments and code samples were checked as class lists.** Vue `:class` / `v-bind:class`, Alpine `x-bind:class`, AngularJS `ng-class` and Angular `[class]` are now skipped, as are HTML comments, JSX comments and escaped samples (`&lt;div class="…"&gt;`). `--samples` checks the samples too.
  - **A broken symlink or a symlink loop crashed the run** with a stack trace and no JSON. Unreadable paths are now skipped and reported (`skipped` in `--json`), and each folder is walked once.
  - **`unpinned-cdn` missed `farvist@latest`, bare package URLs** (jsDelivr serves the stylesheet for the package name alone) **and unversioned `gh/` URLs.** It catches all three now, and so does `check:cdn-pins`.
- The generated Cursor, Copilot, AGENTS.md and Context7 rules told agents to look classes up in `references/`, a folder that only exists inside an installed skill. They now point to `https://farvist.com/llms-full.txt` or `node_modules/farvist/skills/farvist/references/`.
### Gates (all in CI)
- New **`check:prompt-grow`** simulates an engine without `field-sizing` and requires the JS fallback to match native heights in 7 scenarios: empty, typed, cleared on submit, reset, pre-filled while hidden, narrowed and widened. It also checks that author heights and opt-outs are respected. 1.8.0's JS fails 6 of these checks.
- New **`check:forced-colors`** emulates forced colours and requires every `.form-select` to keep an arrow. 1.8.0 fails all 3 cases; 1.7.7's SVG chevron passes.
- **`check:nested-glass`** also requires the navbar to paint its `.bg-*` utility, an inline background and a rounded corner correctly. 1.8.0 fails all three; 1.7.7 fails the nested-menu check.
- **`check:theming`** also requires the default themes' text companions to derive from their brand tokens. 1.8.0 fails.
- **`check:text-contrast`** covers alert headings and links, callout titles and the copied states: 910 gated measurements, up from 576. 1.8.0 fails 62. The lowest now passes at 4.54:1.
- **`check:validator`** now scans 8 fixture files, including a Bootstrap host, Vue bindings, CDN pins and a subfolder project with linked and imported CSS. It requires exactly 21 problems (14 errors, 7 warnings) at the expected `line:col` in both the JSON and the text output, and that every fixture file was actually scanned. It also requires a broken symlink and a symlink loop to be skipped. On the site, it requires 0 errors with code samples included, and a file count equal to an independent walk (39 files, now including `404.html` and `marketing.html`). 1.8.0's CLI fails it. The previous version passed even when the CLI stopped scanning `.html` files.
- `check:prompt-grow`, `check:nested-glass` and `check:forced-colors` have watchdogs, so a stuck browser fails the gate instead of hanging CI.
### Corrections to the 1.8.0 notes
- The contrast gate did not find "124 failures out of 616" on 1.7.7. It measures 576 and found **102**. The other 22 are `-dark` variants on dark schemes, which the gate exempts because they are dark-on-dark by design (`.btn-outline-dark` on the dark body is 1.04:1); they were not fixed and are still below 4.5:1. The 1.8.0 entry is corrected below.
- "Every defect below … now has a gate" was not true for the auto-grow fallback. Its "8 measured checkpoints" covered typing and deleting only.
- The claim that on the AI add-on "a Bootstrap host's `d-flex` and `card` are not flagged" held only for classes that share no first word with the kit.
- The navbar pixel diff ("the bar itself unchanged") held only for a plain `.navbar`.
- "Everything above is generated from the compiled CSS": `llms.txt` and `farvist.cursorrules` are written by hand. The README and docs now name the generated files.
### Notes
- Sizes (gzip) vs 1.8.0: `farvist.min.css` 21,783 → 21,804 B (+21), `farvist-slim` 19,657 → 19,684 B (+27), `farvist-ai` 6,804 → 6,788 B (−16), `farvist-ai-compat` unchanged at 1,192 B, `farvist.js` 8,944 → 9,546 B (+602, the auto-grow rework; still "~9 KB").
- No class names were added or removed.

## [1.8.0] — 2026-09-17
**Agent-ready.** An Agent Skill, a markup validator and current-format rule files, so coding agents write Farvist correctly and can check their own work. Plus fixes for a defect sweep: research across the repo, GitHub (the most-requested features in competing kits) and the web turned up problems the existing gates could not see. Every defect below was reproduced before fixing and now has a gate.
### Added — for AI coding agents
- **Agent Skill** (`skills/farvist/`, [agentskills.io](https://agentskills.io) spec) — install with `npx skills add FloKuersten/farvist`, or `npx skills add https://farvist.com` via `/.well-known/skills/`. A ~1,500-token `SKILL.md` carries the ten mistakes agents actually make (Tailwind idioms, invented classes, cross-origin icon sprites, unwrapped LLM markdown, …); component, AI-kit, theming, utility, recipe and icon references load only when a task needs them. Frontmatter validated with a YAML parser against the spec's name and length rules.
- **`npx farvist check`** — a zero-dependency validator. It reports unknown or misspelled classes with a suggestion (`btn-glas` → `btn-glass`, `flex` → `d-flex`), classes missing from the page's build (the AI kit on a `farvist-slim` page), icon sprites loaded cross-origin, unpinned CDN URLs, and `farvist-ai` on a Bootstrap page without the compat file. Output is `--json` for agents; exit code 1 on errors. Build detection comes from the page's own stylesheet links. On the AI add-on only the kit's class families are judged, so a Bootstrap host's `d-flex` and `card` are not flagged. Classes defined in the page's `<style>` blocks, Tailwind variants and JS string fragments are skipped. It checks class names and those pitfalls only — not visual design or full accessibility. Against Farvist's own site it reports 0 errors across more than 7,000 class uses.
- **Current rule formats** — `ai/farvist.mdc` (Cursor `.cursor/rules/`), `ai/farvist.instructions.md` (Copilot), `ai/AGENTS.snippet.md` (AGENTS.md), and `context7.json`. `farvist.cursorrules` stays for existing links, marked legacy. The docs point to the live GitMCP server (`gitmcp.io/FloKuersten/farvist`).
- Everything above is **generated from the compiled CSS** by `scripts/gen-agent-files.mjs` (now part of `build:all`), and the CI freshness gate covers every generated path, so none of it can drift from a release. The same generator stamps the homepage's JSON-LD `softwareVersion`, which had drifted a release behind before.
### Fixed
- **Coloured text failed WCAG AA 102 times out of 576 gated measurements** *(corrected in 1.8.1: first published as "124 of 616", which counted 22 exempt `-dark` measurements that were not fixed)*. The per-component `[data-theme='light']` patches for alerts, badges, chips and diffs never reached light *skins*: `dawn` shipped soft badges and chips at 1.15–1.67:1. `.text-*`, form feedback, stat trends and `.btn-outline-*` had no light treatment at all, and `.text-primary` measured 3.74:1 on the default dark theme. One token family now replaces the patches: `light-text-tokens` emits `--fv-{color}-text` for every light colour scheme, mixed toward that scheme's own runtime ink. Components read the token with their existing dark treatment as the fallback, so any future light skin is covered and re-brands stay readable. Examples: dawn `.badge-soft-warning` 1.19 → 5.12, light `.text-success` 1.70 → 6.31, light `.btn-outline-info` 1.60 → 6.06, dark `.text-primary` 3.74 → 6.24, synthwave `.text-accent` on glass 4.16 → 9.54. All 576 gated measurements now pass (lowest 4.70). The 400 dark-scheme measurements were diffed: nothing changed except the two intended fixes.
- **A dropdown inside the frosted navbar rendered unfrosted** — sharp page detail right behind the menu text, a luma spread of 114.5 against 22 for plain glass. `backdrop-filter` made the bar a Backdrop Root, so a menu hanging below it had nothing to blur. The frost now lives on `.navbar::before`. An isolated pixel diff against the old navbar in four themes shows the bar itself unchanged; the only change is that glass *inside* the bar now samples the page, as it should.
- **`.input-group` never joined** — a square chip with a double border beside a fully rounded field. Controls now join into one outline. First and last are counted among controls only (`:nth-child(1 of …)`, supported from the Chrome 111 / Firefox 113 floor), so a hidden `<label>` inside the group doesn't break it.
- **The `.form-select` chevron** was the dark theme's grey baked into an SVG data URI: ~2.4:1 on light glass, below WCAG 1.4.11's 3:1, and blind to skins. It is now drawn from the `--fv-muted` token.
- **The prompt composer only auto-grew in browsers with `field-sizing: content`** — Baseline only since June 2026 (Firefox 152, Safari 26.2), so most of the supported range got a fixed-height box. `farvist.js` now sizes it wherever the computed style isn't `content`. Heights match native `field-sizing` at all 8 measured checkpoints, including empty and shrinking back.
- **`import 'farvist/assets/farvist.js'` threw `ReferenceError: document is not defined` under SSR** (Next, Nuxt, SvelteKit, Astro), even though the README documents that import. It now returns early when there is no DOM.
- **The AI catalog taught `.my-n*` classes that never existed**, and the docs called `ms-*`/`me-*` "RTL-aware" while they compiled to `margin-left`/`-right`. The `s`/`e`/`x` spacing utilities, `text-start`/`-end`, `border-start`/`-end` and `start-0`/`end-0` are now logical properties, so they flip in `dir="rtl"`; LTR rendering is identical. `.my-auto` added. The catalog's spacing sentence is now generated from the compiled class list.
- **The catalog, README, `llms.txt`, homepage and compat-file banner still said Bootstrap hosts need no compat file**, contradicting the 1.7.5 finding that *any* Bootstrap host does. All now agree.
- **Every CDN snippet was unversioned**, including those in `llms.txt`, `ai-context.json` and the rule files that assistants copy into generated pages. A future 2.0 would have broken all of them silently. All are pinned to `farvist@1`; jsDelivr resolution was verified.
- The docs' AI primer said the spacing scale is 0–7; it is 0–8.
- `examples/trading-bot.html` dropped its page-local light-theme text patch, now redundant (4.97 / 6.75 / 6.11:1 in dark / light / dawn without it). `pro/blocks/newsletter-cta.html` dropped a `rounded-md` workaround for the broken input group, and its label is now `visually-hidden` instead of `d-none`.
### New gates (all in CI)
- `check:text-contrast` renders every coloured-text class on the page surface and on glass in all 7 themes and skins. Verified to fail on 1.7.7 (102 failures; first published as 124, corrected in 1.8.1).
- `check:nested-glass` measures frosting over a stripe backdrop, calibrated on the running renderer against a frosted and an unfrosted control. The first version compared to plain glass alone and failed on CI's Linux renderer, which blurs to 4.5 where Windows gives 22; calibrating both ends fixed that. It fails on the 1.7.7 navbar (114.3).
- `check:cdn-pins` rejects unversioned Farvist CDN URLs anywhere in the repo.
- `check:validator` requires `npx farvist check` to report *exactly* the expected 12 problems on planted-mistake fixtures (no false positives, no misses, correct suggestions), and 0 errors on the site.
### Changed
- Dev dependencies: all 12 open advisories cleared, 0 remaining. `extract-zip` has no patched release, so `puppeteer` moves to 25 and pa11y's nested copy is forced onto it. The gates were verified on puppeteer 25, including a planted-violation page that axe must flag.
### Notes
- Sizes (gzip) vs 1.7.7: `farvist.min.css` 21,860 → 21,783 B (**−77 B**: deleting the theme-keyed patches saved more than the tokens cost), `farvist-slim` 19,692 → 19,657 B, `farvist-ai` 6,726 → 6,804 B (+78 B — it carries the new light-scheme text tokens), `farvist-ai-compat` 1,189 → 1,192 B. `farvist.js` 8,650 → 8,946 B for the auto-grow and SSR fixes; its size claims now read ~9 KB, where they had said 8.5 KB.
- Visible changes, all AA: glass *inside* the navbar (such as a `btn-glass` toggle) now samples the page, not the bar's tint. On light schemes, semantic text is mixed with 60% ink, where the old patches used 65%. Soft **primary** badges and chips on the light theme are now brand violet at 5.62:1, where the old heavy-ink patch gave 8.91:1. RTL pages get correct `s`/`e`/`x` spacing.
- The npm package gains `bin/`, `skills/` and `ai/`, plus a Node ≥18 `engines` field (it covers only the optional CLI; the CSS has no Node requirement).

## [1.7.7] — 2026-09-03
Contrast fix for the AI kit's citation chips, and the gate that should have caught them.
### Fixed
- **`.cite` failed WCAG AA in the dark theme** — 3.85:1 for 12px text on the chat templates, and a marginal 4.47:1 in light on `examples/ai-console.html`. The token it uses, `--fv-primary-text`, clears AA against the flat body background (which is all `check-skins` can see), but these chips sit on a translucent chip over translucent glass over a mesh gradient, and that composite is darker. `.cite` now mixes its colour toward `--fv-body-color`, which pulls it away from the surface in *both* themes and keeps runtime re-branding intact because both sides are tokens — the same shape as the `--fv-code-color` fix in 1.7.5. Measured after: 6.14:1 dark and 8.35:1 light on the chat templates, 7.37 / 8.10 on `ai-console`.
- `examples/ai-cluster.html` nests its composer inside a `.card-footer`, one more translucent layer than the kit assumes, which dropped `.prompt-meta` to 4.41:1 in dark. Fixed page-scoped (5.86:1), since the cause is that page's stacking rather than the component.
### Added
- **New gate: `check:ai-contrast`.** It renders every page in `examples/` in a real browser, in both themes, and measures composited contrast for the AI kit's small text (`.cite`, `.tool-call-status`, `.message-meta`, `.command-group`, `.command-hint`, `.prompt-meta`, `.snippet-lang`, `.attachment-meta`) — 44 measurements. A stylesheet parse cannot do this: the effective background is a composite only the renderer knows, which is exactly how 3.85:1 shipped while every static gate passed. `pa11y` cannot either, because `.pa11yci.json` disables axe's `color-contrast` rule on purpose. Verified to fail on the pre-fix stylesheet with precisely the three real failures, and pass after. `puppeteer` is now an explicit devDependency rather than relying on it being hoisted out of `pa11y-ci`.
### Notes
- One measurement trap is documented in the gate, because it cost real time: `body` carries `transition: background-color .2s`, so sampling a theme switch too early returns the *previous* theme's background under the *new* theme's text colour. That reports catastrophic ratios (1.69:1) that are not real — an earlier pass in this session nearly "fixed" a framework bug that did not exist on the strength of it. The gate waits 1600ms.
- No markup or API changes; `dist/farvist.css` gains only the `.cite` colour. All builds unchanged in size except `farvist-ai-compat.css` (1.1 → 1.2 KB gzip).

## [1.7.6] — 2026-08-24
Packaging and launch-readiness. No stylesheet changes — all six builds are byte-identical to 1.7.5.
### Fixed
- **A stale 51 KB source map has been shipping inside the npm package.** `dist/farvist.css.map` was left over from a Jul 29 build, orphaned ever since — every build script runs `--no-source-map`, and `dist/farvist.css` does not even carry a `sourceMappingURL`, so nothing referenced or regenerated it. It stayed invisible because `*.css.map` is gitignored, and a `files` whitelist in package.json **overrides .gitignore**: `"dist"` swept the whole directory in. It was ~15% of the published tarball, mapping to a stylesheet four releases old. Deleted, and `"!dist/*.map"` added to `files` so it cannot return — verified by dropping a map back on disk and re-packing (still 86 files, still excluded).
### Added
- **Opt-in notify form** (`assets/notify.js`) for capturing "tell me when it ships" interest — no third-party script, no cookie, no tracking pixel, one `fetch` on submit. **Disabled by default**: it renders nothing until an endpoint is set, so shipping it changes nothing today. Excluded from the npm package (`"!assets/notify.js"`) since it is site infrastructure, not framework.
- **New gate: `check:privacy`.** The privacy page states, as a matter of fact, that this site has "no accounts, forms or logins" — which the notify form would falsify the moment it is switched on. On an EU-operated site that is a legal claim, not a nicety, and "remember to update the privacy page" is exactly the kind of thing that gets forgotten. The gate fails the build if a live form and that claim coexist, if a live form ships without a disclosure, or if a disclosure describes a form that no longer exists. It prints the suggested privacy wording on failure. Verified in both directions.
### Notes
- Both new gates run in CI. The published package drops from 87 to 86 files and ~51 KB.

## [1.7.5] — 2026-08-24
Same-day follow-up to 1.7.4. A pre-publish gate finished reporting after 1.7.4 had already gone out and found two real defects — one of them a documented API that has never worked. Nothing here is a regression from 1.7.4; the Sass bug dates to v0.5.0.
### Fixed
- **The documented build-time theming API never compiled.** README and the docs both teach `@use 'farvist/scss/farvist' with ($primary: …)`, the headline of the "recolor the whole framework" section. It fails with *"This variable was not declared with !default in the @used module"* — the entry files only `@use` their layer modules, so the tokens are never forwarded and nothing is configurable through them. The variables are `!default` in `scss/abstracts/_variables.scss`; they were simply unreachable. Each entry now `@forward`s the token layer, which makes the documented form work on all three builds. Compiled output for the unconfigured builds is **byte-identical** — all six dist files verified unchanged — so this is an API fix with no rendering change. Present since v0.5.0 and shipped in every release including 1.7.4; the runtime `--fv-*` / `data-theme` re-branding was always the working path.
- **New gate: `check:sass-api`.** Nothing tested the documented Sass surface, which is how it stayed broken for eighteen releases. The gate compiles the exact `with (…)` form against all three entries and asserts the override reaches the compiled custom properties. Verified to fail on the pre-fix source and pass after; wired into CI.
- **"Bootstrap hosts need nothing" was wrong, and the hedge added in 1.7.4 was still wrong.** 1.7.4 softened it to "if the page uses Bootstrap's own `.btn`" — but the break does not depend on the host's markup at all: the kit's own buttons carry `class="btn"` (9 of the 14 catalog recipes emit it), and Bootstrap ships entirely un-layered, so its `.btn` beats the kit's layered rules unconditionally. Measured against real Bootstrap 5.3.3: padding 8px/24px → 6px/12px, weight 600 → 400, radius 12px → 6px, glass fill and border gone, and button text at **1.2:1** against a dark page — effectively invisible. The compat file restores all of it. Docs, the demo page, cursorrules and the AI entry's own header now say so without the hedge.
### Fixed — claims and comments
- The JS companion is **8.5 KB gzip**, not 7.7 — it grew in 1.7.3/1.7.4 and the figure 1.7.4 corrected was already stale by the time it shipped. Fixed in README (5 places), docs, the homepage and the file's own banner.
- `assets/farvist.js`'s banner still called the project **"Farvistrap"** and told readers to load `assets/farvistrap.js`, a filename that has never shipped. It is the first thing a consumer sees on opening the file.
- The AI build is **6.6 KB** gzip; several hand-written surfaces still rounded it to "~6 KB" (6.6 rounds to 7).
- `llms.txt` said 55 design tokens (56 since 1.7.4's `--fv-code-color`), and `farvist.cursorrules` still described the spacing scale as 0–7 — 1.7.4 fixed that in the *generated* catalogs but missed the hand-maintained one.
- **Icons need a same-origin sprite.** Every icon example shows `<use href="assets/icons/farvist-icons.svg#i-…">` with no note that browsers refuse cross-origin `<use>` — so a CDN quick-start user, following the documented path, gets empty boxes. Measured: same-origin sprite draws an 18×20 box, the identical sprite over a CDN URL draws 0×0. README and cursorrules now say to copy the sprite locally.
- `blog/ai-era` still argued that the two phantom classes (`w3`, `org`) were deliberately left in the catalog — the thing 1.7.4 removed — and contradicted its own corrected class count 45 lines earlier. Rewritten to say what actually happened.
- `scripts/patch-brace-expansion.mjs`'s header still claimed it runs from `postinstall`, the hook 1.7.4 removed precisely because it broke every consumer install.
### Notes
- All six compiled stylesheets are byte-identical to 1.7.4. The only functional change is the Sass entry forwarding; everything else is documentation, comments and a new CI gate.

## [1.7.4] — 2026-08-24
Second pass over the v1.7.2 audit backlog — the 22 findings that were triaged but never verified when the previous run hit its limit. Fourteen held up under reproduction and are fixed here. The theme is the machine catalog: the files an AI assistant reads to learn Farvist were teaching classes that do not exist and hiding ones that do.
### Fixed — install
- **`npm i farvist` would have failed outright.** v1.7.1 added a `postinstall` hook running `scripts/patch-brace-expansion.mjs`, but `scripts/` is not in package.json’s `files` whitelist, so the script is absent from the published tarball — and npm runs a dependency’s `postinstall` on the consumer’s machine. Every install would have died with `MODULE_NOT_FOUND`. It never surfaced because 1.7.1–1.7.3 were never published; 1.7.0, the version on npm today, predates the hook. Reproduced by packing the tarball and installing it into a clean project, then fixed by moving the patch to `prepare`, which still runs for this repo and for `npm ci` in CI but never for someone installing Farvist as a dependency. Re-verified: clean install succeeds, and all eight documented entry points resolve in `node_modules/farvist`.
### Fixed — the catalog assistants read
- **Phantom classes.** `.skeleton-circle`, `.accordion`, `.accordion-header` and `bg-spotlight-{light|dark}` were all published but match nothing in any build. An assistant asked for a circular loading placeholder emitted `.skeleton skeleton-circle` and got a shimmering rectangle — while the real class, `.skeleton-avatar`, went uncataloged along with `-title` and `-btn`. Accordion headers are styled by element (`<summary>`), never by class.
- **`pe-*` was labelled "padding-end" — but `pe-auto` and `pe-none` are `pointer-events`**, and `pe-auto` was published in that family's own sample. An assistant reaching for `pe-none` as padding silently makes the element unclickable. They now get their own family, and the 30 `align-self-*` classes — previously invisible, folded into an "align-items" bucket — are listed separately.
- **The spacing scale was documented as 0–7 (max 3rem) while every build ships 0–8 (max 4rem)**, in three of the four catalogs, with the same file's own samples listing `p-8`. Negative margins (`m-n1`…`m-n8`, at every breakpoint) and the entire **`xxl` (1400px) breakpoint** exist in the CSS but appeared in no catalog — so an assistant asked for a five-tier responsive layout would answer that Farvist has no `xxl`.
- **The published class total counted two classes that do not exist** — `w3` and `org`, harvested from `www.w3.org` inside the form-select chevron's data-URI, because the extraction regex ran over raw CSS including declaration values. It now scans selector text only: 2,024 → **2,022**.
### Fixed — rendering on host pages
- **A Tailwind v3 host rendered an error toast identically to a success one.** The compat file's un-layered `.toast` / `.tool-call` shorthands beat the kit's *layered* variant rules, flattening every status accent to the neutral border colour — the one place colour carries meaning. It now re-asserts the variant longhands, plus `.message-out`'s transparent ring, `.prompt:focus-within`, and `.snippet-header`'s missing `border-bottom: 0` (which was doubling the divider under the header). Measured against real v3 preflight: 7/7 properties now match a clean host exactly.
- **"Bootstrap hosts need nothing" was wrong.** Bootstrap's un-layered `.btn` beats the kit's layered buttons: the send button and every `.btn-glass` lost their padding, weight, colour, radius and glass chrome. The compat file now also re-asserts `border-radius` — which Tailwind's preflight never touched, so it was never needed before — and fully restores a Bootstrap host. Docs, cursorrules and the file's own banner say so now.
- **Inline code was cyan-on-near-white at 1.4:1** on the documented light-host path, and 3.4:1 on the `dawn` skin: `code` used `--fv-info`, which the light theme never remaps. A new `--fv-code-color` token derives from `--fv-info` through `color-mix`, so runtime re-branding still flows through it. Now 5.4:1 light, 7.8:1 dawn, 6.1:1 on the AI build's light host; dark unchanged at 9.6:1.
### Fixed — interaction
- **Selecting text in a modal and releasing past its edge dismissed the dialog.** The browser synthesizes a click on the dialog at the release coordinates, which the backdrop hit test read as a backdrop click — closing the modal mid-edit. Closing now requires the press to have *started* on the backdrop as well.
- **Home and End were stolen from the command palette's input**, so a keyboard user could not jump to either end of their own query — the keys moved the option list instead. Dropped from the palette mapping, matching the APG combobox pattern the docs advertise.
- **`.modal` / `.command` positioning is now scoped to `:modal`.** v1.7.2 applied `position: fixed` unconditionally, so a non-modal dialog opened with `show()` inside a glass `.card` — whose `backdrop-filter` creates a fixed-position containing block — centred itself inside that card rather than the viewport. Both are `showModal()` components; scoping to `:modal` says so precisely and leaves the v1.7.2 centering untouched (re-verified across five viewports).
### Changed
- **The contrast gate no longer skips the built-in light theme.** `check-skins` opened with `if (name === 'light') continue`, which is precisely how cyan-on-white inline code shipped — pa11y ignores `color-contrast` by design, so nothing else was looking. The gate now resolves `color-mix()` and composites translucent chips over the page background, checking inline code across all 7 themes. Confirmed to fail on the pre-fix stylesheet (1.42:1 light, 3.40:1 dawn) and pass after.
- Doc corrections: README's project tree said `components/` holds 20 partials (it holds 42); PUBLISHING linked `LAUNCH-KIT.md`, which `.gitignore` excludes, while claiming the public repo would include it; CONTRIBUTING described `npm run dev` as building two files (it builds seven, plus two generated catalogs) and told contributors to file entries under an "Unreleased" heading this changelog has never had; two blog posts quoted pre-1.7.2 sizes in the present tense — refreshed and version-stamped, since those posts' own thesis is measurement rigor. The 1.7.2 entry below said "four" positioning declarations; it is five.
### Notes
- All fourteen were reproduced before fixing and re-verified after: 18/18 modal regression across 1280×900, 768×1024, 375×667, 667×375 and 320×640; 14/14 v1.7.3 checks; 3/3 for the `:modal` and Home/End work; 7/7 Tailwind v3 parity; Bootstrap parity restored; contrast measured in-browser per theme; pa11y 25/25.
- `farvist-ai-compat.css` grows 0.9 → 1.1 KB gzip for the variant re-assertions; `farvist-ai.min.css` 6.5 → 6.6 KB. Catalog totals move to 2,022 classes and 56 tokens.
- Eight of the 22 backlog findings were not acted on — judged cosmetic, or not worth the churn. None were dropped silently; they are listed in the branch discussion.

## [1.7.3] — 2026-08-23
Quality patch. An adversarial audit of v1.7.2 (15 agents across 7 dimensions, every finding reproduced in-browser before it was believed) turned up seven defects, four of them the same shape as the bug v1.7.2 had just fixed: a rule that quietly depends on something the cascade takes away.
### Fixed
- **The `hidden` attribute did nothing** on any component or utility that sets a `display` — `.chat`, `.toast`, `.badge`, `.btn`, every `.d-*` class, 42 components in all. Framework CSS is author CSS, so its `display` beats the UA's `[hidden] { display: none }` from any layer; `el.hidden = true` left the element on screen. The symptom had been patched three times in place (`.command-item[hidden]`, `.command-group[hidden]`, and the docs' own nav filter) without the cause being found. Now guarded once in `@layer reset` with `[hidden]:not([hidden='until-found']) { display: none !important }` — important declarations in the *first* layer outrank every later layer, so one rule covers everything. `until-found` is exempt so it stays revealable. `farvist-ai.css` gets the same guard scoped to its own class names, since an add-on must not ship a page-global rule.
- **The reduced-motion spinner froze.** `.spinner` carried `animation: … infinite !important` to survive the global reduced-motion cap — but among *important* declarations the earlier layer wins, so the reset layer's `animation-duration: 0.01ms !important` beat it and the ring stopped dead at 0°, reading as a hung app to exactly the users who opted into less motion. The exception now lives in the reset layer's own reduced-motion block, where `.spinner` simply out-specifies `*`. Verified spinning at 1.6s under emulated `prefers-reduced-motion: reduce`.
- **`.animate-float` silently disabled `.hover-lift` and `.card-glow`'s hover raise** — a running animation replaces the property it animates, and `fv-float` animated `transform`, the same property the hover lift uses. The homepage hero card, `examples/saas.html` and the aurora hero block all combine the three, so the documented "raise on hover" was dead on every one. `fv-float` now animates `translate`, which composes with `transform` instead of replacing it — the same split `.modal`/`.command` centering uses. Measured: hover now moves the hero card the documented 4px, and the bob still runs.
- **`.prose` leaked UA margins in `farvist-ai.css`** on a host page with no reset of its own — most visibly a 40px inline indent on *both* sides of every blockquote in rendered model output, plus phantom top margins on paragraphs, lists and code blocks. `.prose` set only `margin-bottom` and relied on the full build's reset for the other three sides; the AI build ships without one. Now sets the full margin box (a no-op in the full build), and `pre.snippet` gets the base `pre` margin it was missing. Both builds now measure identically on a bare host.
- **The theme toggle was undone on every navigation** once any skin had been used: `data-fv-theme-toggle` flipped the `data-theme` attribute directly without writing to storage, so the next page load restored the persisted skin over the user's explicit light choice — on nearly every page of the site, which ships the toggle in its navbar. It now routes through `Farvist.theme()`, the same persistence the skin API uses.
- **⌘K/Ctrl+K on an open palette wiped a half-typed query** (and threw `InvalidStateError` on the engines at our support floor, which reject `showModal()` on an open dialog). The shortcut now toggles the palette closed, `openCommand()` is guarded against re-opening, and `data-fv-open` pointing at a `.command` dialog routes through it too — previously that documented opener bypassed the query reset and reopened showing the last search's filtered list.
- **The "2.5 KB" JS companion claim was ~3x stale** — `assets/farvist.js` is 7.7 KB gzip (25.9 KB raw, and no minified build is shipped). Accurate back at v0.5.0, quoted in nine places since. Corrected in README, docs, the homepage and the file's own header.
### Changed
- The accessibility gate now covers **every page on the site** — 25 URLs, up from 9. The blog corpus quintupled in the AdSense remediation and none of the new posts, nor `/about/`, `/contact/`, `/terms/`, `/privacy/`, `/templates/`, `/themer/` or three of the seven examples, were ever audited. All 25 pass with zero violations.
- `scripts/gen-ai-compat.mjs`'s spec follows `.prose`'s switch to the `margin` shorthand. Its fail-loud check caught the change on the first rebuild — working exactly as designed.
### Notes
- Verified in headless Chrome: 14 checks for the fixes above (both builds where both apply), plus the full v1.7.2 modal suite re-run across 1280×900, 768×1024, 375×667, 667×375 and 320×640 — centering, over-tall modals and the backdrop-click hit test all still hold. `farvist-ai.min.css` grows 6.4 → 6.5 KB gzip for the scoped `[hidden]` guard and prose margins; the other builds are unchanged in size.
- Corrects one claim in the 1.7.2 notes below: that release also touched `dist/farvist-slim.css`, not only `dist/farvist.css`.

## [1.7.2] — 2026-08-02
### Fixed
- **`.modal` was never centered** — the other half of the bug 1.7.1 fixed in the command palette. A modal `<dialog>` is centered by `dialog { margin: auto }` in the *user-agent* stylesheet, which our own `@layer reset { * { margin: 0 } }` beats; `.modal` declared no `position` and no `margin`, so nothing in `@layer components` won those values back. Against the shipped 1.7.1 stylesheet at 1280×900 the docs modal rendered at `left: 5px, top: 18px` — flat in the top-left corner, on the page documenting the component. Now positioned explicitly on both axes (`position: fixed; top: 50%; left: 50%; margin: 0; translate: -50% -50%`), which also survives a host page's un-layered `* { margin: 0 }`. As with the palette, the offset uses `translate` rather than `transform` — the `fv-modal-in` keyframes own `transform` and would replace a transform-based offset for the duration of the open animation.
### Notes
- Verified in-browser (headless Chrome, 1280×900) against the real docs modal markup and against a bare host page with an un-layered `* { margin: 0 }`: centered in both, and centered mid-animation. `.modal` is not part of `farvist-ai.css` (the AI kit ships `.command`, not `.modal`), so that build is unaffected.
- Audited the rest of the framework for the same class of bug: `<dialog>`, `<hr>` and `[popover]` are the only elements Chromium's UA sheet gives *auto* margins. `hr` declares its own margins in `@layer base`, `[popover]` is unused, and no rule anywhere in the sheet targets a bare `dialog` type selector — `.modal` and `.command` were the only two, and both are now positioned explicitly.
- CSS-only release: `dist/farvist.css` and `dist/farvist-slim.css` gain the same five `.modal` positioning declarations; `farvist-ai.css` is byte-identical (the AI kit ships `.command`, not `.modal`). No JS, markup or token changes.

## [1.7.1] — 2026-07-29
Quality patch — an adversarial review of v1.7.0 (27 agents, findings independently reproduced before fixing) confirmed 21 defects, almost all in how the new `farvist-ai.css` add-on behaves on real host pages. All fixed and re-verified in-browser against real Tailwind v3 preflight, a bare light host, and the slim build.
### Fixed — farvist-ai.css standalone correctness
- **Naked code blocks**: the kit shipped the snippet component without the base `pre` chrome (it lives in the excluded typography partial) — `pre.snippet` in an assistant reply rendered as unstyled text overflowing the bubble, with the injected copy button sitting on the first code line. New AI-entry-only shims (`scss/_ai-shims.scss`) give `pre.snippet`, `.prose pre` and `.tool-call-result pre` their card chrome, scoped so host `<pre>`s are never touched. Same treatment for the missing `.prose code` / `kbd` chips, `.prose` list markers + heading weights + blockquote, and the farvist.js-injected `.table-responsive` / `.visually-hidden` helpers.
- **`color-scheme: dark` leaked to the host page** — dark scrollbars/native controls on light hosts, and a black canvas on hosts that never declare a body background. The add-on now neutralizes it (`:root { color-scheme: normal }`); the `data-theme` wrapper still themes the kit's own subtree.
- **Controls ignored the host font**: the excluded reset's `button/input/textarea { font: inherit }` is now shimmed for the kit's controls — no more Arial buttons on a system-ui page.
- **Tailwind v3 hosts gutted the kit**: v3's preflight is un-layered and beats every `@layer` rule — send button lost its gradient/padding, every glass border vanished, markdown lists lost their markers. New **`dist/farvist-ai-compat.css`** (~0.9 KB gzip, load after the Tailwind build) re-asserts exactly the properties preflight zeroes — *generated* from the compiled kit (`scripts/gen-ai-compat.mjs`) so it can't drift. Verified against real `tailwindcss@3.4.19` output. Tailwind v4 and Bootstrap hosts need nothing.
- **Command palette pinned to the corner** under host `* { margin: 0 }` resets (it relied on the UA's `dialog { margin: auto }`) — now positioned explicitly (`position: fixed; left: 50%; translate: -50% 0`), which also hardens the full build.
- **rem-sizing assumption documented**: the kit assumes a browser-default 16px root; `html { font-size: 62.5% }` hosts render it at ~62% scale (docs, README, scss header, demo page).
### Fixed — JS, a11y, tooling
- **`enhance()` on slim-build pages** injected a permanently visible unstyled Copy button under every `pre.snippet` — farvist.js now probes for the snippet CSS once and skips the button when it's absent (the slim build); docs now enumerate the 11 components slim excludes.
- **v1.7.0's unconditional `tabindex="0"`** on every code block (~37 permanent unlabeled tab stops on the docs page) reverted to conditional-on-overflow, now with `role="region"` + `aria-label` (per Deque) and re-checks on `document.fonts.ready`, load and resize so late font metrics can't hide an overflowing block from the keyboard. Full pa11y suite 6/6.
- **`brace-expansion` override**: forcing `^5.0.8` under `minimatch@3` was a live TypeError on any brace glob (v5 exports `{ expand }`, v1 was callable — only non-brace code paths kept `serve`/`pa11y-ci` working). The override stays (it's the only advisory-patched line) and a marker-guarded `postinstall` patch (`scripts/patch-brace-expansion.mjs`) re-exports v5's `expand` as a callable default, keeping the expansion caps. `npm audit`: 0; brace globs verified working — `*.{css,js}` matches and `{1..10^10}` clamps to 100k entries instead of OOM; verified from a clean `npm ci`.
- **CI freshness gate** now deletes generated files before rebuilding and asserts porcelain-clean, so orphaned or never-committed dist files fail the build (plain `git diff` missed both).
- Claims sweep: homepage JSON-LD `softwareVersion` (was still 1.6.1), demo-page filename mismatch, CHANGELOG slim filename, the "@layer means it can never override the host" overclaim (now: the host's *un-layered* CSS always wins shared properties), `npm run watch` now really watches all three entries, demo chat avatars are no longer `aria-hidden` (screen readers get speaker labels) and the ⌘K trigger has a descriptive name.
### Notes
- `dist/farvist.css` gains only the command-palette positioning fix vs v1.7.0 (21.3 KB gzip); the slim build is byte-identical. `farvist-ai.min.css` grows 6.0 → 6.4 KB gzip for the standalone shims. The demo (`examples/ai-addon.html`) now exercises the snippet component it previously avoided.

## [1.7.0] — 2026-07-29
**Builds.** One framework, three stylesheets — including a standalone AI-interface kit you can drop into a site that already uses Tailwind, Bootstrap or custom CSS. All three share the same class names, tokens and skins; the full build is byte-identical to v1.6.1.
### Added
- **`dist/farvist-ai.css`** (~6 KB gzip) — ONLY the AI-interface kit (chat, prompt composer, prose, tool calls, reasoning, diffs, snippets, suggestions, attachments, status, ⌘K palette) plus the tokens, skins, buttons, avatars, icons and toasts it needs. Deliberately no reset, typography, grid or utilities — the host page keeps its own; everything is emitted in `@layer` so the host's un-layered CSS always wins shared class names. Assumes `box-sizing: border-box` (Tailwind/Bootstrap set it); on a light host page wrap the UI in `data-theme="light"`.
- **`dist/farvist-slim.min.css`** (~19 KB gzip) — the framework without the 11 AI-interface components, for sites that never render AI conversations.
- **`examples/ai-addon.html`** — the AI kit dropped into a simulated non-Farvist product page (light theme, system font, its own CSS), also linked from the templates gallery.
- Per-build **size budgets in CI** (`check:size` now gates all three: 22 / 20 / 6.5 KB gzip), and the machine catalog (`ai-context.json` · `llms-full.txt` · `llms.txt` · `farvist.cursorrules`) now documents the builds — with gzip sizes measured from the real files at generation time so they can't drift.
### Notes
- The slim saving is honest but modest (~2 KB): the AI kit is efficient — most of Farvist's weight is the utility system. For a truly minimal sheet, `@use` only the Sass partials you need.


## [1.6.1] — 2026-07-28
Quality patch — every fix below was found by an adversarial review of v1.6 and verified with a concrete repro before fixing.
### Fixed
- **Light-theme legibility in `.diff`**: the +N/−N stats and @@ hunk lines used raw semantic colors that measured 1.6–2.9:1 on light glass — now darkened on light surfaces (5.7–8.1:1, AA) following the alerts/badges convention; the hunk line also lost an `opacity` that degraded re-brands.
- **`.diff-header` mobile overflow**: long unbreakable file paths pushed the stats out of the clipped header — the header now wraps.
- **`.attachment` truncation was inert** inside `.prompt-actions` (100% max-width resolves circularly in content-sized flex parents) — now capped at 16rem so the ellipsis actually triggers; `.prompt-actions` may also shrink/wrap instead of overflowing the composer.
- **`Farvist.stream()` race**: a second call on the same element now cancels the first (WeakMap run token) instead of interleaving garbled text; the animated path now REPLACES content like the reduced-motion path (same final DOM either way); `{delay: 0}` is honored (nullish check).
- **`.snippet-header` overlap** with the copy button's wider "Copied ✓" state; **`.diff-body` margin** survives `.prose pre` margins.
- **Machine catalog**: token extraction now fails loudly if the `:root` shape changes, and lists the 26 optional override hooks (`--fv-{color}-contrast`, `--fv-{color}-text`, …) it previously denied existed — including `--fv-primary-contrast`, which the same file's own recipes tell assistants to set.
### Changed
- `browserslist` now matches the documented support matrix (Chrome/Edge 111+, Safari 16.4+, Firefox 113+) — drops legacy `-moz-` prefixes for browsers below the baseline.
- Root `llms.txt` rewritten — it still described the v1.0-era framework ("30+ components", no skins/theming/palette/stream).


## [1.6.0] — 2026-07-22
**More for AI.** Three new AI-product components, a filename bar for code blocks, a streaming API, and the machine catalog now publishes the complete design-token list. 38 → **42 components**.
### Added
- **`.diff`** — the code-change view AI coding assistants live in: `.diff-header` (+ `.diff-stat-add/-del`), `pre.diff-body`, and `.diff-line` rows with `.diff-add` / `.diff-del` / `.diff-hunk`. The `+`/`−` characters stay in the content — meaning never rides on colour alone.
- **`.suggestions`** — the prompt-starter chip row (`.suggestion` on `<button>` or `<a>`), and **`.attachment`** — file pills for the composer (`-name`, `-meta`, `-remove`).
- **Named code blocks** — hand-author `.snippet-wrap` with a `.snippet-header` (`.snippet-title` + `.snippet-lang`) above `pre.snippet`; `farvist.js` now adds the copy button to hand-authored wraps too.
- **`Farvist.stream(el, text, {delay?, instant?})`** — types text word-by-word with the `.streaming` caret, re-runs `enhance()` at the end, returns a Promise, and renders instantly under `prefers-reduced-motion`.
- **Machine catalog:** `ai-context.json` gains a **`tokens`** section — every `--fv-*` design token with its default, extracted from the compiled CSS (the exact runtime-theming override surface); `llms-full.txt` gets the same as a "Design tokens" block. 3 new recipes (`command-palette`, `code-diff`, `prompt-suggestions`); new components + `Farvist.stream` in `farvist.cursorrules`.
- Docs: Diff view, Suggestions & attachments, Named code blocks sections + a live `Farvist.stream()` demo button.

## [1.5.0] — 2026-07-03
**Command palette (⌘K).** The launcher every modern dev tool and AI app has — now a first-class Farvist component (38 components total).
### Added
- **`.command`** — a ⌘K command menu on the native `<dialog>`: `.command-search` + `.command-input`, a `.command-list` of `.command-item`s (grouped with `.command-group`), `.command-empty` and a `.command-hint` footer. Type-to-filter, arrow-key navigation and a proper **combobox/listbox ARIA** pattern (`aria-activedescendant`) are wired by `farvist.js`.
- Opens via `data-fv-open="#cmd"`, the global **⌘K / Ctrl+K** shortcut, or **`Farvist.command('#cmd')`**. Each `.command-item` carries `data-fv-command` — a URL/anchor navigates; any other value fires an **`fv:command`** event for custom actions. `data-fv-keywords` adds search synonyms.
- Live demo in the docs (press ⌘K), a docs section, and the palette in `ai-context.json` / `llms-full.txt` / `farvist.cursorrules`.

## [1.4.0] — 2026-07-03
**Skins.** Five prebuilt theme packs on the `data-theme` attribute — `synthwave`, `cyber`, `noir`, `forest` and `dawn` (a warm light skin). One attribute, whole new product: thanks to v1.3's runtime wiring each skin is a ~10-token override block, so gradients, glows, meshes, orbs and hover states all follow.
### Added
- **`Farvist.theme('synthwave')`** — applies a skin and persists it (localStorage); `theme('dark')` restores the default. **`data-fv-theme-cycle="a,b,c"`** turns any button into a skin cycler.
- **Per-skin WCAG gate in CI** (`npm run check:skins`): every skin's readable-text tokens must be ≥4.5:1 on that skin's surfaces, parsed from the *compiled* CSS — it already caught (and fixed) a 4.40:1 miss in `dawn` before release.
- Skin switchers in the docs Theming section and the homepage "Make it yours" strip; `skins` catalog in `ai-context.json` / `llms-full.txt` / `farvist.cursorrules`.
- Add your own: extend the `$skins` Sass map, or ship a plain-CSS `[data-theme="yourbrand"]` block of `--fv-*` overrides.
### Notes
- Semantic colors (success/danger/warning) stay constant across skins by design — a red error stays red everywhere.

## [1.3.0] — 2026-07-03
**Bring your brand — runtime theming with zero build step.** Override `--fv-primary` / `--fv-accent` / `--fv-info` on `:root` and the *entire* framework re-brands live off the CDN: gradients, neon glows, mesh backdrops, the body orbs, button hover/active states, soft badge/chip/alert tints, spotlights and focus rings all derive from the custom properties via `color-mix()` now (already in the browser baseline). An AI assistant can re-brand a Farvist page by writing five lines of CSS.
### Added
- Optional per-color companions: `--fv-{color}-contrast` (text on filled components) for brands that flip between light and dark fills; `--fv-primary-text` documented as the readable-tint override.
- A **"Make it yours"** live re-brand demo on the homepage and a **"Bring your brand"** docs section; a `brand-theme` recipe + theming rules in `ai-context.json` / `llms-full.txt` / `farvist.cursorrules`.
- **CI gate** (`npm run check:theming`): the compiled CSS may not bake brand colors outside `--fv-*` definitions — runtime re-branding can't silently regress.
### Changed
- Derived shades convert 1:1 (`rgba(c,a)` ≡ `color-mix(in srgb, c A%, transparent)`; `color.mix` ≡ `color-mix`) — the default look is **pixel-identical** to v1.2 (verified by computed-style diff across 28 components; the only approximations are button hover/active shades, which match to the decimal in practice).
- Sass token maps (`$gradients`, `$glows`, `$bg-meshes`) now carry `var(--fv-*)`-based values; configuring colors via `@use ... with (...)` still works (the custom properties are emitted from your configured tokens).
- Bundle size *shrank*: 20.5 → 20.2 KB gzip (repeated `color-mix(in srgb, var(--fv-` compresses better than scattered hex).

## [1.2.0] — 2026-07-02
**Model output, styled.** v1.1 taught AI assistants to *write* Farvist; v1.2 makes Farvist the best framework for *displaying what models write*. Purely additive — 34 → **37 components**.
### Added
- **`.prose` / `.prose-sm`** — an opt-in typography scope for rendered LLM markdown (content-scale headings, lists, bare tables that scroll, images). Inside a `.message-bubble` it restores normal whitespace — bubbles keep `pre-wrap` for plain text, `.prose` is for rendered HTML.
- **`.tool-call`** — an agent's tool invocation as a compact glass card (`-header`, `-name`, `-status`, `-args`, `-result`) with `running/done/error` rail states; works as a `<div>` or a collapsible `<details>`. The status *text* carries the meaning — never colour alone.
- **`.reasoning`** — a collapsible "thinking" disclosure on native `<details>`/`<summary>` (keyboard + screen-reader accessible with zero JS).
- **Citations** — `.cite` superscript source chips + a `.sources` footnote list, the RAG-answer pattern.
- **`.streaming`** — a pulsing caret on a bubble while tokens arrive (static under `prefers-reduced-motion`); **`.message-actions`** — a hover/focus-revealed copy/vote row (always visible on touch).
- 3 new AI recipes (`assistant-markdown-reply`, `agent-tool-call-turn`, `rag-answer-with-citations`) in `ai-context.json` / `llms-full.txt`, a `.prose` rule in `farvist.cursorrules`, five new docs subsections, and the AI console template now streams a cited, tool-calling markdown answer.
- A bare `data-fv-copy` inside a chat `.message-actions` row now copies the message's bubble text, and **every** copy trigger (not just snippet buttons) flashes success visually and announces "Copied" to assistive tech.
### Fixed
- **Toast accent rails never rendered** — the glass mixin's `border` shorthand (declared after `border-left`) reset the 3px colored rail to 1px on every toast since v0.3. Toasts now show their variant rail.

## [1.1.0] — 2026-06-26
### Added
- **Built for AI discovery + use.** `robots.txt` now welcomes the AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot…); every page `<head>` links `/llms.txt`; the AI files are in the sitemap.
- The machine-readable catalog (`ai-context.json` + `llms-full.txt`) now enumerates **every icon** and adds **copy-paste recipes** for whole sections (navbar, hero, login-card, pricing-3up, chat-ui, dashboard-shell, contact-form).
- **`farvist.cursorrules`** + a paste-in "system prompt" (docs "Use Farvist with your AI" section + README) so any assistant generates correct Farvist with zero setup.
- **20 AI/chat/dev icons** (`bot, brain, message, message-dots, cpu, send, mic, stop, refresh, copy, thumbs-up/down, wand, paperclip, image, command, terminal, globe, database, link`) — the set is now **55**, with a full icon gallery in the docs.
### Changed
- `assets/logo.svg` wordmark now adapts to the viewer's colour scheme (`prefers-color-scheme`) instead of a hard-coded light fill — readable when embedded on light *or* dark pages.
- The AI console composer is wired to the new `send` / `paperclip` / `mic` icons.

## [1.0.0] — 2026-06-25
**Farvist is stable.** Public class names and the component API follow [SemVer](https://semver.org) from here — breaking changes mean a major bump.
### Added
- **CI quality gates** (GitHub Actions, on every push/PR): the Sass build, a "committed build artifacts are fresh" check, **stylelint**, a **bundle-size budget** (gzip ≤ 22 KB), and **axe-core accessibility** (via pa11y-ci) over the key pages. CI badge added to the README. (axe's `color-contrast` is excluded in CI — it can't evaluate gradient text / translucent glass over gradient backgrounds in headless; contrast is verified in-browser and via the `--fv-primary-text` palette.)
### Fixed
- `aria-label` on disabled pagination `<span>`s was ARIA-prohibited → now `aria-hidden`.
- Inline prose links are underlined (WCAG 1.4.1 — distinguishable without relying on colour).

## [0.11.0] — 2026-06-25
### Added
- **Copy-to-clipboard** — `pre.snippet` code blocks get a copy button automatically (and any `[data-fv-copy]` element works); `Farvist.copy(text)` is exposed on the API.
- **Docs scrollspy** — the sidebar highlights the section you're currently reading.
- **Full component docs** — every one of the 34 components now has a dedicated docs section with a live example (new Feedback, Navigation, Data display, Indicators, Inputs, and Icons & accordion groups).
- **Homepage**: a "Get started" install block (CDN + npm) and an honest Farvist-vs-Bootstrap-vs-Tailwind comparison table.
### Fixed
- **Social previews** — `og:image` referenced `assets/og-image.png`, which never existed (only the `.svg` did). Generated the real 1200×630 PNG so link previews render on every platform.

## [0.10.0] — 2026-06-25
### Added
- **Autoprefixer build step.** The shipped `dist/*.css` is now run through PostCSS + Autoprefixer (`npm run build:prefix`, chained into `build:all`) against a `browserslist` target, adding the vendor prefixes the hand-written source missed — `-webkit-user-select`, `-moz-column-gap` (Firefox flex-gap), `-moz-appearance`, `-moz-placeholder` — while preserving Safari's required `-webkit-backdrop-filter`.
- A documented **browser-support matrix** (README + docs): baseline Chrome/Edge 111+, Safari 16.4+, Firefox 113+ (~early 2023), with graceful degradation for `@layer`, `backdrop-filter`, `color-mix()` and `field-sizing`.

## [0.9.0] — 2026-06-25
### Changed
- **CSS cascade layers.** The framework is now wrapped in `@layer reset, base, layout, components, utilities`, so utilities beat components by **layer order instead of `!important`** — 45 utility `!important` declarations removed (54 → 9; the rest are intentional: form validation, reduced-motion, visually-hidden/skip-link).
- **Easier overrides (one behavior change):** because Farvist's styles are now layered, any CSS you write *outside* a layer (plain author CSS) — and inline styles — beat the framework without `!important`. This is the intended upgrade. Requires a modern browser (Chrome/Edge 99, Safari 15.4, Firefox 97 — Mar 2022).

## [0.8.0] — 2026-06-25
### Added
- **AI UI kit** — three components for AI products, built on the glass system:
  - **Chat** (`.chat`, `.message`, `.message-out`, `.message-bubble`, `.message-body`, `.message-meta`) + a `.typing` indicator.
  - **Prompt composer** (`.prompt`, `.prompt-field` auto-sizing textarea, `.prompt-actions`, `.prompt-meta`).
  - **Agent status** (`.status` + `.status-online/busy/idle/error`) with a pulsing "live" dot.
- A fifth template — **`examples/ai-console.html`**, a full glass chat console with a dynamic-message demo.
- A docs **"Chat & AI kit"** section.
- **AI-assistant enablement**: `llms.txt` (the llms.txt convention), `llms-full.txt` (full paste-in context: conventions + every component's classes), and `ai-context.json` (machine-readable catalog) — generated from the compiled CSS by `npm run build:ai` (wired into `build:all`), served at `farvist.com/*`, and shipped in the npm package.

## [0.7.0] — 2026-06-25
### Added
- **Accessibility pass** — most ARIA is now applied automatically by `farvist.js`:
  - Forms — `.is-invalid` gets `aria-invalid` and is linked to its `.invalid-feedback` via `aria-describedby`.
  - Toasts — announced via an `aria-live` region; `variant:'danger'` is assertive (`role="alert"`), others polite (`role="status"`).
  - Tooltips — the `data-tooltip` text is exposed to screen readers and shows on keyboard focus.
  - `aria-current` on the active breadcrumb / stepper / pagination item.
  - Progress bars get a fallback accessible name; wide tables and long code blocks become keyboard-scrollable when they overflow.
- **`.skip-link`** utility (hidden until focused) + skip links on every page.
- A documented **Accessibility** section in the docs.
### Changed
- New theme-aware **`--fv-primary-text`** token — a lighter primary for readable text on the dark surface. Plain links, `.btn-link` and `.btn-outline-primary` now use it, fixing WCAG AA contrast. Verified: **0 axe-core violations** across every page in both themes.
- `.chip-close` and `.nav-link` gained `:focus-visible` rings.
### Fixed
- The JS companion is now exposed as `window.Farvist` (with `Farvistrap` kept as an alias) — `Farvist.toast(...)` calls in the demos previously threw a ReferenceError.

## [0.6.0] — 2026-06-25
### Added
- **Mobile navbar**: the navbar collapses to a hamburger below `lg` (`.navbar-toggle` + a `farvist.js` toggle) and expands to the horizontal bar from `lg` up. Esc and tapping a link close it.
- **Fluid typography**: the large type scale (`3xl`/`4xl`/`5xl`, and the headings built on them) now uses `clamp()`, so display text down-scales gracefully on phones.
- `.list-unstyled` / `.list-inline` list utilities.
- A fourth template — a portfolio / personal site (`examples/portfolio.html`) — and a Pro landing page at `/pro/`.
### Changed
- Tabs scroll horizontally on mobile instead of wrapping; the stepper stacks vertically on phones.
- Roomier container gutter on phones (1rem); `.btn-sm` keeps a 44px touch target on coarse pointers; dropdown menus are clamped to the viewport width.
### Fixed
- Eliminated horizontal overflow at mobile widths across the demo, templates, docs, marketing and Pro pages (verified at 375px).

## [0.5.0] — 2026-06-24
### Added
- 9 components: stepper, timeline, segmented control, rating, stat, empty-state, list-group, callout and a styled range input (`.form-range`).
- A third template: a complete SaaS landing page (`examples/saas.html`).
- SEO/AEO layer: `robots.txt`, `sitemap.xml`, `SoftwareApplication` + `FAQPage` JSON-LD, canonical tags, and a custom glass 404 page.

## [0.4.0] — 2026-06-24
### Added
- **Backgrounds library** (free): `.bg-mesh-{aurora|sunset|ocean|nebula}` mesh gradients, `.bg-grid` / `.bg-graph` / `.bg-dots` / `.bg-lines` / `.bg-noise` patterns, `.bg-spotlight[-color]`, `.bg-fade*` masks and `.bg-drift` animation — all token-driven and theme-aware.
- A documentation site at `/docs/`.
### Fixed
- Patterns now use a dedicated `--fv-bg-pattern` ink token so they're visible in the light theme.
- Removed dead `.bg-spotlight-light` / `.bg-spotlight-dark` variants.

## [0.3.0] — 2026-06-24
### Added
- 15 components: modal, dropdown, tabs, accordion, tooltip, toast, progress, spinner, skeleton, switch, avatar, chip, breadcrumb, pagination, table.
- A 35-icon SVG sprite and a ~2.5 KB optional JS companion (`assets/farvist.js`).
- Premade templates: a glass dashboard and a copy-paste block gallery.
### Fixed
- `contrast-color()` now uses true WCAG relative luminance; light-theme contrast overrides for alerts/badges/chips.

## [0.2.0] — 2026-06-24
### Changed
- "Glass edition": dark glassmorphism redesign with a runtime `data-theme="light"` light theme, neon glow, and gradient utilities.

## [0.1.0] — 2026-06-24
### Added
- Initial release: token-driven utilities (`@for`/`@each`), 12-column grid, core components, and the Sass module architecture.
