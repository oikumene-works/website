# Oikumene Works website

**Published on 17 December 2026** · [Suomi](https://oikumene.works/fi/) · [English](https://oikumene.works/en/) · [First release source](https://github.com/oikumene-works/website/tree/bd0974edb778d8701f0ff3691a331f311caad35e)

The general Deep Research Prompt Builder is available in Finnish and English under For Reflection and Research. Each of the two Christian Belief Explorer questions now has its own page and an optional research prompt in Finnish and English. The separate AI reading exercise is on hold. Both About pages link only to Agape at the end of the guiding principles. The website repository is `oikumene-works/website`. The canonical CBE project remains at <https://github.com/oikumene-works/christian-belief-explorer>.

## Accepted site-wide design decisions — 25 November 2026

**Permanent general objective:** “Tehdään nykyinen ratkaisu toimivaksi sitomatta tarpeettomasti tulevia valintoja.” (Make the current solution work without unnecessarily constraining future choices.)

Apply this objective to all website decisions, including technical architecture, content structure, visual identity and publishing practices. Avoid unnecessary lock-in as well as speculative complexity; do not implement future features solely in anticipation of possible needs.

**Third design preview, 28 November 2026:** two initially closed, independently expandable home folders: For Reflection and Research, then Projects (Software; Tools and Solutions). All eight entries are included, with stable existing URLs, separate data and native HTML disclosures. The first release includes About, Agape and the project summaries in both languages. The feedback form is postponed until needed; the verified contact@oikumene.works address is displayed as a mailto link.
## Integrated public information

The website combines the third design with the approved public information. The eight project entries, original routes, approved Finnish principles, A2+ and native folders remain intact. About, Contact, Privacy and Rights and licences are available in both languages, with links in the footer. On 12 December the operator confirmed all eight entries for the first release, including Ewoc, and approved their Finnish and English descriptions. The file-specific MPL-2.0 notice is implemented in the review branch; see [licence scope](LICENSES/README.md). The prepared separate commercial-use permission is presented in both rights pages but applies only to expressly designated material. No editorial works are designated yet.

## Scope

- [Apua kääntämiseen](https://preview-integrated-site-website.oikumene.workers.dev/fi/apua-kaantamiseen/)
  and [Help with translation](https://preview-integrated-site-website.oikumene.workers.dev/en/help-with-translation/)
  offer two tools for making prompts, one to translate a text and one to
  check a translation. Both are available from the home page and from
  Explore Christian Perspectives. Readers can add their own texts now or
  later in a separate AI service. The [example](src/render-translation.mjs)
  uses 1 John 1:2. The check starts with two recipients deliberately
  swapped. Readers can compare the corrected version and change the
  detail of the answer without using AI. The [prompt](src/translation-text.js)
  includes the selected material. The [browser code](src/translation.js)
  keeps entries in the current page and sends nothing. Without JavaScript,
  two basic prompts are available for manual copying. Publishing requires
  a separate decision. CG supplied the Finnish prototype. Codex, an AI
  agent, adapted both tools, translated them into English and tested both
  languages using GPT-6.3 Astra with Max reasoning effort.

  [Translate in Finnish](https://preview-integrated-site-website.oikumene.workers.dev/fi/apua-kaantamiseen/#kaantaminen)
  · [Check in Finnish](https://preview-integrated-site-website.oikumene.workers.dev/fi/apua-kaantamiseen/#tarkistus)
  · [Translate in English](https://preview-integrated-site-website.oikumene.workers.dev/en/help-with-translation/#translate)
  · [Check in English](https://preview-integrated-site-website.oikumene.workers.dev/en/help-with-translation/#check)

- Christian Belief Explorer includes a preview in
  [Finnish](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/tutki-raamatunkohtaa/) and
  [English](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/explore-a-bible-passage/)
  for preparing a Bible study prompt. A reference is enough to start.
  The basic and in-depth views share the reference and core options.
  Only the in-depth view uses its extra settings. The reader chooses what to copy.
  Without JavaScript, the page offers a complete example to adapt by hand.
  This change is for preview. Production requires a separate decision.
- CG supplied the Finnish prototype and the requested refinements.
  Codex, an AI agent, adapted the tool, translated it into English and
  tested both versions using GPT-6.3 Astra with Max reasoning effort.
  The [renderer](src/render-passage.mjs) and [wording](src/passage-text.js)
  supply the interface and prompts. The [reader](src/passage-reader.js)
  uses [local numbering tables](LICENSES/README.md#bible-passage-numbering).
  It checks numbers without identifying verse text across editions.
  The [browser code](src/passage.js) keeps drafts in memory for the
  current page. No study data is sent to a service by the page.

- The Christian Belief Explorer preview adds a separate thought experiment in
  [Finnish](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/enta-jos/)
  and [English](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/what-if/).
  CG prepared the bilingual prototype. Codex, an AI agent, integrated and
  tested the website version using GPT-6.3 Astra with Max reasoning effort.
  Edit the wording in `src/what-if-text.js`. The renderer and browser share
  `src/what-if.js` for the worked example and all 81 combinations. Each
  statement has its own assumption. The research prompt includes the
  assumptions by default. Readers can omit them, request a separate
  comparison with 4′ and add their own question. The page never copies
  its deduction into the prompt. Without JavaScript, the example and
  its prompt remain readable. Changing languages opens a fresh example.
  The maintainer decides separately whether to publish this version on the live site.
- Bilingual static landing, four-folder home, about, Agape, a local research prompt builder, a question index and two question pages in each language, email-only contact, updated privacy, rights and licences, eight detail pages and 404 page.
- Articles and Contributors follow the two original home folders. Edit the paired texts in `src/articles.mjs` and `src/contributors.mjs`. Each entry has a stable key and a slug in each language. An article's `author` points to a contributor key. This supplies the linked byline, the name in both article lists and the matching titles on the profile. See [editorial credits](docs/SITE_INTEGRATION.md#articles-and-contributors--22-december-2026).
- In this preview, the Articles folder links to the full archive and lists the three newest articles. The build groups [Finnish](https://preview-integrated-site-website.oikumene.workers.dev/fi/kirjoitukset/) and [English](https://preview-integrated-site-website.oikumene.workers.dev/en/articles/) entries by year, adding month headings only within years that span multiple publication months. Set `published` once per pair as `YYYY-MM`. Put the newest entry first within its month. The build preserves that order for both languages. Codex implemented and tested the archive for review.
- Independent FI and EN copy in a shared source structure (`src/content.mjs`); see [the review record](docs/SITE_INTEGRATION.md) for editorial decisions. Project metadata and zero/one/many localized actions live in `src/projects.mjs`; the reusable directory and other page renderers live in `src/render.mjs`. The indexes at `/fi/nakemyksia/` and `/en/perspectives/` link to individual questions. Their order, slugs, text, answer-specific comparisons and sources live in `src/perspectives.mjs`. The question pages use native HTML disclosures for the answer choices. The site collects no responses and generates no scores or profiles. Project metadata fields and action links are optional; no compulsory generic action link is rendered.
- The first reflection entry and its existing project page link directly to `/fi/tutkimusohje/` and `/en/research-prompt/`. Edit the general prompt, wording, reasons and defaults in `src/prompt-builder.mjs`. The two pages share `src/render-builder.mjs`, `src/prompt-builder.css` and `src/prompt-builder.js`. Without the script a default prompt remains available to copy by hand. With the script, all reader input and options stay in the current page. Copying and downloading the resulting plain text each require a reader action.
- Edit the Christian perspectives research instructions and shared customisation labels once per language in `src/research-prompts.mjs`. The build inserts the question, all answer options and any conditional follow-up directly from the question data. Readers can add their own request. Each question in `src/perspectives.mjs` can also define optional `researchOptions` with a label, explanation and exact prompt text. A reader's answer to the question never changes the prompt. Explicit research additions appear after the question and can be inspected before copying. The site has no connection to an AI service.
- No feedback form, API, analytics, mail delivery or server-side storage. A same-origin script chooses the language at the root from browser language settings, with English fallback; no language preference is saved. The old preview-only preference is removed on workers.dev where possible. Language links and disclosures work without JavaScript. The individual question pages load a separate local script to keep the active control visible, clear a dependent choice when its parent is deselected and copy the prompt on request. The text remains available for manual copying without JavaScript or clipboard access. The public contact address contact@oikumene.works was verified by the operator on 27 November 2026 (see main-branch docs/LEGAL_AND_COMPLIANCE.md). The separate CBE launch requirement is not changed.
- Preview is the default. Crawlers can fetch pages to read the `noindex, nofollow` directive in the HTML and the indexing restriction in the HTTP response. Anyone with the URL can still read the preview. Never include secrets or real feedback in it.
- The named preview uses `development` mode and links to the published home in the corresponding language. Its `public/` directory is only for preview.
- The [release procedure](docs/RELEASE.md) builds a separate `dist/` directory. Production uses the approved launch wording, allows indexing of normal pages and pins the source and licence links to the full Git commit. The 404 page retains its indexing restriction.

## Search results and language versions

Codex, an AI agent, wrote the search summaries and implemented the language
links and sitemap. The maintainer decides which revision to publish.

- Use the page key or project ID in the Finnish and English `search`
  sections of [the site content](src/content.mjs). Write a short description
  for each new page. A project can use its existing description. Use a
  title override when the heading alone would be ambiguous. This leaves
  article titles, author credits and page headings intact.
- Check the title, description and language links in the page source of
  the development preview. Both versions list their own URL and the other
  language on the live domain. The two home pages and the language selector
  also list the root as `x-default`. The preview keeps its indexing restrictions.
- Run `npm run check:release` on a clean commit. Only the production build
  creates `dist/sitemap.xml` and lists it in `dist/robots.txt`. The sitemap
  follows the indexable pages, including the language selector. The 404
  page is excluded.

## Local development

The [Visual Routines guide](docs/VR_GUIDE.md) uses a reviewed bilingual snapshot from a specific GitHub release. The site build reads it locally from `src/vr-guide.json`. The importer and its tests have separate dependencies.

Use Node.js 24 and Git for release builds and verification. Python 3 is used only for the local preview server.

```sh
npm test
npm run preview
```

Open <http://127.0.0.1:8080/>. Edit the source and run `npm run build` to update the tracked preview in `public/`. The static build uses Node built-ins. The [browser checks](tools/accessibility/README.md) use separate locked development dependencies. Keep credentials outside the repository.

Run `npm run check:release` in a clean checkout to build and test both outputs without deploying. To build just the production directory, run `npm run build:production`. To verify that directory without rebuilding it, run `npm run test:production`. Keep `dist/` out of Git.

## Site-wide visual identity

The selected Oikumene mark is **A2+** (25 November 2026): a cross extending above an open circle, with a small gap below the cross. The compact favicon is an optical variant of the same mark, using heavier strokes and wider gaps to remain legible at 16 px.

The editable single source of truth is `src/brand.mjs`. Change its geometry and colour, or replace the master SVG and set the optional compact override to a new SVG (or `null` to reuse the master). Run `npm run build` or `npm test`. The build regenerates `public/assets/brand-mark.svg`, `public/favicon.svg`, and the logo and favicon references for every page, including both languages, the landing page and the 404 page. Content-based URL revisions update automatically so the browser requests the new images. Do not modify the generated assets or page references individually. The brand is deliberately a shared site component, not language-specific content. The SVG favicon targets modern browsers.

## Cloudflare deployment

The production Worker `website` in the Oikumene account serves the static release at [oikumene.works](https://oikumene.works/). The custom domain is managed in Cloudflare. The default workers.dev address stays disabled. DNS-only Tuta records handle mail separately. Keep Cloudflare Email Routing off.

The working branch is `preview/integrated-site`. The non-main build runs `npm test` followed by `npx --yes cf@1.0.0-rc.2 previews deploy ./public`. The [named preview](https://preview-integrated-site-website.oikumene.workers.dev/) stays publicly readable with `noindex`.

Production is pinned to the approved commit and file digest. Automatic production builds are excluded. Follow [release and rollback](docs/RELEASE.md) for subsequent releases and [the integration record](docs/SITE_INTEGRATION.md) for the latest verification. A change to this branch does not update the published site.

Eligible identified original website technical code is licensed under MPL-2.0. See [the exact file scope and exclusions](LICENSES/README.md) and [the standard licence text](LICENSES/MPL-2.0.txt). The two questions adapt material from [CBE prototypes](https://github.com/oikumene-works/christian-belief-explorer/tree/831901e3c04d8a8d8ccda10fdc6787253fbb43d6/prototypes). The original CBE material retains its CC0 1.0 dedication. For the scope of website-specific text, research prompts and linked sources, see [the review in section 22](docs/LEGAL_AND_COMPLIANCE.md#22-review-of-the-new-tools-and-texts).

Read [LEGAL_AND_COMPLIANCE.md](docs/LEGAL_AND_COMPLIANCE.md) and [SITE_INTEGRATION.md](docs/SITE_INTEGRATION.md) before making changes. The operator approved removal of persistent language preference on 10 December 2026; the updated privacy notices describe browser-language selection and preview-only cleanup. Repeat the deployed browser checks after changes. There is no new tracking or form. Do not treat this preview as a production release.
