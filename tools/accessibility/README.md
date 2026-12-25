# Accessibility checks (development only)

This is the initial automation-first baseline for the integrated site preview, approved by the operator on 10 December 2026. Target WCAG 2.2 AA; no routine maintainer TalkBack navigation. Do not equate any test pass with conformance.

## Run

From the repository root:

```sh
npm run check:release
npm --prefix tools/accessibility ci --ignore-scripts
cd tools/accessibility
./node_modules/.bin/playwright install --with-deps chromium
npm run test:full
npm run test:full -- --production
```

Use `npm test` at the repository root for preview-only work. The two browser commands above serve `public/` and `dist/` respectively on loopback. Reports go to `results/report.json` and `results/production/report.json`. Both runs use the same locked development dependencies. No browser dependencies or reports are shipped with the site.

The GitHub workflow runs on relevant pushes to main and preview branches; docs-only changes do not trigger it. Compare generated HTML against the previous commit for content-only edits. Run targeted scans and layout checks on the affected pages; fall back to all pages when the previous commit/affected pages are not known, a route is removed, or shared code changes. Shared changes and manually requested pre-release runs include additional narrow scans and text-spacing checks. The workflow_dispatch option becomes available after the workflow is on the default branch. There is no new required status/deployment gate yet. Measure actual overhead before further optimization.

## Evidence and limits

- Discover HTML from the selected directory (including the root and 404). Block external network requests. Scan relevant WCAG-tagged axe rules and record incomplete items for review. Test normal and expanded home states in both languages when in scope.
- Check reflow at 320 CSS px and simulate 200% root text size at desktop width. Also test both 320 and 390 CSS px with 125%, 150% and 200% root text size, expanding the home folders. Full mode adds text-spacing overrides. Report horizontal overflow and simple clipping proxies and capture screenshots of layout failures. These checks do not cover native browser zoom or a complete visual assessment.
- Home keyboard checks cover skip link, focus indication, Enter/Space activation, tab order into nested disclosure, and accessibility snapshots of closed/open states. Real screen reader pronunciation and announcements are unverified. Focus styling and geometry checks are proxies, not proof of meaningful visible focus everywhere.
- Codex added a keyboard route from the home folder to the archive and the article containing “tarpeetonta” or “unnecessary” in its title. It runs in both languages at 320 CSS pixels and 200% root text size with JavaScript off. It checks the exposed links and keyboard navigation. To check the browser's own Find command separately, open the archive, press Ctrl+F, enter the word, close Find and follow the matching link.
- Local HTTP test server serves generated files, not actual Cloudflare headers/TLS, and permits test injection; root scan blocks the language redirect script to inspect the neutral page. Language behaviour has existing unit tests; actual live browser language/storage and production headers need separate verification. No test contacts or third-party sites are used.
- Reports and failure screenshots are stored only under results/ and as short-lived GitHub test artifacts. Inspect violations, incomplete checks, and any unexpected failures before deciding on fixes. A failed setup is not a successful accessibility test.

Both local builds use the same routes. Content-only pushes select affected routes from the tracked preview for both sets of checks. A full run checks the entire selected output. The separate public-preview audit addresses a deployed site and has its own target and indexing assumptions.

## Hosted checks

The [public preview workflow](../../.github/workflows/public-preview-audit.yml) runs on changes to the audit or its workflow on `preview/integrated-site`. It only targets a website preview. It has read access and no deployment step. A concurrent site change can leave the named preview on an earlier build. Confirm the Cloudflare build for the intended content before relying on the result.

To run it locally after the setup above, return to the repository root, run `npm run check:release` on the exact commit, then use

```sh
node tools/accessibility/live-preview-check.mjs https://preview-integrated-site-website.oikumene.workers.dev
```

The preview check compares `public/` with real HTTPS responses. It expects noindex in the header and both noindex and nofollow in the HTML. Reports include public link status, including anonymous checks of the three exact source links from the local production rights pages. Inspect redirects, access restrictions and timeouts separately. An HTTP success alone does not establish that a linked page or fragment has the intended content.

Chromium uses fresh contexts, synthetic input and a substitute clipboard. It checks language navigation, both questions and the builder in each language, including manual text access without JavaScript. It checks for requests during interaction and inspects storage names and cookie metadata. See `results/live-preview.json` and review all flags even if the job succeeds. Browser extensions, other devices and security challenges outside the observed sessions remain untested.

**Only after approved publication**, the separate manual command below checks `dist/` on the approved host. It expects normal pages to allow indexing and the missing-page response to retain noindex. See `results/live-production.json`. This check sends read-only requests and cannot publish or change routing.

```sh
node tools/accessibility/live-preview-check.mjs https://oikumene.works --production
```

## First observed run — 10 December 2026

[Run 48473994028](https://github.com/oikumene-works/website/actions/runs/48473994028) installed the locked dependencies and Chromium successfully, passed the existing build tests, and completed the full browser scan in 34.578 seconds (30 routes, 62 axe scans, 122 layout checks, 0 layout issues, 0 execution errors, 0 incomplete axe findings). The failing result was 58 repeated rule findings of label-content-name-mismatch on the shared language selector across states. The initial visible labels FI/EN were overridden by accessible names Suomi/English. The shared renderer is updated to use FI – Suomi and EN – English accessible names, preserving visible labels and language tags. Added a browser check of the actual accessible names; no rules suppressed. Updated artifact upload from v5 to v6 after checking its Node 24 action manifest. The correction's new CI run must confirm the result. Browser-test success is not a full accessibility assessment. The first run duration supports keeping the current simple targeted/full split without further optimization.

Language behavior update (10 December 2026): persistent preference removed with operator approval. Unit tests check explicit routes, browser-language fallback/order, absence of storage access on ordinary hosts and targeted preview-only cleanup, including blocked storage. Local Chromium checks now exercise root routing, repeat visits, FI/EN links and no-JavaScript navigation. These do not replace actual deployed storage, headers and security checks.
