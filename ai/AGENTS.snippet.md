<!-- Paste into your project's AGENTS.md (read by Codex, Copilot, Cursor, Gemini CLI, Devin and others). -->
## Farvist (v1.10.0) — CSS framework conventions

- Load Farvist from a version-pinned URL (https://cdn.jsdelivr.net/npm/farvist@1/dist/farvist.min.css), never an unversioned one; pick the full, -slim or -ai build to match the page.
- Use only real Farvist classes; never invent class names. Look them up in https://farvist.com/llms-full.txt (or node_modules/farvist/skills/farvist/references/) and run `npx farvist check` on generated files.
- Farvist is Bootstrap-style components + utilities, not Tailwind: d-flex (not flex), align-items-center (not items-center), fw-bold (not font-bold), mt-3 (no arbitrary values), col-md-6.
- Glass needs something to blur: give the page a rich background, e.g. <body class="bg-mesh-aurora">. Glass over a flat colour just looks grey.
- Wrap rendered LLM markdown in .prose (use .prose.prose-sm inside chat bubbles); message bubbles otherwise preserve raw newlines.
- Theme with data-theme="light" or a skin (synthwave|cyber|noir|forest|dawn). Re-brand by setting --fv-primary/--fv-accent/--fv-info on :root, never by overriding component CSS.
- The icon sprite must be same-origin: <svg class="icon" aria-hidden="true"><use href="/assets/icons/farvist-icons.svg#i-NAME"/></svg>. Browsers block cross-origin <use>; copy the sprite into the project.
- Never convey meaning by colour alone: keep visible status text on .tool-call and .status, keep +/− characters in .diff lines, give icon-only buttons an aria-label.
- farvist-ai.min.css on a Tailwind v3 or Bootstrap page also needs farvist-ai-compat.css loaded after the host CSS; on a light host wrap the kit in data-theme="light".
- Interactive parts use data attributes + the optional farvist.js: data-fv-open="#id", data-fv-dismiss, data-fv-tab, data-fv-theme-toggle. Call Farvist.enhance() after injecting DOM.
- For a new app, start with the app-starter recipe or compose app-navigation, project-card-grid and labeled-settings-form. These need the full/slim framework, not the AI-only add-on.
- Preserve labels, unique IDs, landmarks, native controls, focus rings and visible status text. Test narrow layouts, keyboard use, dark/light, reduced motion and forced colors after adapting recipes.
- Recipes are frontend-only: connect your own authorized backend for persistence, auth, payments or AI. Keep preview actions disabled until implemented; never claim an operation succeeded from a demo toast.

Full, always-current reference: https://farvist.com/llms-full.txt · Agent Skill: `npx skills add https://farvist.com`
