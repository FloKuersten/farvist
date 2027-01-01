# Farvist

[![CI](https://github.com/FloKuersten/farvist/actions/workflows/ci.yml/badge.svg)](https://github.com/FloKuersten/farvist/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/farvist?color=6d4af5)](https://www.npmjs.com/package/farvist)
[![minzipped size](https://img.shields.io/bundlephobia/minzip/farvist?color=22d3ee)](https://bundlephobia.com/package/farvist)
[![license](https://img.shields.io/badge/license-MIT-e879f9)](LICENSE)
![dependencies](https://img.shields.io/badge/dependencies-0-34d399)

A **CSS framework for glass interfaces**: frosted surfaces, neon accents, 42 components and responsive utilities in one stylesheet. Start with a CDN link, use npm with your existing bundler, or customize the Sass tokens.

[Live demo](https://farvist.com) · [Documentation](https://farvist.com/docs/) · [Templates](https://farvist.com/templates/) · [Theme builder](https://farvist.com/themer/) · [Releases](https://github.com/FloKuersten/farvist/releases)

- 🪟 **Glassmorphism** — frosted `backdrop-filter` surfaces, translucent fills, inner highlights and deep shadows on every component.
- 🌈 **Neon & gradients** — gradient buttons, gradient text, and colored glow utilities generated from token maps.
- 🌌 **Background library** — mesh gradients, patterns, spotlights and fade-masks in one class (`.bg-mesh-aurora`, `.bg-grid`, `.bg-spotlight`, `.bg-fade`). A free feature Tailwind and Bootstrap make you hand-roll.
- 🌗 **Dark & light themes** — dark "space" theme by default; flip `data-theme="light"` on `<html>` to retheme at runtime via `--fv-*` custom properties.
- ⚙️ **Auto-generated utilities** — spacing, display, flex, color, glow, gradient, sizing and more, produced by loops instead of hand-writing hundreds of rules.
- 🧩 **42 glass components** — buttons, badges, alerts, cards, forms, navbar, plus modal, dropdown, tabs, accordion, tooltip, toast, progress, spinner, skeleton, switch, avatar, breadcrumb, pagination, table and chips.
- 🎨 **Assets included** — a 55-icon SVG set (`currentColor`-driven), decorative SVGs (mesh, blob, grid, dots, logo) and a 10.3 KB (gzip) optional JS companion for the interactive bits.
- 🖼️ **Ten ready-to-use templates** — preview, inspect/copy the complete source, or download a single HTML starter from the [template gallery](https://farvist.com/templates/), including the [dashboard](https://farvist.com/examples/dashboard.html) and [settings](https://farvist.com/examples/settings.html) app pages. Each export includes embedded icons and exact-version CDN styles/scripts; save it as `index.html` and open it with an internet connection. The forms, chat, trading and other data are demonstrations; connect your own backend. Maintained demos live in `examples/`, with generated exports in `templates/starters/`.
- 📐 **12-column flexbox grid** with responsive columns and offsets.
- 🪶 **~21 KB gzipped** (140 KB minified) — one file, all 42 components; Sass users can build just the partials they need.
- 📦 **Three builds** — `farvist.min.css` (everything, ~21 KB gzip), `farvist-slim.min.css` (no AI kit, ~19 KB), and `farvist-ai.min.css` (~6.7 KB — **only the AI-interface kit**, made to add a chat/agent UI to a site already styled with Tailwind, Bootstrap or custom CSS).
- 🦾 **Modern & accessible** — `@use`/`@forward` modules (no deprecated `@import`), `:focus-visible` rings, `prefers-reduced-motion` support, and a `@supports` fallback for browsers without `backdrop-filter`.

---

## Quick start

### Install from npm

```bash
npm install farvist
```

Import the CSS in your application's entry point. Add the optional JavaScript companion for modals, tabs, toasts and the theme toggle:

```js
import 'farvist/dist/farvist.min.css';
import 'farvist/assets/farvist.js'; // optional — modals, tabs, toasts, theme toggle
```

The stylesheet works with plain HTML and JSX, Vue or Svelte markup. Farvist's JavaScript operates on the DOM; in an application with server rendering, load it on the client and call `Farvist.enhance()` after mounting new interactive markup.

Or pull in the Sass source to theme it from the token maps (with `node_modules` on your Sass load path):

```scss
@use 'farvist/scss/farvist';
```

### Start with one HTML file

Save this as `index.html` and open it in a browser with an internet connection. It includes a mobile menu, theme switch, responsive cards and labeled profile fields. The CSS and companion script use the same exact release; there are no fonts, icons or project files to copy separately.

<!-- app-quickstart:start -->
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My workspace</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/farvist@1.10.0/dist/farvist.min.css">
  <script src="https://cdn.jsdelivr.net/npm/farvist@1.10.0/assets/farvist.js" defer></script>
  <style>
  :root {
    --fv-primary: #2563eb;
    --fv-primary-text: #93c5fd;
    --fv-primary-contrast: #ffffff;
    --fv-accent: #a78bfa;
  }
  [data-theme="light"] { --fv-primary-text: #1d4ed8; }
  @media (forced-colors: active) {
    :focus-visible { outline: 2px solid Highlight; outline-offset: 3px; }
    .card { border: 1px solid CanvasText; }
  }
</style>
  <noscript><style>.navbar-nav { display: flex; } .navbar-toggle, [data-fv-theme-toggle] { display: none; }</style></noscript>
</head>
<body>
<a class="skip-link" href="#app-main">Skip to content</a>
<nav class="navbar" aria-label="Primary">
  <a class="navbar-brand" href="#app-main">Workspace</a>
  <button class="navbar-toggle" type="button" data-fv-nav-toggle
    aria-controls="app-nav" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggle-icon" aria-hidden="true"></span>
  </button>
  <ul class="navbar-nav" id="app-nav" role="list">
    <li><a class="nav-link active" href="#projects" aria-current="location">Projects</a></li>
    <li><a class="nav-link" href="#profile">Profile</a></li>
    <li><button class="btn btn-glass btn-sm" type="button" data-fv-theme-toggle>Toggle light / dark</button></li>
  </ul>
</nav>
<main id="app-main" tabindex="-1" class="container py-5">
  <h1 class="h2 mb-2">Your workspace</h1>
  <p class="text-muted mb-4">A place to plan your next project.</p>
<section id="projects" aria-labelledby="projects-title" class="mb-5">
  <h2 id="projects-title" class="h3 mb-3">Projects</h2>
  <div class="row gy-3">
    <div class="col-12 col-md-6">
      <article class="card h-100" aria-labelledby="project-site-title">
        <div class="card-body">
          <span class="badge badge-soft-success mb-2">In progress</span>
          <h3 id="project-site-title" class="card-title h4">Website refresh</h3>
          <p class="card-text">Review the next iteration with your team.</p>
          <details class="accordion-item">
            <summary>Website next steps</summary>
            <div class="accordion-body">Review navigation, labels and the mobile layout.</div>
          </details>
        </div>
      </article>
    </div>
    <div class="col-12 col-md-6">
      <article class="card h-100" aria-labelledby="project-guide-title">
        <div class="card-body">
          <span class="badge badge-soft-info mb-2">Planning</span>
          <h3 id="project-guide-title" class="card-title h4">Team handbook</h3>
          <p class="card-text">Make everyday decisions easier to find.</p>
          <details class="accordion-item">
            <summary>Handbook next steps</summary>
            <div class="accordion-body">Gather topics and assign a reviewer.</div>
          </details>
        </div>
      </article>
    </div>
  </div>
</section>
<section id="profile" aria-labelledby="profile-title">
  <h2 id="profile-title" class="h3 mb-3">Profile</h2>
  <form class="card" method="post" aria-describedby="profile-note">
    <div class="card-body">
      <p id="profile-note" class="form-text mb-3">Preview only. Saving is unavailable until an application connects this form.</p>
      <div class="row gy-3">
        <div class="col-12 col-md-6">
          <label class="form-label" for="profile-name">Display name</label>
          <input class="form-control" id="profile-name" name="displayName" autocomplete="name" required maxlength="80">
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="profile-email">Email</label>
          <input class="form-control" id="profile-email" name="email" type="email" autocomplete="email" required aria-describedby="profile-email-help">
          <p id="profile-email-help" class="form-text">Use the address for your workspace account.</p>
        </div>
      </div>
      <button class="btn btn-primary mt-3" type="submit" disabled>Save profile (preview)</button>
    </div>
  </form>
</section>
</main>
</body>
</html>
```
<!-- app-quickstart:end -->

The mobile menu and theme switch require the companion script. Cards, labels and native expandable details work without it. Profile saving is disabled: this is a frontend starter, with no account service, database, payments or AI backend. Connect your application's handlers before enabling save. For offline use, copy the stylesheet and script into your project and serve them locally.

An exact CDN version stays on that release; `farvist@1` follows updates within major version 1. Use an exact version when you want to review updates before adopting them. This quickstart is generated from the same `app-starter` recipe that AI builders consume.

### Compose reusable app patterns

Use the [copy-ready app recipes](https://farvist.com/docs/#app-patterns) or read `recipes` in [ai-context.json](ai-context.json). Each new recipe declares its supported builds, JavaScript requirement and application integration work.

| Recipe | Start with |
| --- | --- |
| `app-navigation` | A skip link, named navigation, mobile menu and light/dark toggle |
| `project-card-grid` | Responsive cards, heading structure, visible status and native details |
| `labeled-settings-form` | Visible labels, autocomplete, help text and a disabled preview save |
| `app-theme-tokens` | Runtime brand colors for dark/light and a forced-colors focus outline |
| `app-starter` | The complete page assembled from these four patterns |

Keep the skip-link destination, labels and ARIA references connected when renaming IDs. Preserve focus rings and native controls; verify the result with a keyboard at narrow widths and zoom, in dark/light themes, with reduced motion and forced colors. Farvist's built-in motion rules cover its own effects; custom animations need their own reduced-motion alternative. Check contrast again after changing brand tokens. These patterns help you start; they do not certify an application's accessibility.

Run `npx farvist check index.html` to check class names and supported integration pitfalls. Then test the actual navigation, forms and backend separately.

### Choose your build

Choose one main stylesheet for your page. Shared components use the same class names across builds.

| Your project | Stylesheet | Gzip |
| --- | --- | --- |
| A new site or app using the full framework | `farvist.min.css` — all 42 components, layout, utilities and backgrounds | 21.4 KB |
| A site without chat or agent interfaces | `farvist-slim.min.css` — full framework minus the 11 AI components | 19.3 KB |
| An existing site adding chat or agent interfaces | `farvist-ai.min.css` — AI kit plus supporting buttons, avatars, icons and toasts | 6.7 KB |

Measured from the v1.10.0 files using gzip (1 KB = 1,024 bytes). The optional JavaScript is 10.3 KB gzip and has no runtime dependencies. Run `npm run check:size` in a repository checkout to check the CSS sizes and budgets.

**Adding the AI kit to an existing framework:** keep your host's reset, layout and utilities. The kit assumes `box-sizing: border-box` and a 16px root font size. On a light page, wrap its UI in `data-theme="light"`. Bootstrap and Tailwind v3 also need `farvist-ai-compat.css` (1.2 KB gzip) after the host stylesheet and AI kit; Tailwind v4's layered preflight needs no compat file. [Integration example](https://farvist.com/examples/ai-addon.html).

The full and slim builds default to the **dark glass theme**, including a page background for the glass to blur. Use `data-theme="light"` on `<html>` for the light theme, or start with a [complete template](https://farvist.com/templates/).

### Build from source

Clone the repository to work on Farvist itself. Use Node.js 24, which is the version used by CI; the standalone class-checking CLI supports Node.js 18 or newer.

```bash
git clone https://github.com/FloKuersten/farvist.git
cd farvist
npm ci
npm run build:all
npm run watch      # watch Sass and write expanded CSS
```

| Script              | What it does                                                       |
| ------------------- | ------------------------------------------------------------------ |
| `npm run build`     | Compile expanded `farvist.css`, `farvist-slim.css`, `farvist-ai.css` |
| `npm run build:min` | The same three, minified                                           |
| `npm run build:all` | All builds + autoprefixer + AI compatibility CSS, catalog, Agent Skill, rule files and class manifest |
| `npm run dev`       | Alias for `npm run build:all` |
| `npm run watch`     | Recompile expanded CSS on Sass changes; run `build:all` before committing to refresh every generated file |

---

## Theming

### Dark / light at runtime

The whole system is driven by `--fv-*` CSS custom properties. The default `:root` is the dark theme; a `[data-theme="light"]` block overrides the surface variables. Toggle it with one line of JS:

```js
document.documentElement.setAttribute('data-theme', 'light'); // or remove it for dark
```

Components reference the variables (`--fv-body-bg`, `--fv-glass-bg`, `--fv-glass-border`, `--fv-muted`, …) so they retheme instantly — no recompile.

### Bring your brand — runtime re-branding (v1.3)

Every *derived* color — gradients, neon glows, mesh backdrops, body orbs, button hover/active states, soft tints, focus rings — derives from the `--fv-*` custom properties at runtime via `color-mix()`. Override a handful of variables and the whole framework re-brands, straight off the CDN:

```css
:root {
  --fv-primary: #10b981;   /* your brand */
  --fv-accent:  #a3e635;
  --fv-info:    #2dd4bf;

  /* optional companions when your brand flips brightness: */
  --fv-primary-text: #6ee7b7;      /* readable tint for text/links on the dark surface */
  --fv-primary-contrast: #06281d;  /* text on primary-filled buttons/badges */
}
```

Same for `--fv-success` / `--fv-danger` / `--fv-warning` / `--fv-secondary`, each with an optional `--fv-{color}-contrast`. CI enforces this with a theming gate — no component rule may bake a brand color.

### Skins — prebuilt theme packs (v1.4)

Five named skins ship built-in, each contrast-gated to WCAG AA in CI: `synthwave` · `cyber` · `noir` · `forest` · `dawn` (light).

```html
<html data-theme="synthwave">
```
```js
Farvist.theme('synthwave');   // applies + persists (localStorage); theme('dark') resets
```
```html
<button data-fv-theme-cycle="synthwave,cyber,noir,forest,dawn">Skin</button>
```

Add your own by extending the `$skins` Sass map — or ship a plain-CSS `[data-theme="yourbrand"]` block of `--fv-*` overrides.

### Re-theme at build time

Because everything is a token, you can recolor the whole framework by configuring the module:

```scss
// my-theme.scss
@use 'farvist/scss/farvist' with (
  $primary:    #00e0ff,   // your neon
  $accent:     #ff4dd2,
  $glass-blur: 22px,
  $border-radius: 1rem
);
```

Or edit the maps directly in [`scss/abstracts/_variables.scss`](scss/abstracts/_variables.scss):

```scss
$theme-colors: (primary, secondary, success, danger, warning, info, accent, light, dark);
$spacers:      (0 … 8);                 // drives .m-*/.p-*
$font-sizes:   (xs … 5xl);              // drives .fs-*
$gradients:    (primary, accent, sunset, aurora);   // drives .bg-gradient-*, .btn-gradient-*, .text-gradient-*
$glows:        (primary, accent, info, success, danger, warning);  // drives .glow-*
$grid-breakpoints: (xs:0, sm:576, md:768, lg:992, xl:1200, xxl:1400);
```

Add a key to `$theme-colors` and you instantly get `.btn-*`, `.badge-*`, `.alert-*`, `.text-*`, `.bg-*`, `.border-*` for it — that's the payoff of generating from maps.

**Want it smaller?** Remove a breakpoint from `$grid-breakpoints` or a step from `$spacers` and recompile — the generators emit fewer classes instantly.

---

## How the generators work

This is what the project is really about. Two Sass loops do the heavy lifting.

### `@for` — numeric scales

The 12-column grid and the opacity scale are produced by counting:

```scss
@for $i from 1 through $grid-columns {
  .col-#{$i} {
    flex: 0 0 auto;
    width: math.percentage(math.div($i, $grid-columns));
  }
}
// → .col-1 { width: 8.333% } … .col-12 { width: 100% }
```

### `@each` — walking the token maps

Spacing utilities come from **nested** `@each` loops over breakpoints × properties × scale × sides:

```scss
@each $bp in map.keys($grid-breakpoints) {
  $infix: breakpoint-infix($bp);               // '' , '-sm', '-md', …
  @include media-up($bp) {
    @each $prop, $abbrev in (margin: 'm', padding: 'p') {
      @each $size, $length in $spacers {
        @each $side, $targets in $spacing-sides {
          .#{$abbrev}#{$side}#{$infix}-#{$size} { /* … */ }
        }
      }
    }
  }
}
// → .m-0, .mt-3, .px-4, .py-lg-0, .me-2, … (the full responsive matrix)
```

The glass look itself is a mixin reading runtime variables, so dark/light just works:

```scss
@mixin glass($strong: false) {
  background-color: var(--fv-glass-bg);
  backdrop-filter: blur(var(--fv-glass-blur)) saturate(var(--fv-glass-saturate));
  border: 1px solid var(--fv-glass-border);
  box-shadow: var(--fv-shadow-lg), inset 0 1px 0 rgba(255,255,255,.1);
}
```

---

## Class reference (cheatsheet)

### Glass & effects

| Class | Description |
| --- | --- |
| `.glass`, `.glass-strong` | Frosted surface (light/strong) |
| `.glow`, `.glow-{primary\|accent\|info\|success\|danger\|warning}` | Neon glow shadow |
| `.text-glow` | Neon halo on text |
| `.bg-gradient-{primary\|accent\|sunset\|aurora}` | Gradient fill |
| `.text-gradient`, `.text-gradient-{name}` | Gradient-clipped text |
| `.bg-animated` | Slowly drifting gradient (pair with `.bg-gradient-*`) |
| `.hover-lift`, `.animate-float` | Motion helpers |

### Backgrounds

| Class | Description |
| --- | --- |
| `.bg-mesh-{aurora\|sunset\|ocean\|nebula}` | Multi-orb mesh gradient backdrop |
| `.bg-mesh` | Default mesh (aurora) |
| `.bg-grid`, `.bg-graph`, `.bg-dots`, `.bg-lines`, `.bg-noise` | Theme-aware patterns |
| `.bg-pattern-sm`, `.bg-pattern-lg` | Pattern tile-size modifiers |
| `.bg-spotlight`, `.bg-spotlight-{color}` | Radial glow backdrop |
| `.bg-fade`, `.bg-fade-b`, `.bg-fade-x` | Fade a background to the edges. Uses `mask-image`, which fades children too — put it on a dedicated decorative layer, and best with the transparent patterns (`.bg-grid.bg-fade`) |
| `.bg-drift` | Slowly pan a mesh/gradient (reduced-motion safe) |

Mesh stops come from the `$bg-meshes` map and reference your theme colors, so they restyle with the palette.

### Components

**Buttons** — `.btn` + `.btn-{color}` / `.btn-outline-{color}` / `.btn-gradient-{name}` / `.btn-glass` / `.btn-link` / `.btn-sm` / `.btn-lg` / `.btn-block`

**Badges** — `.badge` + `.badge-{color}` / `.badge-soft-{color}` / `.badge-pill`

**Alerts** — `.alert-{color}` with `.alert-heading` / `.alert-link`

**Cards** — `.card` (`.card-glow`, `.card-solid`, `.card-header/-body/-footer`, `.card-title/-subtitle/-text`, `.card-img-top`)

**Forms** — `.form-label` `.form-control` `.form-select` `.form-text` · `.form-check` (`.form-check-input` `.form-check-label`) · `.input-group` (`.input-group-text`) · validation `.is-valid`/`.is-invalid` + `.valid-feedback`/`.invalid-feedback`

**Nav** — `.navbar` `.navbar-brand` `.navbar-nav` `.nav-link`

**Modal** (native `<dialog>` + JS) — `.modal` (`.modal-header/-title/-body/-footer/-close`)

**Dropdown** (native `<details>`) — `.dropdown` `.dropdown-menu` (`.dropdown-menu-end`) `.dropdown-item` `.dropdown-divider`

**Tabs** (JS) — `.tabs` `.tab` `.tab-panel` (toggle with `data-fv-tab="#panel"`)

**Accordion** (native `<details>`, no JS) — `.accordion-item` `.accordion-body`

**Tooltip** (CSS-only) — `data-tooltip="text"` on any element

**Toast** (JS) — `.toast` `.toast-{color}` (`.toast-title/-message/-close`), spawn via `Farvist.toast()`

**Table** — `.table` `.table-hover` `.table-striped` `.table-responsive`

**Progress** — `.progress` `.progress-bar` `.progress-{color}` `.progress-striped` `.progress-animated`

**Spinner** — `.spinner` `.spinner-{sm|lg|color}` · `.spinner-dots`

**Skeleton** — `.skeleton` `.skeleton-{text|title|avatar|btn}`

**Switch** — `.switch` `.switch-track` `.switch-thumb`

**Avatar** — `.avatar` `.avatar-{sm|lg|xl|color}` · `.avatar-status[-busy|-away]` · `.avatar-group`

**Chip** — `.chip` `.chip-{color}` `.chip-close`

**Breadcrumb / Pagination** — `.breadcrumb` `.breadcrumb-item` · `.pagination` `.page-item` `.page-link`

**Stepper** — `.stepper` `.step` (`.is-active` / `.is-done`) `.step-dot` `.step-label`

**Timeline** — `.timeline` `.timeline-item` (`.timeline-{color}`) `.timeline-marker` `.timeline-content`

**Segmented** (radio, no JS) — `.segmented` + `input`/`label` pairs · **Rating** — `.rating` (+ `.rating-empty`)

**Stat** — `.stat-value` `.stat-label` `.stat-trend` (`-up`/`-down`) · **Range** — `.form-range`

**Empty state** — `.empty-state` `.empty-state-icon/-title/-text` · **List group** — `.list-group` `.list-group-item`

**Callout** — `.callout` `.callout-{color}` `.callout-title`

**Chat (AI)** — `.chat` `.message` (`.message-out`) `.message-body` `.message-bubble` `.message-meta` `.message-actions` · `.typing` · `.streaming` (live caret) · citations: `.cite` + `.sources`

**Prompt composer (AI)** — `.prompt` `.prompt-field` (auto-sizing) `.prompt-actions` `.prompt-meta` · **Agent status** — `.status` `.status-{online|busy|idle|error}`

**Prose (AI)** — `.prose` / `.prose-sm`: wrap **rendered LLM markdown** so headings, lists, bare tables and images read at content scale (bubbles preserve raw newlines otherwise)

**Tool call (AI)** — `.tool-call` (`.tool-call-{running|done|error}`) `.tool-call-header/-name/-status/-args/-result` · **Reasoning** — `.reasoning` on native `<details>` (`.reasoning-summary` `.reasoning-body`)

**Command palette (⌘K)** — `.command` (native `<dialog>`) `.command-search/-input/-list/-group/-item/-empty/-hint`; open via `data-fv-open` / ⌘K / `Farvist.command()`, `data-fv-command` on each item navigates or fires an `fv:command` event

**Diff (AI)** — `.diff` `.diff-header` (`.diff-stat/-add/-del`) `.diff-body` `.diff-line` (`.diff-add` `.diff-del` `.diff-hunk`) — the +/− characters stay in the content, never colour alone

**Suggestions (AI)** — `.suggestions` > `.suggestion` prompt-starter chips · **Attachment (AI)** — `.attachment` `.attachment-name/-meta/-remove` file pills for the composer

**Named code blocks** — hand-authored `.snippet-wrap` > `.snippet-header` (`.snippet-title` + `.snippet-lang`) + `pre.snippet` — the filename bar for AI-generated files (copy button still auto-added)

Theme colors: `primary · secondary · success · danger · warning · info · accent · light · dark`.

### Icons, assets & JavaScript

A 55-icon SVG sprite ships in `assets/icons/`. Icons inherit `currentColor`, so they take the text color (and any `.text-glow`):

```html
<svg class="icon"><use href="assets/icons/farvist-icons.svg#i-bell"/></svg>
<svg class="icon icon-lg text-accent"><use href="assets/icons/farvist-icons.svg#i-star"/></svg>
```

Sizes: `.icon` (1em) · `.icon-sm` · `.icon-lg` · `.icon-xl`.

> **Copy the sprite to your own site.** That `href` is same-origin: browsers refuse to resolve `<use>` against another domain, so pointing it at a CDN silently renders nothing (measured: 0×0 box). If you loaded the CSS from a CDN, copy `assets/icons/farvist-icons.svg` into your own project and point the `href` at it there — or inline the sprite once at the top of the page.
 Decorative SVGs (`logo.svg`, `patterns/mesh.svg`, `blob.svg`, `grid.svg`, `dots.svg`) live in `assets/`, and theme-aware CSS patterns are built in: `.bg-grid` `.bg-dots` `.bg-noise`.

The optional **10.3 KB gzip** companion powers the interactive components — drop it in with `defer`:

```html
<script src="assets/farvist.js" defer></script>
```

It wires modals (`data-fv-open="#id"` / `data-fv-dismiss`), tabs (`data-fv-tab`), theme toggling (`data-fv-theme-toggle`), dropdown outside-click close, and toasts:

```js
Farvist.toast({ title: 'Saved', message: 'All good.', variant: 'success', timeout: 4000 });
await Farvist.copy('text');              // true only when copying succeeds
Farvist.theme('synthwave');              // apply + persist a skin
Farvist.command('#cmd');                 // open a command palette
await Farvist.stream(el, 'streamed…');   // type text with the caret (reduced-motion safe)
Farvist.enhance();                       // re-wire ARIA after injecting DOM
```

Everything else (accordion, dropdown, tooltip, switch, progress…) is pure CSS and needs no JS.

Command items with `aria-disabled="true"`, `disabled`, `hidden`, or an inert ancestor cannot activate by mouse or keyboard. This is a UI guard; applications must still authorize actions in their own handlers and backend. Clipboard failures return `false` and display failure feedback rather than claiming the text was copied.

### Layout

`.container` / `.container-fluid` · `.row` · `.col`, `.col-auto`, `.col-{1–12}`, `.col-{sm…xxl}-{1–12}` · `.offset-{0–11}` · `.g-* .gx-* .gy-*`

### Spacing — `{property}{sides}{-breakpoint}-{size}`

`m` = margin, `p` = padding · sides `t e b s x y` (or blank for all) · size `0–8` · optional `-sm…-xxl` · negatives `m-n3` · centering `mx-auto`

```
.mt-3   .px-4   .p-0   .m-md-5   .py-lg-0   .mx-auto   .mb-n2
```

### Display, flex, type, color, borders, sizing, position

`.d-{none|block|flex|grid|…}` (responsive) · `.flex-{row|column|wrap}` `.justify-content-*` `.align-items-*` `.gap-*` · `.h1`–`.h6` (heading scale on any element) `.fs-{xs…5xl}` `.fw-{light…black}` `.text-{start|center|end}` `.text-truncate` · `.text-{color|muted|body}` `.bg-{color|surface}` `.border-{color}` · `.border` `.rounded-{sm…2xl|pill|circle}` `.shadow-{sm…xl}` · `.w-{25…100}` `.vh-100` · `.position-*` `.sticky-top` `.fixed-top` `.z-*` `.opacity-{0…100}`

---

## For AI assistants

Farvist is built so AI coding agents generate correct markup. The Agent Skill, the rule files, the validator's class manifest, `llms-full.txt` and `ai-context.json` are generated from the compiled CSS on every build (`npm run build:all`), so they can't drift from the release (`llms.txt` is the hand-written index):

**1. Install the Agent Skill** — for Claude Code, Cursor, GitHub Copilot, Codex, Gemini CLI and other [Agent Skills](https://agentskills.io) clients:

```bash
npx skills add FloKuersten/farvist
```

It loads a short rule set (the mistakes agents actually make: Tailwind idioms, invented class names, cross-origin icon sprites…) and pulls component, theming and recipe references from [`skills/farvist/`](skills/farvist) only when needed.

**2. Validate what the agent wrote:**

```bash
npx farvist check index.html src/
```

It reports unknown or misspelled classes with a suggestion (`flex` → `d-flex`, `btn-glas` → `btn-glass`), classes missing from the page's build (the AI kit on a `farvist-slim` page), icon sprites loaded cross-origin, unpinned or `@latest` CDN URLs, and `farvist-ai` on a Bootstrap page without the compat file. `--json` for agents; exit code 1 on errors. Your own classes aren't flagged: `<style>` blocks and stylesheets a page links or imports by relative path are read automatically, and `--css src/styles.css` adds CSS that arrives another way (a bundle, a global file). On a `farvist-ai` page only the kit's class families are checked, so the host's Bootstrap or Tailwind classes are left alone. It checks class names and those pitfalls only, not visual design or full accessibility.

The validator exits with `0` for a complete scan without errors, `1` for markup errors, and `2` for invalid arguments or an incomplete scan. Empty scans and unreadable inputs cannot pass; JSON output includes `summary.complete`. Each markup or CSS input is limited to 5 MB. Automatically discovered stylesheets must use relative paths; missing generated stylesheets remain optional. This is a markup check, not a sandbox for untrusted repositories.

See the [validation report](docs/VALIDATION.md) for the tested scope and remaining dependency advisories.

**3. Project rules and raw context:**

- [`ai/farvist.mdc`](ai/farvist.mdc) (Cursor `.cursor/rules/`) · [`ai/farvist.instructions.md`](ai/farvist.instructions.md) (Copilot `.github/instructions/`) · [`ai/AGENTS.snippet.md`](ai/AGENTS.snippet.md) (paste into `AGENTS.md`).
- [`llms-full.txt`](https://farvist.com/llms-full.txt) — every convention, component, icon and copy-paste recipe in one file. [`ai-context.json`](https://farvist.com/ai-context.json) — the same as JSON. [`llms.txt`](https://farvist.com/llms.txt) — the concise index.
- MCP docs server: [gitmcp.io/FloKuersten/farvist](https://gitmcp.io/FloKuersten/farvist). The repo also ships a [`context7.json`](context7.json).
- [`farvist.cursorrules`](https://farvist.com/farvist.cursorrules) — the legacy single-file format.

`robots.txt` welcomes the AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) and every page links `/llms.txt`.

## Project structure

```
scss/
├── farvist.scss               # entry point — @use's every layer in cascade order
├── abstracts/               # no CSS output — tokens + tools
│   ├── _variables.scss      #   design tokens incl. glass/glow/gradient maps
│   ├── _functions.scss      #   color(), spacer(), breakpoint helpers, YIQ contrast
│   ├── _mixins.scss         #   media-up(), glass(), button-variant(), visually-hidden()
│   └── _index.scss          #   @forward barrel  →  @use '../abstracts' as *
├── base/                    # reset, :root vars + dark/light themes, typography
├── layout/                  # container + 12-col flexbox grid
├── components/              # 42 partials: buttons … modal, dropdown, tabs, toast, …
└── utilities/               # generated helper classes
    ├── _spacing.scss        #   the nested-@each spacing matrix
    ├── _utilities.scss      #   display, flex, text, color, border, sizing, …
    ├── _effects.scss        #   glass, glow, gradient, motion + @supports
    └── _backgrounds.scss    #   mesh gradients, patterns, spotlights, fade-masks
assets/
├── farvist.js            # 10.3 KB optional companion (modal, tabs, toast, theme)
├── logo.svg                 # wordmark + gradient mark
├── icons/farvist-icons.svg   # 55-icon sprite (currentColor)
└── patterns/                # mesh, blob, grid, dots decorative SVGs
examples/
├── dashboard.html           # full glass dashboard template
└── blocks.html              # copy-paste sections (hero, pricing, auth, …)
dist/                        # compiled output (committed for convenience)
index.html                   # live demo with a dark/light toggle
```

The architecture follows the **7-1 pattern** and Sass's modern module system: each partial pulls in what it needs with `@use '../abstracts' as *;`.

---

## Browser support

The configured browser targets are **Chrome/Edge 111+, Safari/iOS Safari 16.4+ and Firefox 113+**, as listed in `package.json`. The shipped `dist/*.css` files are processed with PostCSS and Autoprefixer for those targets.

Farvist requires CSS cascade layers (`@layer`) and `color-mix()` for its styling and theme colors. Browsers without those features are outside the supported baseline; Autoprefixer does not polyfill them. There is an opaque-surface fallback when `backdrop-filter` is unavailable. The optional JavaScript companion supplies prompt auto-sizing where native `field-sizing: content` is unavailable.

Building from the SCSS source? Run Autoprefixer on your output, or use the prebuilt `dist/` files.

## Security

Found a vulnerability? Please report it privately — see [SECURITY.md](SECURITY.md). The published package has no runtime dependencies and `farvist.js` has no HTML sinks, so it runs under a strict CSP.

## License

MIT — use it in personal or commercial projects. Include the copyright and permission notices in all copies or substantial portions of the software; visible credit in your interface is not required. See [LICENSE](LICENSE).
