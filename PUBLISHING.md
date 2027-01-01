# Releasing Farvist

Farvist is already published as [`farvist` on npm](https://www.npmjs.com/package/farvist) and maintained in the public [`FloKuersten/farvist` repository](https://github.com/FloKuersten/farvist). The website is [farvist.com](https://farvist.com). Run the commands below in a repository checkout using PowerShell; they are a checklist for a new release, not an initial repository setup.

## 1. Check the current release

```powershell
git status --short
npm view farvist version dist-tags --json
gh release list --repo FloKuersten/farvist --limit 5
```

Use a new version for each npm release. An already published name and version cannot be overwritten, including a README-only update. Check the diff and keep local infrastructure files and unrelated work out of the release.

Update `CHANGELOG.md` for the new release, then bump the appropriate version without creating a commit or tag yet:

```powershell
npm version patch --no-git-tag-version
```

Use `minor` or `major` when appropriate. This updates `package.json` and `package-lock.json`. Update exact-version install examples to the intended release and keep the CSS and JavaScript examples on the same version.

## 2. Build and validate

Use Node.js 24 to match `.github/workflows/ci.yml`.

```powershell
npm ci
npm run build:all
npm run lint
npm run check:size
npm run check:theming
npm run check:skins
npm run check:sass-api
npm run check:privacy
npm run check:product-claims
npm run check:ai-contrast
npm run check:text-contrast
npm run check:nested-glass
npm run check:forced-colors
npm run check:cdn-pins
npm run check:validator
npm run check:prompt-grow
npm run check:safety
npm run check:release
npm run check:home
npm run check:templates
npm run check:dashboard
npm run check:ai-recipes
npm run check:a11y
```

The accessibility scan starts its own loopback server and audits every URL configured in `.pa11yci.json` with Pa11y and axe. It tests first-party content using the exact built release bytes for the starters' version-pinned CDN assets, so unpublished releases can be checked without changing their URLs or integrity attributes. AdSense initialization is blocked during this local audit; third-party ad creatives and frames are outside its scope. Missing or unexpected release assets fail the audit. After publication, run the live CDN verification described below.

For manual inspection, run `npm run preview`, then check the changed pages at desktop and mobile widths, including light and dark themes, motion preferences and changed interactions. The preview serves tracked public files only; add new public assets to Git before previewing them.

`build:all` produces the CSS builds, AI compatibility CSS, site CSS, catalog, agent references and template starters. Edit site styles in `scss/site/`; `build:site` compiles and prefixes `assets/home.css` and `assets/templates.css`. Site styles and scripts are excluded from the npm package. Edit the maintained demos in `examples/`; `build:templates` generates all ten `templates/starters/*.html` files with exact-version CDN assets, integrity hashes and embedded icons. Review and commit generated changes with their sources. Do not edit generated files by hand. Repeating the build should leave those outputs unchanged.

`check:templates` opens each export as the only file in a clean consumer folder and checks the gallery's source, clipboard and browser downloads. Its default browser fixtures use the exact local release bytes for deterministic CI. For independent CDN verification, run `$env:FARVIST_LIVE_CDN='1'; npm run check:templates` in PowerShell (or `FARVIST_LIVE_CDN=1 npm run check:templates` on Linux). This also downloads the pinned CDN resources and verifies they match the bytes used for the integrity hashes. The accessibility scan includes the ten exported starters.

## 3. Inspect the npm package

```powershell
npm pack --dry-run --ignore-scripts
git diff --check
git diff --stat
git status --short
```

The `files` list in `package.json` controls the package contents. It includes `scss/`, `dist/`, selected `assets/`, the validator CLI in `bin/`, agent skills and rules, and the text/JSON reference files. npm also includes the package metadata, README and MIT license. The website's HTML pages and templates are served from the website and repository, not included as templates in the npm package.

Check that all documented CSS and JavaScript entry points are present, while source maps, `assets/notify.js`, local infrastructure and credentials are absent. `--ignore-scripts` is intentional here: inspect the artifacts that were already built and tested in the previous step.

## 4. Commit, tag and publish

Stage the reviewed release files explicitly, create a release commit, and push the release branch through the repository's normal review process. Commit messages should include an emoji, for example `📦 Release Farvist vX.Y.Z`. Require the [CI workflow](https://github.com/FloKuersten/farvist/actions/workflows/ci.yml) to pass on the commit being released; it also checks that committed build outputs are fresh.

The [publish workflow](.github/workflows/publish.yml) runs when a GitHub release is published: it requires a version tag matching `package.json`, a successful main-branch run of `ci.yml` on the tagged commit, and fresh committed build outputs. It uses Node 24 and npm 11.19.0, disables dependency caching for the release, then packs the verified files and publishes the tarball through npm trusted publishing (OIDC). No long-lived npm token is needed. A manual retry must also target the version tag; branch dispatches are rejected.

After publication, the workflow waits for registry propagation and verifies the downloaded tarball against its pre-publish SHA-512 integrity. It checks that the SLSA provenance names the correct package, repository, workflow, tag and commit, then installs the registry package in a fresh consumer and runs `npm audit signatures` to validate the registry and provenance signatures. An already-published version skips only the upload: its bytes and provenance still have to pass verification. A locally published version without provenance cannot satisfy this gate.

Prepare `release-notes.md` from the reviewed changelog entry, then tag the verified commit and create the release:

```powershell
$releaseVersion = node -p "require('./package.json').version"
git tag "v$releaseVersion"
git push origin "v$releaseVersion"
gh release create "v$releaseVersion" --repo FloKuersten/farvist --verify-tag --title "Farvist v$releaseVersion" --notes-file release-notes.md
gh run watch --repo FloKuersten/farvist
```

Describe the release's actual behavior and validation in the notes. Update the GitHub About description if the product description or component count changed.

### One-time setup: trusted publishing on npm

Inspect existing trust first, using a current npm CLI with Node 24 and the maintainer's npm login. npm requires account 2FA for trust administration:

```powershell
npx --yes --package=npm@12.2.0 npm trust list farvist
npx --yes --package=npm@12.2.0 npm trust github farvist --file=publish.yml --repository=FloKuersten/farvist --allow-publish
```

Create the relationship only if the intended one is absent; inspect any existing configuration before replacing it. The equivalent npm website settings are owner `FloKuersten`, repository `farvist`, workflow filename `publish.yml`, no environment, and **allow direct publishing with `npm publish`**. Stage-only permission cannot run this automatic release workflow. Keep the repository and workflow spelling exact.

A new trusted publisher must complete its first successful publication within two days or npm expires it. Publish a new, validated version through GitHub Actions to activate the relationship and confirm provenance; rerunning an already-published version does not exercise authentication or activate the trust. Never overwrite or unpublish an existing release for this test.

Missing or mismatched trust can return `E404` or `ENEEDAUTH`. A provenance statement appearing in a Sigstore log does not prove npm accepted the package: require the registry and signature checks above. Version 1.8.3 hit this failure because no trusted publisher was configured, then used the documented local fallback.

After the first automated release succeeds, the npm package setting "Require two-factor authentication and disallow tokens" can prevent traditional token-based publishing while retaining OIDC publishing. See the current [npm trusted publishing documentation](https://docs.npmjs.com/trusted-publishers/) and [npm trust command](https://docs.npmjs.com/cli/v12/commands/npm-trust/).

### Fallback: publish locally

Only if the workflow is unavailable: pack the verified commit using `npm pack --ignore-scripts`, inspect the tarball, then publish that exact file with npm 2FA using `npm publish "farvist-$releaseVersion.tgz" --access public`. Confirm `npm view "farvist@$releaseVersion" version dist.integrity --json`. A locally published version carries no build provenance, and the automated provenance gate will fail for that version even though it is installable. Document that limitation in the release notes. Publishing a directory instead runs `prepublishOnly`, which rebuilds files but does not run the other quality gates.

## 5. Verify npm, CDN and website separately

- Confirm the npm `latest` tag points to the intended stable release.
- Confirm provenance: `https://registry.npmjs.org/-/npm/v1/attestations/farvist@X.Y.Z` answers 200 and the npm package page shows the Provenance badge.
- Verify signatures from a fresh registry install with `npm audit signatures` and check the attestation's workflow/tag/commit against the released source.
- Load the exact-version CSS and JavaScript URLs used by the install examples from jsDelivr, and confirm the installed CLI reports the expected version with `npx --yes farvist@X.Y.Z --version`.
- Install the published package into a temporary consumer project and verify the documented imports and Sass customization example.
- Confirm the **Deploy website** workflow succeeds, then check the live homepage, docs and changed templates. A Git push alone does not deploy the website.

## 6. Automatic website delivery

After **Publish to npm** succeeds, [Deploy website](.github/workflows/deploy-website.yml) automatically deploys the same stable release to [farvist.com](https://farvist.com). It runs trusted automation from `main`, accepts only the latest published GitHub release, requires successful publication and main-branch CI on the exact tagged commit, and verifies npm provenance and registry signatures again. Prereleases and failed publication runs do not deploy.

Website-only changes can also be deployed manually from an exact, successfully checked `main` commit without creating another npm version. The workflow still verifies the latest published framework release and its provenance; it records and checks the website commit separately. See the website-only procedure below.

The workflow packages only allowlisted regular Git files from the release commit. It does not run release scripts or consume upstream workflow artifacts. A dedicated SSH key in the `farvist-production` GitHub environment can only submit a website archive or roll back the current deployment. Its server account has no sudo, shell-command, forwarding, nginx-configuration or SSH-key write access. The host key is pinned. Restrict this environment to the `main` branch; keep the private key in `WEBSITE_SSH_KEY` and the host/known-host entry in environment variables `WEBSITE_SSH_HOST` and `WEBSITE_SSH_KNOWN_HOSTS`.

The root-owned receiver is `scripts/deploy/website.py`, installed as `/usr/local/libexec/farvist-website.py`. Its forced command is `/usr/bin/python3 -I /usr/local/libexec/farvist-website.py receive`. The account may write only `/var/www/farvist`, containing immutable release directories and `current`/`previous` links. nginx serves `current`; deployment requires no privileged service reload. The receiver rejects links, traversal, duplicate paths, oversized archives, checksum mismatches and downgrades. It verifies every file before replacing the `current` symlink atomically. Each successful deployment exposes `release.json` with its framework version, website source commit, revision and file hashes. The revision is the deterministic `git rev-list --count` of the source commit from a complete checkout. Updates with the same framework version must increase that revision; same-commit retries preserve their immutable manifest, including legacy manifests without a revision.

After activation, every public file is verified over HTTPS, accounting only for Cloudflare's email-protection rewriting. A failed public check rolls back a newly activated deployment. Evidence is retained in the workflow's `website-verification` artifact. Previous release directories and the original site are retained for operator recovery; monitor disk space and remove only inactive releases when needed.

Keep HTML responses consistent across CDN regions. Cloudflare's automatic Web Analytics can inject a beacon outside the EU, making the public file differ from the released source. The origin's HTTP and HTTPS server blocks must include this HTML location alongside the existing `location /` block:

```nginx
location ~ \.html$ {
    add_header Cache-Control "no-cache, no-transform" always;
    try_files $uri =404;
}
```

The header requires HTML revalidation and prevents intermediary payload transformations, including automatic analytics injection. Directory index requests also use this location. CSS, JavaScript and image caching keep their existing behavior. Back up the nginx configuration, run `nginx -t`, reload nginx, then confirm the header on the homepage, a directory page and `/404.html`. See Cloudflare's [automatic Web Analytics setup](https://developers.cloudflare.com/web-analytics/get-started/#sites-proxied-through-cloudflare) and [origin cache-control documentation](https://developers.cloudflare.com/cache/concepts/cache-control/#other). Keep the public hash checks strict; do not strip unexpected scripts to make a deployment pass.

To retry the latest already-published release without republishing npm:

```powershell
gh workflow run deploy-website.yml --repo FloKuersten/farvist --ref main -f tag=vX.Y.Z
```

If a newer website-only revision of that framework version is already active, a tag retry is refused as a downgrade. Deploy the checked current `main` commit with the procedure below instead. The explicit receiver rollback command remains available for recovery.

### Deploy website-only changes

Keep `package.json` at the currently published framework version. Website-only changes may update pages, templates, site Sass, `assets/home.*`, `assets/templates.*`, `assets/notify.js`, build scripts and development metadata. They may not alter the framework Sass, CSS builds, CLI, other runtime assets or package runtime entry points and dependencies. The workflow compares those files and fields with the latest stable release. Runtime changes need the normal npm release procedure.

Merge the reviewed change into `main` and require `ci.yml` to succeed on that exact commit. Then dispatch with its full SHA and no `tag` input:

```powershell
$websiteCommit = gh api repos/FloKuersten/farvist/branches/main --jq '.commit.sha'
gh workflow run deploy-website.yml --repo FloKuersten/farvist --ref main -f "website_commit=$websiteCommit"
```

The workflow rejects stale branch heads, a checkout that differs from that SHA, failed or unrelated CI, and commits that do not descend from the published release. It verifies npm provenance against the **package release commit**, then deploys and hashes the **website commit**. No publish workflow is triggered. Existing archive allowlists and size limits apply; standalone `.html` starter downloads are supported, while `.zip` files are not currently allowed. Use revisioned filenames or content-hash query strings for changed site-only assets when retaining a framework version, so existing browser caches cannot serve older bytes.

The receiver revision support must be installed once before the first website-only deployment. Using a maintainer's existing privileged server connection (the deployment key cannot do this):

1. Run `python3 scripts/deploy/check_website.py` on Linux from the reviewed checkout; all tests must pass, including atomic activation, legacy retries and rollback.
2. Record the installed receiver's SHA-256 and save a root-owned backup outside the public web root. Copy the exact reviewed `scripts/deploy/website.py` to a temporary server path and verify its SHA-256 against the checkout.
3. Install those verified bytes as a root-owned, mode `0644` temporary file beside `/usr/local/libexec/farvist-website.py`, then rename it atomically over the installed receiver. Preserve the forced command, account restrictions and SSH keys. This update needs no nginx reload and does not activate a website release.
4. Confirm the installed file's hash, owner and permissions, then dispatch the website workflow. Require a successful `website-verification` artifact and check the live templates on desktop and mobile. Public verification failure automatically restores the previous deployment.

`npm run deploy` still refers to the maintainer's git-ignored `deploy.ps1`. Routine releases now use GitHub Actions; keep private infrastructure details out of the repository. Receiver updates require a maintainer to install the reviewed file on the server; the deployment key cannot replace its own restrictions.
