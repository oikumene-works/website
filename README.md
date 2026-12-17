# Oikumene Works website — technical scaffold 0.1.0

**Pre-launch preview, 17 December 2026.** The general Deep Research Prompt Builder is available in Finnish and English under For Reflection and Research. Each of the two Christian Belief Explorer questions now has its own page and an optional research prompt in Finnish and English. The separate AI reading exercise is on hold. Both About pages link only to Agape at the end of the guiding principles. The website repository is `oikumene-works/website`. The canonical CBE project remains at <https://github.com/oikumene-works/christian-belief-explorer>.

## Accepted site-wide design decisions — 25 November 2026

**Permanent general objective:** “Tehdään nykyinen ratkaisu toimivaksi sitomatta tarpeettomasti tulevia valintoja.” (Make the current solution work without unnecessarily constraining future choices.)

Apply this objective to all website decisions, including technical architecture, content structure, visual identity and publishing practices. Avoid unnecessary lock-in as well as speculative complexity; do not implement future features solely in anticipation of possible needs.

**Third design preview, 28 November 2026:** two initially closed, independently expandable home folders: For Reflection and Research, then Projects (Software; Tools and Solutions). All eight entries are included, with stable existing URLs, separate data and native HTML disclosures. The revised Finnish About text and Agape page are included; their English translations and the project summaries are editorial drafts. The feedback form is postponed until needed; the verified contact@oikumene.works address is displayed as a mailto link. No production or DNS changes.
## Integrated public-information preview — 10 December 2026

The third design preview and legal-information draft are integrated in this review branch. The eight project entries, original routes, approved Finnish principles, A2+ and native folders remain intact. About, Contact, Privacy and Rights and licences are available in both languages, with links in the footer. On 12 December the operator confirmed all eight entries for the first release, including Ewoc, and approved their Finnish and English descriptions. The file-specific MPL-2.0 notice is implemented in the review branch; see [licence scope](LICENSES/README.md). The prepared separate commercial-use permission is presented in both rights pages but applies only to expressly designated material. No editorial works are designated yet.

## Scope

- Bilingual static landing, two-folder home, about, Agape, a local research prompt builder, a question index and two question pages in each language, email-only contact, updated privacy, rights and licences, eight detail pages and 404 page.
- Independent FI and EN copy in a shared source structure (`src/content.mjs`); see [the review record](docs/SITE_INTEGRATION.md) for editorial decisions. Project metadata and zero/one/many localized actions live in `src/projects.mjs`; the reusable directory and other page renderers live in `src/render.mjs`. The indexes at `/fi/nakemyksia/` and `/en/perspectives/` link to individual questions. Their order, slugs, text, answer-specific comparisons and sources live in `src/perspectives.mjs`. The question pages use native HTML disclosures for the answer choices. The site collects no responses and generates no scores or profiles. Project metadata fields and action links are optional; no compulsory generic action link is rendered.
- The first reflection entry and its existing project page link directly to `/fi/tutkimusohje/` and `/en/research-prompt/`. Edit the general prompt, wording, reasons and defaults in `src/prompt-builder.mjs`. The two pages share `src/render-builder.mjs`, `src/prompt-builder.css` and `src/prompt-builder.js`. Without the script a default prompt remains available to copy by hand. With the script, all reader input and options stay in the current page. Copying and downloading the resulting plain text each require a reader action.
- Edit the Christian perspectives research instructions and shared customisation labels once per language in `src/research-prompts.mjs`. The build inserts the question, all answer options and any conditional follow-up directly from the question data. Readers can add their own request. Each question in `src/perspectives.mjs` can also define optional `researchOptions` with a label, explanation and exact prompt text. A reader's answer to the question never changes the prompt. Explicit research additions appear after the question and can be inspected before copying. The site has no connection to an AI service.
- No feedback form, API, analytics, mail delivery or server-side storage. A same-origin script chooses the language at the root from browser language settings, with English fallback; no language preference is saved. The old preview-only preference is removed on workers.dev where possible. Language links and disclosures work without JavaScript. The individual question pages load a separate local script to keep the active control visible, clear a dependent choice when its parent is deselected and copy the prompt on request. The text remains available for manual copying without JavaScript or clipboard access. The public contact address contact@oikumene.works was verified by the operator on 27 November 2026 (see main-branch docs/LEGAL_AND_COMPLIANCE.md). The separate CBE launch requirement is not changed.
- Preview is the default. Crawlers can fetch pages to read the `noindex, nofollow` directive in the HTML and the indexing restriction in the HTTP response. Anyone with the URL can still read the preview. Never include secrets or real feedback in it.
- Keep the existing named preview after launch. The `previewMode` in `src/render.mjs` stays `prelaunch` until the published Finnish and English home pages are live. Then change it to `development` on the preview branch and rebuild. This replaces the design notice with a link to the published home page in the corresponding language.
- The separate renderer option `{mode:'production'}` omits the banner and allows indexing of normal pages. Tests exercise it in memory. The existing build still writes only preview files to `public/`. Production wording, source links and release authorization are separate steps.

## Local development

Requires Node.js 22.18+ for the planned Cloudflare CLI integration; the plain static build and tests use Node built-ins and were tested with Node.js 22.16.0. Python 3 is used only for the local preview server.

```sh
npm test
npm run preview
```

Open <http://127.0.0.1:8080/>. Generated files are committed in `public/` for inspection and reproducible first deployment. Edit the source, not generated HTML, then run `npm run build`. No npm dependencies are required for the static build. Optional development-only browser accessibility checks have their own locked dependencies; see [accessibility checks](tools/accessibility/README.md). Do not put credentials in the repository.

## Site-wide visual identity

The selected Oikumene mark is **A2+** (25 November 2026): a cross extending above an open circle, with a small gap below the cross. The compact favicon is an optical variant of the same mark, using heavier strokes and wider gaps to remain legible at 16 px.

The editable single source of truth is `src/brand.mjs`. Change its geometry and colour, or replace the master SVG and set the optional compact override to a new SVG (or `null` to reuse the master). Run `npm run build` or `npm test`. The build regenerates `public/assets/brand-mark.svg`, `public/favicon.svg`, and the logo and favicon references for every page, including both languages, the landing page and the 404 page. Content-based URL revisions update automatically so the browser requests the new images. Do not modify the generated assets or page references individually. The brand is deliberately a shared site component, not language-specific content. The SVG favicon targets modern browsers.

## Cloudflare deployment (technical preview only)

The selected platform is **Cloudflare Workers + Static Assets**, in the separate **Oikumene** account. The source is this repository. `cloudflare.config.ts` explicitly names the Worker `website`, disables the retired default workers.dev host and retains Preview URLs, and configures static HTML routing and custom 404 handling. No custom domain or server-side bindings are configured.

Initial Workers Builds settings (repository root, main branch):

- Project name: `website`
- Build command: `npm test` (builds the static site and runs its tests)
- Deploy command: `npx --yes cf@1.0.0-rc.2 deploy ./public`
- Preview command: `npx --yes cf@1.0.0-rc.2 previews deploy ./public`

The pinned Cloudflare CLI release candidate supports direct deployment of an already built directory as an assets-only Worker. See [Cloudflare CLI documentation](https://developers.cloudflare.com/cf/projects/) and [programmatic configuration](https://developers.cloudflare.com/cf/projects/cloudflare-config/). The initial deployment must target the Oikumene account and workers.dev only. The CLI configuration has been prepared, but its actual cloud build, deployment, HTTP routing, and headers have not yet been verified. The preview is publicly reachable if deployed, not private; retain noindex and nofollow.

Do not add a second CLI configuration in parallel. Keep the DNS zone pending until the migration checks are complete. Do not modify Dynadot nameservers or Tuta DNS as part of this deployment. Do not enable Cloudflare Email Routing.

## Launch gates

- Editorial review of both languages and actual project scope.
- Verified feedback email recipient, delivery and mailto link, updated privacy notice; no feedback API required for the website's first launch.
- Verified preview deployment, headers and link tests, accessibility testing and complete privacy information.
- Authoritative DNS comparison and controlled nameserver migration; incoming and outgoing Tuta mail tests.
- Production release explicitly gated after these checks.

Eligible identified original website technical code is licensed under MPL-2.0; see [the exact file scope and exclusions](LICENSES/README.md) and [the standard licence text](LICENSES/MPL-2.0.txt). General editorial reuse terms are separate and do not alter existing project licences. The separate CBE project's original material is CC0 1.0 as documented in that repository; no third-party material or original pilot source has been copied here.

Read [LEGAL_AND_COMPLIANCE.md](docs/LEGAL_AND_COMPLIANCE.md) and [SITE_INTEGRATION.md](docs/SITE_INTEGRATION.md) before launch. The operator approved removal of persistent language preference on 10 December 2026; the updated privacy notices describe browser-language selection and preview-only cleanup. Confirm actual deployed behavior and security-related cookies before release. There is no new tracking or form. Do not treat this preview as a production release.
