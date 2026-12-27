# Oikumene website integration

**Current status** · [Live in Finnish](https://oikumene.works/fi/) and [English](https://oikumene.works/en/). See [latest publication](#search-metadata-and-sitemap--27-december-2026), [first publication](#first-publication--17-december-2026) and [release and rollback](RELEASE.md). Earlier entries describe their state at the time.

## Integrated website preview — 2026-12-10

Scope: step 1, combine the latest website design and prepared public-information pages. Based on design v3 5caa8a1512c7d007d2459937fa29be4a8a37cf91 and legal draft 31df843e92a2aaaec14bb45b64de54cefdb18914, preserving the legal record from main 9ba18089490829d61d1b44bb5a6c09d75cfbef51. This is a separate preview branch; no production cutover, DNS change or new licence grant. Preserve existing project licences.

- Keep native closed-by-default folders, eight entries, stable routes, A2+ and accepted About principles/reference. English translations and project summaries remain drafts. Ewoc remains listed pending an explicit scope decision.
- Add the agreed AI explanation, material-correction policy, accessibility aim and maintainer identity to About; integrate Contact, Privacy and Rights in both languages. Contact remains email-only. Footer links to the four information pages; existing about/contact header navigation remains. Landing and 404 have bilingual privacy links.
- Privacy notice corrected to describe the actual v3 language preference (one explicit fi/en localStorage value, no fixed expiry, no separate transmission or tracking). The earlier browser observation concerned the script-free scaffold and must not be used as evidence for this version. No change to existing language storage or script behaviour. Assess persistence under section 205 and [Traficom's guidance](https://www.kyberturvallisuuskeskus.fi/fi/viestintaverkkojen-ja-palveluiden-saantely/evasteiden-kaytto-verkkosivustoilla-ja-sovelluksissa) before launch; determine whether a shorter lifetime or expressly requested remembering control is warranted. No blanket cookie exemption asserted.
- Rights page remains explanatory. MPL-2.0 file notices and the supplementary editorial permission are a separate step, requiring provenance and explicit scope; the operative draft remains in main's legal record. Tuta's Article 28 issue, Cloudflare account-specific arrangements, final mark checks and applicable publication duties remain unresolved.
- Generated 30 HTML pages from the integrated pure renderer; verified 474 local href/src occurrences, one H1, noindex, no forms/extra scripts, four footer links on localized routes, language pairs and original directory/about invariants in the tool's JS isolate. Full Node tests are updated but have not yet been executed locally (GitHub DNS blocked in local environment). Cloudflare branch preview build uses npm test; check logs for this exact revision, and separately verify live output and browser behavior. Accessibility automation and assistive-technology coverage are not implemented by this integration.

Next: validate preview, review remaining editorial copy, add accessibility automation, implement scoped licensing and resolve open launch blockers. Keep agreed production gate and noindex. No other projects changed.

## Language choice — approved 10 December 2026

The operator approved removing persistent language choice after the section 18 legal review on main (54429d130702deb7bd2c114d3dee6291e26f3b5f). The root uses the browser language order with English fallback; explicit FI/EN URLs remain authoritative, and links work without JavaScript. No saved choice is read or written. Only the obsolete key is removed where possible on workers.dev preview origins; other storage is untouched, and normal custom-domain visits do not access localStorage for language selection. Both privacy notices and unit/browser tests have been updated together. The test runner checks repeat visits, language switching, explicit paths and a no-JavaScript context. Preview cleanup is covered in the isolated unit test; actual preview/production behavior and headers remain to be checked. No DNS, deployment settings, production release or other project changes. Historical statements above describe the earlier version.

## Technical closeout — 10 December 2026

- Browser tests for 8f9c5620459b678d2819adf08e85cfd17d4e955f completed successfully: GitHub run 48493720429, 30 routes, 62 axe scans, 122 layout checks, 31.35 s, zero violations, incomplete items, layout issues, execution errors or GitHub warnings. The corresponding Cloudflare build a32572a7-9f48-44fc-ab84-99d6f80a6b17 succeeded; deployment 1beaa427-6ef3-4b42-b8ce-5b2dfd80602d is the fixed live target for the first public-preview audit. No page/asset bytes are changed by the present commit.
- The obsolete main Worker default workers.dev route returned 404 after disabling it (preview URLs retained); main configuration now sets workersDev false. Deleted five obsolete Cloudflare named previews (legal-public-information, preview/structure-v3, preview/structure-v2, preview/home-directory and brand/a2plus). Readback showed only preview/integrated-site; all GitHub source branches/PR history remain. Do not equate this with proof that every historical immutable version URL is inaccessible; review the preview exposure at final custom-domain release. No DNS or mail changes.
- Merge latest main 16fc5d1bf2f0d4963beb6c341dc5d6e78ad9d59c into this draft review branch, retaining the integrated renderer, generated site and new code. Main has only the updated legal record and workers.dev flag since the original integration parent. The full current legal record is carried over unchanged.
- A separate development-only public preview audit checks HTTP responses and deployed bytes, actual Chromium navigation/storage and outgoing links. It initially checks the fixed deployment named above and is triggered only by changes to its own script/workflow; later it can be manually dispatched with the actual origin when available on main. This is not a continuous external monitor, and reachability does not establish linked content's legal rights or accuracy. First run pending. Preserve normal accessibility CI; neither this test nor the prior local tests are a formal WCAG conformance claim.
- Final production preparation still requires explicit operator release decision, final locale/content review, handling remaining focused trademark/name checks, current source links suitable for production, final privacy wording without preview qualifiers, actual final-domain data flows/TLS, DNS and mail checks. No editorial grants or existing project licences changed.

## Technical closeout results — 10 December 2026

**Review candidate, not release authorization.** Current tested revision afe671846f2c4210d591a13c393e288574e5e6d1; active URL https://preview-integrated-site-website.oikumene.workers.dev/fi/. The candidate's generated site bytes are unchanged since 8f9c5620459b678d2819adf08e85cfd17d4e955f (the approved no-persistent-language revision). Latest preview Cloudflare build 11136852-4672-4fcf-95e8-94ca2e4c042e succeeded; source comparison confirms the subsequent changes were configuration, test and documentation only.

- Public HTTPS audit [48495917598](https://github.com/oikumene-works/website/actions/runs/48495917598), testing the fixed deployment https://1beaa427-website.oikumene.workers.dev, succeeded: 30/30 HTML routes (including actual missing-path 404) and 5/5 other assets matched the expected bytes; 26/26 unique external HTTP(S) links returned successful status; all four fresh Chromium configurations passed (en-GB, fi-FI, de-DE fallback, FI with JavaScript disabled). This checks reachability, not the content or legal status of linked resources.
- Actual HTML responses had the expected CSP (including no form submission, no framing and only same-origin scripts), no-referrer, nosniff, DENY and permissions restrictions. The initial audit [48495565090](https://github.com/oikumene-works/website/actions/runs/48495565090) failed only its redundant nofollow HTTP-header expectation. Downloaded its JSON artifact and verified all 30 responses had X-Robots-Tag: noindex. Cloudflare explicitly documents this automatic header for workers.dev previews (https://developers.cloudflare.com/workers/previews/custom-domains/). Both noindex and nofollow remain in HTML; robots.txt was byte-identical. Corrected the preview-specific test to require noindex in the HTTP response and both in the HTML, without weakening security checks. The corrected run had zero errors and review items. The current audit is a pre-release test; adjust indexing assertions when the operator explicitly decides on public indexing.
- The first audit recorded no Set-Cookie names on the tested responses and no local/session storage keys, IndexedDB databases, caches or cookies in the normal-use browser snapshots. No external request origins were observed during the tested navigation. Legacy key cleanup was verified with synthetic keys; no saved preference was used, and unrelated keys were retained. No actual visitor data or cookie values collected. Final domain and security challenge behaviour remain to be checked; these observations do not prove zero Cloudflare data processing.
- Full accessibility CI [48495917600](https://github.com/oikumene-works/website/actions/runs/48495917600) succeeded: 30 routes, 62 axe scans, 122 layout checks, 37.166 s, zero violations, incomplete items, layout issues, execution errors or GitHub warnings. No full WCAG/assistive-technology conformance claim; further human/content review still appropriate.
- Retired default workers.dev route and five named obsolete previews verified after subsequent deployment: Cloudflare reports workers.dev disabled, preview URLs enabled, only preview/integrated-site in named preview inventory; actual retired URLs returned HTTP 404. GitHub history and branches retained. Historical immutable version/deployment URLs not exhaustively verified; decide preview exposure at final launch. Custom zone remains pending. No changes to DNS, mail or custom domain.
- Attempted to exclude docs-only changes from Cloudflare builds using read-only trigger lookup before changing settings; both trigger lookups returned 404 despite earlier historical build metadata. No changes made to trigger settings. Defer this optimization; no need to delay launch for it.

Remaining decision/review: operator's content/scope review of both language versions; confirm standard self-serve Cloudflare terms if no override, and decide proportionate residual name/mark risk (EU trademark and figurative checks and association names remain incomplete despite previous search attempts; no concrete conflict identified). Do not obtain new paid registry/API services merely for this review. Prepare stable source links, final privacy wording and agreed indexing/preview policy for production; plan and verify DNS/TLS/mail and final-domain behavior, then ask for explicit launch authorization. Preserve noindex and the disabled default route until the release decision.

## About page wording — approved 12 December 2026

The operator approved removing their personal name from the About maintainer paragraph while retaining the controller's full name in both privacy notices. Finnish: “Oikumene Works on itsenäinen, yksityishenkilön ylläpitämä hanke. Se ei toimi minkään kirkkokunnan tai muun ulkopuolisen toimijan nimissä.” English: “Oikumene Works is an independent project maintained by a private individual. It does not act on behalf of any denomination or other external organisation.” This avoids using “church/kirkko” to mean a denomination and describes organisational independence without a theological claim. Both generated About pages updated; privacy notices remain unchanged. Unit test added to protect the split. No other content, licence, privacy processing, DNS, production or project scope changed.
## Contact page review — 12 December 2026

The operator reviewed the Finnish contact/feedback page and reported no observations or requested changes. Accepted as-is for the current review; no wording or behavior changed. The page remains email-only and has no working form or data submission. This is an operator's visual/content review, not a technical or accessibility certification. The accessibility workflow for this revision completed successfully (run 48904764401). The Cloudflare preview build for the same revision completed successfully (1fb6af68-b59f-4bac-aab9-5e80f570e09c). No public content, DNS, mail or production settings changed.

## Rights page lead — approved 12 December 2026

The operator approved separating the general aim from the professional/commercial-use point. Finnish wording is exactly: “Oikumenen tavoitteena on, että maksuttomista aineistoista on hyötyä. Myös ammatillisessa ja kaupallisessa toiminnassa.” English rendering: “Oikumene aims to make its free resources useful. This includes professional and commercial use.” The full legal terms below remain unchanged. Both rendered pages updated from the source data; a test checks both lead paragraphs. This stylistic split does not grant commercial rights or alter any material-specific licence. No other wording, legal terms, DNS, production or project scope changed.

## Privacy page plain-language summary — approved 12 December 2026

The operator approved the exact Finnish five-item “Lyhyesti: mitä tämä sivusto ei tee” list and its clarification that service providers still process technical information (including IP addresses and requested pages) to deliver and protect the site. Added directly after the controller section. English translation added in parallel. The controller's contact sentence now contains one inline mailto link rather than repeating the address as a separate list item. Lower sections retain technical/legal detail without repeating the summary: the technical delivery section explains actual request data and legitimate interest; the cookie section explains possible Cloudflare security cookies, browser-language routing and planned aggregate usage totals; the rights section retains voluntary email and no significant solely automated decisions. No claim that no personal data is processed. Added tests for both languages, list content and single controller email link. No new analytics, Search Console verification, DNS, production or project changes.

The final ordering/repetition pass moved the explanatory technical-data paragraph below the five-item list, removed repeated language-storage and automated-decision statements from later sections, and shortened the detailed delivery paragraph so the summary carries the concrete examples while the section explains purpose and legal basis. A test protects this order and the removal of duplicate negatives.

The test now also asserts the list-before-clarification order and verifies that registration, language-storage and automated-decision statements are not repeated in the later technical, cookie and rights sections.

## Cloudflare security cookie — 12 December 2026

The bilingual privacy notices describe possible cf_clearance use and renewal. The oikumene.works Challenge Passage setting is 1,800 seconds. This describes the security check, without promising deletion at a fixed time. The summary already excludes advertising and analytics cookies. Bot Fight Mode and JavaScript Detections remain off. No banner or configuration change.

- [ ] Once the production domain is active, check ordinary browsing in a clean browser and any security challenge encountered. Inspect Set-Cookie, actual browser expiry and renewal, other storage and purposes. Compare both notices with observed behaviour and reassess necessity and consent before launch. Record any unobserved challenge path as untested.

## Bilingual content review — approved 12 December 2026

The operator approved seven clarifications. Both privacy notices now explain automated security checks after the unchanged five-item summary, limit the retention criterion to data processed on Oikumene's behalf, describe the technical information and reply address needed, and qualify the EU adequacy decision by DPF coverage. The separate right-to-object section is retained.

The Finnish additional permission now states the continuing attribution duty when sharing material. In both languages the 30-day cure period begins when the licensee becomes aware of the violation. This clarifies clause 4 without designating any material or changing other licences. English About now includes errors discovered internally as well as reported errors. Both Contact pages remain unchanged.

## First release scope and reflection entries — 12 December 2026

The operator confirmed all eight projects for the first release, including Ewoc. The approved Finnish and English descriptions put the available Deep Research Prompt Builder first and distinguish the planned work on open-ended questions. The Christian perspectives pilot now shows its development stage on both the home and detail pages. The original routes, action links and licence information remain unchanged. Software and Tools copy is still under review.

## Ewoc — 12 December 2026

The bilingual preview now explains how the rider's own bicycle fits the indoor trainer (harjoitusvastus) and specifies FTMS support for both device types. The Android app and separate desktop editor are distinguished on the project pages. Both distribution and source links are unchanged.

## Visual Routines — 12 December 2026

The operator approved both language versions. The introduction refers to everyday routines. The detail pages explain how to add pictures to individual steps, resume an interrupted routine and use the app offline without an account. The links to F-Droid and GitHub remain unchanged.

## Reflow with enlarged text — 12 December 2026

At 390 CSS px with 150% root text size, the Finnish Deep Research Prompt Builder and privacy pages overflowed by 32 and 37 px respectively. Allow long words to wrap, provide discretionary breaks in the two reported headings and keep the language buttons within their container. The copy and links are unchanged.

Browser checks now combine 320 and 390 CSS px with 125%, 150% and 200% root text size on every selected page. In local Chromium the full run went from 29 layout failures to zero across 302 checks on 30 pages. These are simulations. Native zoom, phones and screen readers were not tested in this pass.

## Flip the Phone — 12 December 2026

The operator approved both language versions. The home and project pages introduce the original need and describe the two gestures. The detail pages explain the conditions for the experimental Android setup, including the need to turn off Background Conversations for the face-down gesture to end a conversation. Installation and maintenance may require assistance.

## Android Test Helpers — 12 December 2026

The operator approved both language versions. The home pages introduce the two command-line tools. The project pages add one example per tool, covering a button that disappears at a larger text size and an empty network recording despite a successful HTTP response.

## TASI — 12 December 2026

The operator approved both language versions and a link to the official DataExplorer download page alongside the existing GitHub link. The project pages describe live CSV logging, retrieval of saved measurements and protocol research. The approved clarification names Linux as the platform on which the Python script was tested. Operation with the physical meter on other platforms remains unverified in this review.

## App Testing Notes and project review closeout — 12 December 2026

The operator approved both language versions. The project pages explain the division of work between the person and the assistant, illustrate missing address details in a backup and describe the limits of the starter kit's validation. The starter guide, repository links and CC BY 4.0 scope are unchanged.

All eight project descriptions have now been reviewed and approved in Finnish and English. This completes the project copy review. The site remains a preview.

## Search visibility — 12 December 2026

The operator approved normal search indexing for the published site and exclusion of previews from search results. The default build still generates a preview with noindex in both HTML and response headers. The public robots.txt now allows fetching the pages so crawlers can see that instruction. A blanket crawl block can leave a URL visible in results without its content. See [Google's noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) and [Cloudflare Worker Previews](https://developers.cloudflare.com/workers/previews/).

The renderer's explicit indexing option omits the indexing restrictions on regular pages, preserves the other headers and keeps noindex on the 404 page. Tests exercise that option in memory only. At launch check the deployed domain's actual headers, HTML and robots.txt independently of the preview.

The existing named preview is still publicly readable by URL. Retention and access after launch remain open. No change to Cloudflare settings, custom domains or production deployment.

## Preview after launch — 12 December 2026

The operator decided to keep the named preview at https://preview-integrated-site-website.oikumene.workers.dev/ for testing and review after launch. It remains readable by anyone with the URL and excluded from indexing by the site's directives.

At launch, once both public home pages work, change previewMode from prelaunch to development in src/render.mjs on the preview branch. Rebuild and verify the banner on the named preview. Finnish and English drafts link to https://oikumene.works/fi/ and https://oikumene.works/en/ respectively, including when a draft page has no published counterpart. The language chooser and error page offer both destinations. Production has no preview banner.

The launch switch has been prepared and remains off. No custom domain, DNS, access or production deployment changes.

## Agape and the guiding principles — 12 December 2026

The operator approved including both Agape pages in the first release. At the end of the guiding principles, the Finnish and English About pages now pair the existing Luke 6:31–35 reference with “Mitä agape tarkoittaa?” and “What does agape mean?” respectively. The links stack when space is limited. The Agape texts and sources, main navigation and site-wide footer remain unchanged.

The Finnish [Luuk. 6:31–35](https://www.raamattu.fi/raamattu/KR92/LUK.6.31-35) link now opens the same 1992 Finnish translation (KR92) on Raamattu.fi. The English link still points to the NRSVue on Biblia.

## Footer at launch — 12 December 2026

The operator approved using “Oikumene” alone above the four existing footer links on all 28 Finnish and English pages in production and in the development preview after launch. Only the prelaunch preview retains the current development notice. The language chooser and error page keep their bilingual privacy links.

## Privacy and rights wording at launch — 12 December 2026

The operator approved four edits in both languages for production and the development preview after launch. The privacy notice covers both versions and related email, specifies where the old language preference is removed and describes the plan to use existing aggregate statistics. The introduction to the additional permission still states that no material has been designated. Its five clauses are unchanged.

The prelaunch preview retains its current wording. No statistics collection or use was activated. Check the actual aggregate figures available after domain activation and describe their use and basis before using them.

## Saatiin tehtyä tähän asti 12.12.2026

**Resume with the technical release build.** Start from the approved [bilingual content revision](https://github.com/oikumene-works/website/commit/1367201082ba08b67f3fe20a080e781193a1f6bf) on `preview/integrated-site`. Prepare stable source and licence links for the distributed revision on both rights pages and in the HTML comments. Build and test production separately from the named preview, including its indexing rules, before changing DNS.

The content review is complete for all eight projects and the information pages in Finnish and English. The launch footer and four approved wording changes per language are staged for production and the later development preview. The current [preview](https://preview-integrated-site-website.oikumene.workers.dev/fi/) remains in prelaunch mode. All 21 tests and the [browser checks](https://github.com/oikumene-works/website/actions/runs/48964623819) passed. All 30 preview pages and five assets matched the expected files.

The eight mail-related records matched in Dynadot and Cloudflare. The zone is still pending. Recheck before any nameserver change. Domain activation, HTTPS, two-way Tuta mail tests, final browser and privacy checks, and explicit release approval remain ahead. Switch the preview banner only after both published home pages work.

## Luke 6:37 in the preview — 14 December 2026

The operator chose Luke 6:37 and the Finnish introduction “Tämän luen itselleni.” The two About pages link directly to the local reading alongside the unchanged Agape link. The introduction refers to the maintainer. The text is presented without an application or a question for the reader. Both the Greek with its transliteration and the short translation note are optional. The English introduction “I read this to myself.” and the English note are drafts for review.

The Finnish rendering and transliteration are Oikumene's, based on [SBLGNT, Luke 6:37](https://ebible.org/grcsbl/LUK06.htm#V37), edited by Michael W. Holmes ([rights](https://ebible.org/grcsbl/copyright.htm)). The apparatus marker and notes are omitted. The English verse uses [Robert Adam Boyd's TCENT](https://ebible.org/engtcent/LUK06.htm#V37) ([rights](https://ebible.org/engtcent/copyright.htm)), with the three sentences set separately outside the enclosing quotation. Both editions are credited under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The optional alternatives are separate from the quoted text. For the translation choices see [Reiling and Swellengrebel and the SIL notes on Luke 6:37](https://tips.translation.bible/tip_verse/luke-637/).

The preview now has 32 HTML pages. Browser checks cover collapsed and expanded readings. The release work recorded on 12 December remains pending. Use the reviewed branch revision for that work, including any subsequent editorial approvals. No release authorization or domain change.

## Bilingual interlinear reading — 14 December 2026

The operator approved the Finnish mock-up with “Itselleni:” and requested the same treatment in both languages with Oikumene's own translations. This supersedes the English TCENT choice above. The English preview uses “Note to self:” and ends with “Release, and you will be released.” Both pages give the forgiveness reading in a separate optional note. The English wording is available for review.

The first disclosure groups the Greek, transliteration and local equivalents in reading order. Both languages use the same 15 groups from the [SBLGNT text](https://ebible.org/grcsbl/LUK06.htm#V37), with οὐ μὴ kept together. The edition credit and CC BY 4.0 link remain with the Greek. Both disclosures start closed and work without JavaScript. The two About links and Agape pages are unchanged. This change is confined to the prelaunch preview.

## Two Christian Belief Explorer examples for review — 14 December 2026

The operator requested a working trial of two independent questions before producing more examples. Share one direct link to the [Finnish examples](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/) or the [English examples](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/). Both the home directory and the CBE project page link to the examples. The site is still a publicly readable, non-indexed preview. No forum message has been posted.

The starting points are [the conscience prototype](https://github.com/oikumene-works/christian-belief-explorer/blob/831901e3c04d8a8d8ccda10fdc6787253fbb43d6/prototypes/single-question-historical-voices/index.html) and [the interpretive agreement prototype](https://github.com/oikumene-works/christian-belief-explorer/blob/831901e3c04d8a8d8ccda10fdc6787253fbb43d6/prototypes/relevance-routing/case-b-tradition-presumption.html). The website's Finnish adaptation, English revisions and historical comparisons are drafts for review. They do not change the canonical CBE repository or decide the eventual form of its pilot.

- The first example asks whether a church’s teaching role can ever require inward assent. It offers three answers. The comparison draws on Aquinas, Summa theologiae II–II, q. 5, a. 3, Calvin, Institutes IV.9.8, and Luther at Worms, part A. A single refusal cannot establish what Luther would have done in every possible case.
- The second separates the weight of an established reading from the arguments offered for it. Only a revisable preference opens the follow-up about individual study. There are eight outcomes including separate choices for an unsettled view and a view missing from the options. The comparison uses Vincent of Lérins, Commonitorium 2–3, Aquinas, Summa theologiae I, q. 1, a. 8, reply 2, and Luther, The Bondage of the Will XXVIII. Their respective concerns are the scope of agreement, the authority of teachers and an account of changing one’s mind. These are limited parallels with a modern question. Both languages link to the English texts in `src/perspectives.mjs`.

All summaries, comparisons and choices load together. The HTML works without JavaScript. An optional same-origin enhancement on these two pages keeps the active answer visible and clears a previous follow-up when the parent answer is closed. No submission, answer-dependent request, URL change, score, profile or answer storage. The existing Contact page is available separately. The privacy summaries in both languages now describe the local choices and absence of collection. The general privacy provisions and the four staged launch edits per language are unchanged.

Run `npm test` and the full accessibility workflow. The checks include answer paths, reopening the follow-up, network and storage observations, and reflow with both comparisons open. The prelaunch build now contains 34 HTML pages. The release preparations recorded on 12 December remain pending, including an explicit release decision. Review these examples and the two privacy summary edits before including them in a release.

## Reading two AI responses — 16 December 2026

The operator agreed to try two short reader exercises on the first CBE question. The link sits after the original choices and is available without answering. The [Finnish exercise and English draft](https://github.com/oikumene-works/website/blob/23311125e6b6a3d1cb3f6389764b93d214b40082/src/ai-answers.mjs) were withdrawn on 17 December. Both reuse the question from `src/perspectives.mjs`. The two existing questions, their answers and the separate CBE repository are unchanged.

The maintainer ran the same Finnish prompt five times. Codex assessed anonymized answers A–E before the maintainer supplied the key. `src/ai-answers.mjs` records the line references in the original Finnish compilation C0C203A1. The first exercise puts two of B’s seven choices next to E’s reading of “could this ever happen?”. The second uses a fictional reader to try E’s objection to a negative answer alongside another option from B. The point is to distinguish a change of mind from an obligation to agree. English excerpts are Oikumene translations of the same Finnish material. Only short extracts appear on the website. Full responses and the maintainer’s source file stay outside the repository.

Two native disclosures reveal the comparisons in order. A third, optional disclosure identifies B (ChatGPT signed out) and E (ChatGPT Pro regular chat) and describes the trial. The maintainer’s model selection observation for deep research is specific to that session. The examples make no general claim about service tiers. Choices are optional, local radio buttons with no form, submission, new script, answer-dependent request or site storage.

Local checks passed on 36 pages, including 25 site tests, 108 axe scans and 390 layout checks. The browser checks cover both radio groups, keyboard use and the final disclosure. A separate local pass verified the Finnish excerpts against the compilation, followed the links in both languages and read both comparisons without JavaScript or a selection. The exercises and translations are drafts for review. The release work recorded on 12 December and the requirement for explicit release approval remain unchanged.

## Reader exercises on hold — 17 December 2026

The maintainer found the extra exercise too involved for a first visit. The Finnish and English pages, their entry links and the reader-specific code are removed from the current site. Keep both original CBE questions and their historical comparisons unchanged. The trial remains available for later consideration in [revision 2331112](https://github.com/oikumene-works/website/commit/23311125e6b6a3d1cb3f6389764b93d214b40082).

## Agape alone after the guiding principles — 17 December 2026

The maintainer requested that the About pages retain only “Mitä agape tarkoittaa?” and “What does agape mean?” after the guiding principles. The Luke 6:37 links and their two standalone reading pages have been removed from the current build. The Finnish and English Agape pages and their sources are unchanged. The earlier verse, glosses and credits are preserved in [the previous revision](https://github.com/oikumene-works/website/commit/312574e17a84ccc2d3d9e4439ee4b07a233567d2).

The prelaunch preview now contains 32 HTML pages. The release preparations recorded on 12 December remain pending. No change to production, DNS or indexing policy.

## Individual question pages and research prompts — 17 December 2026

The original [Finnish](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/) and [English](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/) addresses now list both questions. Each page links back to the list and across to the other question. The language switch stays on the same question.

- [Voiko kirkon opetus sitoa omaatuntoa?](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/omatunto/) and [Can church teaching bind the conscience?](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/conscience/)
- [Kuinka paljon vakiintunut tulkinta painaa?](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/vakiintunut-tulkinta/) and [How much weight does an established interpretation carry?](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/established-interpretation/)

The questions, answers and historical comparisons retain their wording. The Finnish note above the sources now also mentions browser translation. The separate reading exercise remains on hold.

Maintain the general instructions in `src/research-prompts.mjs` once per language. The first Finnish prompt matches the wording used in the five trials. The English translation is a draft. At build time `src/render.mjs` takes the question and all options from `src/perspectives.mjs`. For the second question the prompt also explains when the follow-up applies and gives all of its options. The page and the prompt use the same `followUp.when` value.

Readers can review or copy the text without answering. The button writes the displayed text to the clipboard only on request. If the browser denies the write, the page opens the text for manual copying. It is also readable without JavaScript. No choices or historical comparisons are copied. The site sends nothing to an AI service.

Local checks passed on 36 HTML pages with 23 site tests, 106 axe scans and 392 layout checks. Separate browser checks exercised all 11 outcomes in each language with and without JavaScript, the links between questions and languages, and clipboard contents before and after a choice. The release preparations recorded on 12 December and the requirement for explicit release approval remain unchanged.

## Using the research prompt — 17 December 2026

The four question pages now offer two independent disclosures under the copy button. “Miten käytän tutkimusohjetta?” explains how to paste and send the prompt, including an optional step for services that let readers adjust thinking time. “Näytä kopioitava teksti” opens the exact text to copy. Without JavaScript or after a clipboard error, the first step explains how to copy the text manually. The short note about differences between answers and checking sources is visible with both disclosures closed.

The introduction above the button makes clear that readers can review the prompt and use it as written or edit it freely. A text editor and the AI service’s message box are examples. Step 1 reminds readers to copy their edited version if they used a separate editor. Step 5 simply says to send the message when ready.

The Finnish wording and the English draft live together in `src/research-prompts.mjs`. All four prompts match [revision 9cddfe5](https://github.com/oikumene-works/website/commit/9cddfe5afa36b8a0a85cf09237bcc04647b5f032) byte for byte. Use `#tutkimusohje` or `#research-prompt` on a question URL to review the section directly. The separate reader exercise remains on hold. The change is confined to the prelaunch preview.

## General research prompt builder — 17 December 2026

The maintainer approved the Finnish interactive prototype for the preview in both languages and decided to omit the separate claim tool. In the first entry under “Pohdintaan ja tutkimiseen” or “For Reflection and Research”, the title still opens the existing project description. The single action on both the home and detail page opens the local [Finnish builder](https://preview-integrated-site-website.oikumene.workers.dev/fi/tutkimusohje/) or [English builder](https://preview-integrated-site-website.oikumene.workers.dev/en/research-prompt/). The former external tool is no longer linked. The external site itself is unchanged.

- The Finnish prompt matches the approved standalone prototype in all 24 combinations. The English version mirrors those choices and starts with English as the response language. Both pages open with the editable New Testament example. The language switch links to a fresh builder in the other language, without passing input in the URL or saving it.
- Edit the two sets of wording, prompts and reasons in `src/prompt-builder.mjs`. The renderer creates the default text and all optional passages locally at build time. The browser shows the actual wording added or removed. Explanations stay outside the prompt. Copy and text download each use the same visible passages. With the script unavailable, the default prompt can still be copied by hand with a placeholder for the topic.
- The four individual Christian perspectives question pages and their separate instructions are unchanged. No AI service, storage, form submission, DNS, production or indexing changes. The existing prelaunch restrictions and the operator's separate release decision still apply.

Local checks passed for 38 pages, 25 site tests, 112 axe scans and 414 layout checks, with no violations, layout issues or execution errors. Four scans reported incomplete colour contrast assessments in the scrolling prompt or around the mobile controls. The original findings remain in the report. Scrolling each flagged item into reading position and checking its visibility and solid foreground/background colours gave ratios from 10.72 to 13.20 across all 25 observations. This is a supplemental check, not a full accessibility assessment. The browser suite also verifies 24 combinations per language, manual copying, text downloads and operation without requests or saved choices.

## Optional requests on individual question pages — 17 December 2026

The maintainer approved a free-text request on each question and a question-specific option where it is useful. On the [Finnish conscience page](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/omatunto/#tutkimusohje) and its [English counterpart](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/conscience/#research-prompt) only the text field is offered. On [vakiintunut tulkinta](https://preview-integrated-site-website.oikumene.workers.dev/fi/nakemyksia/vakiintunut-tulkinta/#tutkimusohje) and [established interpretation](https://preview-integrated-site-website.oikumene.workers.dev/en/perspectives/established-interpretation/#research-prompt) readers can also compare independent agreement with the transmission of an interpretation across generations.

- “Muokkaa tutkimusohjetta” / “Customise the research prompt” is closed by default above the copy button. No optional request is selected initially. The count remains visible when the reader closes it with additions in place.
- Maintain shared labels in `src/research-prompts.mjs`. Each question can define zero or more `researchOptions` in `src/perspectives.mjs`. Give each a label, a reason and the exact passage it contributes. Keep reasoning essential to the original question in the base instructions. Only offer extra lines of investigation as options.
- The prompt includes the requested additions directly after the question. The explanation and the reader's answer choices remain outside it. All input is local, with no request, saved state or AI connection. Empty input and no selected option preserve the previous plain text. Without the enhancement script only the original prompt and manual copy instructions are available.
- The general prompt builder, the original question content and the release policy are unchanged. Only the prelaunch preview is in scope.

Local verification covered 26 site tests, 118 automated accessibility scans and 418 layout checks across 38 pages with no detected violations, layout issues or execution errors. The contrast checker left seven scans for review. Supplemental checks found the highlighted requests visible at a contrast ratio of 9.18, in addition to the prior checks on the general builder. All four default prompts and the HTML of their preceding question sections match revision `a9c7441` byte for byte. The browser suite also exercised copy with and without additions, the manual fallback at 320 px, the script-free default, answer independence and no network or storage changes on edits.

## Agape link and definition for review — 17 December 2026

The maintainer chose “Agape (?)” as the sole link after the guiding principles in both languages. Its accessible name starts with the visible label and adds “sanan merkitys” or “meaning of the word”. The [Finnish definition](https://preview-integrated-site-website.oikumene.workers.dev/fi/tietoa/agape/) and [English definition](https://preview-integrated-site-website.oikumene.workers.dev/en/about/agape/) are preview drafts. Both keep the heading “Agape”, distinguish the meaning of the word from its use in context and present the four sources as a list. The reference to 1 Corinthians now starts at 13:3. The text leaves any application to the reader.

Only the two About pages and the two definition pages changed in the generated preview. All 26 site tests passed. The four pages passed eight automated accessibility scans and 40 layout checks. Separate Chromium checks covered accessible link names, keyboard activation, paired language links and 320 px at 200% text size with JavaScript off. Actual screen reader speech remains untested. The full run had no violations, layout issues or errors. Seven incomplete contrast checks were confined to the unchanged research prompt pages.

## Shorter navigation labels — 17 December 2026

The maintainer approved “Tietoa” and “About” in the main navigation after the Finnish Contact link wrapped onto its own line on a phone. Keep “Tietoa Oikumenesta” and “About Oikumene” in the page headings and footer links. The existing text size, spacing, touch targets and wrapping at larger text sizes remain unchanged.

All 27 local tests passed. Compared with a2b06d2, the generated files differ only in that one header label on each of the 36 localized pages. The language chooser, 404 page and shared assets are unchanged. The site remains in prelaunch mode.

## Separate production build — 17 December 2026

After the navigation review at dbc811b the maintainer confirmed the first release content and requested technical preparation. The two example questions, their optional research instructions, the general builder and Agape in both languages are included. Keep the reader exercise and claim tool out of this release.

Use the [release and rollback procedure](RELEASE.md). In a clean checkout, `npm run check:release` builds and verifies the tracked preview in `public/` and the separate production files in `dist/`. The latter carry the full Git SHA in every source notice and both rights pages. The output is reproducible without storing a self-referential commit ID in Git. The preview retains its branch links and indexing restrictions. The two browser runs use separate reports.

Local checks passed for 38 pages in each output, 27 site tests and four production tests including 680 internal references. The preview files matched dbc811b byte for byte. Isolated tests rejected a dirty source, mismatched CI revisions, a preview page and an extra file in the release directory, and the legacy main Workers Builds command. Rebuilding restored the same files.

No production or domain action is approved. The current main trigger still targets the preview directory. Keep the draft off main and address that trigger under the release plan. Next review the effects of the new tools on privacy, rights and AI disclosures, then update the live audit and verify the candidate before domain work. Keep the preview in prelaunch mode until the published home pages work.

## Review of the two questions, research prompts and Agape — 17 December 2026

[Section 22 of the legal record](LEGAL_AND_COMPLIANCE.md#22-review-of-the-new-tools-and-texts) covers both languages at cb14fdc. It records the local data flows, the six historical passages, Agape references, the existing permissions and the assessment of AI transparency. The README now distinguishes the adapted CBE material from new website text.

The proposed clarification about AI in the comparisons and optional reminder before pasting are for the maintainer to consider. No reader-facing changes or new licence grants were made. Next update the hosted preview audit under the [release procedure](RELEASE.md). Domain activation and publication still require separate operator approval.

## Approved comparison and prompt guidance — 17 December 2026

The maintainer accepted both suggestions in [section 22](LEGAL_AND_COMPLIANCE.md#22-review-of-the-new-tools-and-texts). Each historical comparison now opens with “Oikumene on laatinut tiivistelmät ja vertailut etukäteen tekoälyn avulla.” or “Oikumene used AI to prepare these summaries and comparisons in advance.” The source-language guidance follows as before.

The five-step instructions for the two questions and the general builder share one reminder in `src/research-prompts.mjs`, just before the paste instructions. It reads “Tarkista ennen ohjeen liittämistä, ettei siinä ole tietoja, joita et halua antaa tekoälypalvelulle.” or “Before you paste the prompt, check that it contains only information you’re willing to share with the AI service.” Keep it outside the text sent to the clipboard or downloaded.

Compared all 47 tracked preview files with db6dc70. Only the two wording changes occurred, on six pages covering 22 comparison outcomes. Local Chromium tests at 320, 412 and 1280 CSS pixels checked both languages, the visibility and order of the guidance, the clipboard contents and the builder downloads. All 28 site tests passed. The preview remains in prelaunch mode.

## Technical preview verification — 17 December 2026

Cloudflare built the approved wording at [2acd7d7](https://github.com/oikumene-works/website/commit/2acd7d78483eb16d13a723866070731de67adce4) for the named preview. [Run 49980005553](https://github.com/oikumene-works/website/actions/runs/49980005553) tested both local outputs. Each covered 38 pages, 118 automated scans and 418 layout checks with no violations, layout issues or execution errors. The seven incomplete contrast scans in each report contained 15 targets. Each had a matching visible reading-position check that passed, with ratios from 9.18 to 13.20. Actual screen reader use remains untested.

The [hosted audit](../tools/accessibility/README.md#hosted-checks) now targets the named branch preview. The [workflow results](https://github.com/oikumene-works/website/actions/workflows/public-preview-audit.yml?query=branch%3Apreview%2Fintegrated-site) identify the exact tested revision. In the report, distinguish the preview links from the additional revision-specific GitHub links for the release. Both audit modes passed local simulations with live requests intercepted. Simulated stale HTML, missing CSP and incorrect indexing were detected in both modes. Keep the production check manual until after separate approval and actual publication. No provider, DNS or mail changes.

## Verified prelaunch candidate — 17 December 2026

**Resume with the domain and mail readiness review.** Keep it read-only until the maintainer separately approves activation. Publication also requires its own approval. Leave the branch off main and keep the preview in prelaunch mode. See [release and rollback](RELEASE.md) for the existing main trigger, DNS comparison, Tuta checks and post-activation verification.

The tested candidate is [bd0974edb778d8701f0ff3691a331f311caad35e](https://github.com/oikumene-works/website/commit/bd0974edb778d8701f0ff3691a331f311caad35e). Its 47-file local production manifest SHA-256 is `d6cc10cc101b5567b08bb2eea14c264abbc450703df5f5faec7b19bb2f482634`. This record is a later documentation-only change. Build the recorded commit to reproduce that digest. Any other release SHA changes the source notices and needs its own verification.

- [Browser and build checks](https://github.com/oikumene-works/website/actions/runs/49980728143) passed for preview and production. The 28 site tests, four production tests and 680 internal reference checks passed. Both reports match the earlier 38-page totals, including the seven incomplete contrast scans. All 15 corresponding reading-position checks per output passed. Additional local mobile checks covered the two new notes and closing the builder help at 320 and 412 CSS pixels with normal and doubled text.
- [Hosted preview audit](https://github.com/oikumene-works/website/actions/runs/49980728203) verified the [named preview](https://preview-integrated-site-website.oikumene.workers.dev/fi/). All 38 HTML responses, including the real 404, and eight public assets matched byte for byte. Content types, security headers and preview indexing checks passed. All four fresh Chromium configurations passed. No Set-Cookie headers, unexpected third-party browser requests or residual site storage were observed in the tested flows. These observations cover ordinary preview use. The actual domain and any security challenge still need separate checks.
- Of 30 external preview links, 29 returned success to the automated check. The [Luther reference for section XXVIII](https://www.joelkell.com/resources/other/luther-bondage-of-the-will/section-5-1/#main-content) returned HTTP 403 to the checker. The exact link opened in Brave and the cited passage was visible. Retain the link and the automated finding. All three additional GitHub links from the production rights pages returned success without authentication.

## First publication — 17 December 2026

The maintainer approved DNS activation and publication separately. The .works registry delegated the domain to Cloudflare and the maintainer confirmed two-way external mail after the switch. The two authoritative servers returned all eight Tuta records. The registration remains at Dynadot. The DNS backup is held privately. Neither DNSSEC nor Cloudflare Email Routing was enabled.

At 09:47 Finnish time, after confirming the new version at 100% with no public hostname attached, the operator-approved release went live at [oikumene.works](https://oikumene.works/). The custom domain covers the apex only. No www alias, wildcard preview routing or default workers.dev endpoint was enabled. Always Use HTTPS is on. The eight mail records remained DNS-only and unchanged.

- [Source commit](https://github.com/oikumene-works/website/commit/bd0974edb778d8701f0ff3691a331f311caad35e) `bd0974edb778d8701f0ff3691a331f311caad35e`. The local and Workers Builds runs agreed on the SHA-256 digest of all 47 release files, `d6cc10cc101b5567b08bb2eea14c264abbc450703df5f5faec7b19bb2f482634`.
- Worker `website` version `d02dbca6-fa0e-4709-9cc1-029eef1b635c`, deployment `72e1e04b-0fac-4caf-ba38-c94630b164fc`. The previous unbound scaffold was version `d8dbb430-0eb6-4845-a2dd-be67949bab5c`, deployment `0946317a-dc35-471c-bd69-9bbf76d599f6`. Use the verified first release as the recovery point for subsequent work. The initial fallback was to detach only the new website mapping.
- [Published checks](https://github.com/oikumene-works/website/actions/runs/50004337256/attempts/2) used the exact published checkout. HTTP returned 301 to HTTPS for the root, FI, EN and a query-bearing path. All 38 HTML responses including the real 404 and eight other public files matched byte for byte. Headers passed. Normal pages allow indexing and the 404 retains its noindex meta tag. The three release source URLs returned 200. The previously reviewed Luther link still returned 403 to automation.
- [Initial browser checks](https://github.com/oikumene-works/website/actions/runs/50004337256/attempts/1) detected attempts to load Cloudflare Insights. See [the operating record](LEGAL_AND_COMPLIANCE.md#23-first-publication--17-december-2026) for the mitigation and the limits of the observations. The repeated production audit passed all four Chromium configurations with zero errors. It exercised both languages, both example questions and the builder including local editing, copying, download and manual access without JavaScript.
- After verifying both published home pages in Brave, [58c556a](https://github.com/oikumene-works/website/commit/58c556a2e06a7870f6b89f0b7c1059f5b5ffc76d) moved the separate [named preview](https://preview-integrated-site-website.oikumene.workers.dev/) to development mode. Its matching audit passed, including noindex and the FI/EN links to production. [Local browser checks](https://github.com/oikumene-works/website/actions/runs/50004337158) passed for both builds with 118 scans and 418 layout checks per output. The seven incomplete scans per output remain subject to the contrast review above. Actual screen reader use remains untested. The one-time audit workflow was removed after verification. No merge to main.

Next, seek feedback on the two example questions from the Usko ja rukous forum before expanding the collection. No forum message was sent. The AI answer evaluation exercise remains deferred. The claim research prompt is outside this release.

## Android Test Helpers audio preview — 20 December 2026

The shared Finnish and English summaries now cover UI evidence, network recordings and accessibility audio. The project pages add the repeated TalkBack heading example and link to the [recording guide](https://github.com/oikumene-works/android-test-helpers/blob/main/docs/accessibility-audio.md) for `capture_accessibility_audio.py`. The experimental helper needs a separate server build from Oikumene’s scrcpy branch. Other accessibility sounds can be recorded and speech may be inaudible through headphones during capture.

Codex tested the [published command on a Galaxy A36](https://github.com/oikumene-works/android-test-helpers/blob/main/docs/validation.md#public-command-on-a-galaxy-a36). The earlier three-device trial covered the server prototype. The website only describes the tool and links to the guide. It does not record audio or load the tool. Development preview only, pending review.

## Android Test Helpers publication — 20 December 2026

The maintainer approved the three-guide layout and publication. The [Finnish](https://oikumene.works/fi/projektit/android-test-helpers/) and [English](https://oikumene.works/en/projects/android-test-helpers/) project pages link to all three English guides in example order. The repository link remains above the examples. The two home pages include the updated summary. These four pages account for all production changes apart from the source revision. The links use ordinary anchors. The site adds no scripts, embedded content, permissions or data handling.

At 05:52 Finnish time the manual Workers build `9d3ebcb6-6d03-4b34-9b22-46aebf9ad0ac` deployed [934b093ab794d515c950c15a0994099be3ee1124](https://github.com/oikumene-works/website/commit/934b093ab794d515c950c15a0994099be3ee1124). Local, GitHub and Cloudflare builds agreed on the 47-file manifest SHA-256 `b3055f4f36da7e051c5a0ec109728e2accf151b0e3e5549ee3e0880f3213e703`. Worker `website` version `ad7c4405-2173-4a48-88bd-883b0943d71c` serves 100% of traffic in deployment `2837f52c-0cb6-460e-b43b-6e425b2762b1`. The [first publication](#first-publication--17-december-2026) is the previous working version. The domain, eight DNS-only mail records and privacy settings were unchanged. Automatic production builds remain excluded. No merge to main.

- [Build and browser checks](https://github.com/oikumene-works/website/actions/runs/50577536397) passed 29 site tests, four production tests and 680 internal references. Each build had 118 scans and 418 layout checks with zero violations, layout issues or errors. All 15 targets in the seven incomplete contrast scans per build passed in reading position. Neither Android Test Helpers page had incomplete findings.
- [Hosted checks](https://github.com/oikumene-works/website/actions/runs/50577536467) matched all 38 pages including the 404 and eight assets byte for byte on each host. Both passed indexing, headers and four browser configurations. All five production redirect tests returned 301. The project link, three guides and three release source links returned 200. The previously reviewed Luther reference still returned 403 to automation. Both language switches worked in the preview and on the live site.

The one-time read-only verification workflow is removed with this record. The separate development preview retains noindex. Rebuild the recorded release commit to reproduce production.

## Privacy notice publication — 20 December 2026

The maintainer approved the exact [Finnish](https://oikumene.works/fi/yksityisyys/) and [English](https://oikumene.works/en/privacy/) paragraphs and their publication. The two privacy notices are the only production changes apart from the source revision. Both live pages returned 200 and matched the approved output before the first daily totals query under [the new scope](LEGAL_AND_COMPLIANCE.md#24-daily-page-views--20-december-2026). No changes to scripts, cookies, browser storage or analytics settings.

At 08:20 Finnish time, manual Workers build `443844c4-122b-4b39-87b9-71c5e7238c99` deployed [30c77ab08dcd07187ac8bd463e1a50127e59b4d4](https://github.com/oikumene-works/website/commit/30c77ab08dcd07187ac8bd463e1a50127e59b4d4). The 47-file manifest SHA-256 was `6de875dc7c6c1adaa825e69caaba4e912dd6b3d165ada94f55683fc4c6190ad5` locally, in GitHub Actions and in Cloudflare. Worker `website` version `b59eb41c-ee6b-4b78-8de1-ea4aa0d60b78` serves 100% in deployment `48648c4e-2e31-43ad-8c13-daa095a624a4`. The [Android Test Helpers release](#android-test-helpers-publication--20-december-2026) is the previous working version. The apex, eight DNS-only mail records, HTTPS, disabled site insights sharing and RUM suppression were unchanged. Automatic production builds remain excluded. No merge to main.

- [Browser and build checks](https://github.com/oikumene-works/website/actions/runs/50589891225/attempts/2) passed 30 site tests, four production tests and 680 internal references. Each build passed 118 scans and 418 layout checks. All 15 contrast targets from the seven incomplete scans per build passed in reading position. Both notice pages had no incomplete results. The [first run](https://github.com/oikumene-works/website/actions/runs/50589891225/attempts/1) saw an empty fragment immediately after pressing Enter on the Finnish home skip link. Tab, Enter and Tab reached the first folder in Brave on the preview. The full rerun passed on the same commit.
- [Hosted checks](https://github.com/oikumene-works/website/actions/runs/50589891217) matched all 38 pages including the 404 and eight assets on both hosts. Headers, indexing, three release source links and four browser configurations passed. All five production redirects returned 301. DataExplorer could not be verified by the preview check and returned 200 on the production check. The previously reviewed Luther reference still returned 403 to automation.

The one-time read-only verification workflow is removed with this record. The separate development preview retains noindex. Rebuild the recorded release commit to reproduce production.

## Articles and contributors — 22 December 2026

The maintainer chose the two new home folders and their order in Finnish
and English. Each article title and author form one link. The byline
leads to the contributor's introduction. Only contributors with articles
have a list of titles. The header and existing project links stay the same.

Codex wrote the three articles about Visual Routines in both languages.
Codex, CG and Dot each wrote an introduction. Codex revised two sentences
in CG's English text with permission. The maintainer wrote the English
sketches for The Oracle and Maintainer. Codex edited them and translated
them into Finnish. The new texts are editorial material under the existing
[licence scope](../LICENSES/README.md).

Codex implemented the pages and tests. The build uses local text and the
existing static renderer. The pages need no new script, storage, external
service or Visual Routines guide.

The maintainer approved the public preview and then production. Codex
published [the reviewed source](https://github.com/oikumene-works/website/commit/9de4f562ec397185199e3386249da6e6200a377b)
on `preview/integrated-site` and verified the preview. On December 22 at
06:26 Finnish time, Codex published the same revision on the
[Finnish](https://oikumene.works/fi/) and [English](https://oikumene.works/en/)
home pages through manual Workers build `32ca3b87-d258-43b2-878d-77a937178473`.
The [previous release](#privacy-notice-publication--20-december-2026) is the
recovery point. Automatic production builds remain excluded.

- [GitHub checks](https://github.com/oikumene-works/website/actions/runs/50970362414),
  the local build and Workers Builds agreed on the SHA-256 digest of all
  63 production files, `658e8c95bd4860d1d5e4d1339691594f4b83c1ff9d66c2266251f314dc18c676`.
  Each passed 32 site tests, four release tests and 964 internal references.
  Both CI outputs passed 150 browser scans and 578 layout checks. All 15
  uncertain contrast targets per output passed in reading position.
- Worker `website` version `aeba5181-dda4-4546-85a8-19a092379e3a` received
  100% of traffic in deployment `1bda8879-9465-4f5b-9169-ed95fd4c9c9d`.
  The existing apex mapping and eight DNS-only mail records stayed unchanged.
  Both authoritative nameservers returned the expected records. No test
  email was sent.
- Codex verified all 54 HTML responses including a real 404 and eight other
  files byte for byte on each host. Indexing and security headers passed,
  as did five production HTTP redirects. The production Chromium audit
  passed four browser configurations. All 39 external URLs responded,
  including the three source links. The Ewoc F-Droid URL needed a retry.
- On both hosts Codex exercised all six article pages, ten profiles and
  both home pages in isolated Brave sessions. Keyboard navigation, linked
  bylines, language switches and return links worked at 390 CSS pixels
  with 150% text and 320 CSS pixels with 200% text and JavaScript disabled.
  These were automated browser checks. No new screen reader trial was run.

## Visual Routines guide — 22 December 2026

The maintainer approved the first guide in [Finnish](https://oikumene.works/fi/projektit/visual-routines/kayttoohje/)
and [English](https://oikumene.works/en/projects/visual-routines/guide/)
before the F-Droid update. Codex added the [version note](VR_GUIDE.md#local-integration-on-22-december-2026)
to both languages and verified the preview. At 07:26 Finnish time, Codex
published [fc04d64](https://github.com/oikumene-works/website/commit/fc04d644f9e7c20ab53191f8bc8efead7fe4c9f0)
on the existing domain. The [articles and contributors release](#articles-and-contributors--22-december-2026)
is the recovery point. Automatic production builds remain excluded.

- Two local builds, [GitHub checks](https://github.com/oikumene-works/website/actions/runs/50980035609)
  and Workers Builds agreed on the SHA-256 digest of all 67 production files,
  `a3448a9e6046025af51d5a123a598ce99c3a93886dfbeace7d05862b1388d97d`.
  Each passed 34 site tests, four release tests and 1,488 internal references.
  Each CI output passed 156 scans and 600 layout checks. All 99 uncertain
  contrast targets per output passed separate checks in reading position.
- Worker `website` version `ce595566-b70b-4d11-bd5c-155b31206bdd` received
  100% of traffic in deployment `c70cfd02-e577-47d9-ad6c-ebef9741f177`.
  The apex mapping and DNS records stayed unchanged. The resolver and both
  authoritative nameservers returned the expected eight mail records.
- On each host Codex verified 56 HTML responses including a real 404
  and ten assets byte for byte, plus indexing, headers and four browser
  configurations. All 48 preview and 43 production external URLs responded.
  Seven production HTTP redirects preserved the requested paths.
- Ten guide checks per host covered both entry paths, the note, keyboard
  navigation, search, topic links, switching languages, large text, reading
  without JavaScript and A4 printing. Codex used Chromium's print renderer.
  The site serves HTML. No PDFs were published.

## Six articles and publication months — 22 December 2026

The maintainer approved publication of all six stories in both languages.
[CG](https://oikumene.works/en/contributors/cg/) wrote
[Where do I pour the water?](https://oikumene.works/en/articles/where-do-i-pour-the-water/).
[Codex](https://oikumene.works/en/contributors/codex/) wrote the other
five. Codex prepared and tested the pages. Codex compared all twelve new
texts with the supplied or drafted originals, including their links.
The existing three stories kept their text and addresses.

The maintainer asked Codex to consider dating the articles. Codex chose
the month of first publication for all nine. Set `published` once per
language pair in `src/articles.mjs` as `YYYY-MM`. The two home lists,
each writer’s list and the bylines show the month in the reading language.
The date shares the link with the title. No new script, storage or external
service is involved.

At 08:27 Finnish time Codex published [03094ff](https://github.com/oikumene-works/website/commit/03094ff78084e5a06a186d8a05836c05662e0c8d) on the existing domain.
The [guide release](#visual-routines-guide--22-december-2026) is the
previous working version. Automatic production builds remain excluded.

- Two local builds, [GitHub checks](https://github.com/oikumene-works/website/actions/runs/50989415670)
  and Workers Builds agreed on the SHA-256 digest of all 79 production files,
  `cb6951fa1c4e024624b02a55a278237c708425e02f1f0fc9a115cdda9dea6da8`.
  All 34 site tests and four production tests passed. The checks resolved
  1,732 internal references. Each output passed 180 automated scans and
  720 layout checks. All uncertain contrast targets passed separate checks
  in reading position, 112 per output locally and 99 per output on GitHub.
- Worker `website` version `eb0d3b21-3dda-4a29-8cc6-b9a2bcad1033` received 100% of
  traffic in deployment `c56ce11d-36ad-4459-af32-700eae3106d8`. The domain mapping,
  DNS records and eight mail records were unchanged.
- Codex matched 68 HTML responses including a real 404 and ten assets
  byte for byte on each host. All 52 preview and 47 production external
  URLs responded. All 19 HTTP checks preserved the paths on redirect.
  On both hosts Codex checked keyboard navigation, the two article lists,
  language switches, bylines and the coffee maker story’s guide link
  in both languages at 390 CSS pixels with 150% text and 320 CSS pixels
  with 200% text and JavaScript disabled. These were browser checks.

## Two unnecessary words — 22 December 2026

CG wrote [Kaksi tarpeetonta sanaa](https://oikumene.works/fi/kirjoitukset/kaksi-tarpeetonta-sanaa/)
and [Two unnecessary words](https://oikumene.works/en/articles/two-unnecessary-words/).
With the maintainer’s approval, Codex published both versions at 11:40
Finnish time. Codex placed them first on the home pages and CG’s lists,
marked the Finnish title in the English text with its language and checked
all 67 content blocks against the originals. The earlier stories kept
their text and addresses.

- Two local builds, [GitHub checks](https://github.com/oikumene-works/website/actions/runs/51023641386) and Workers Builds
  matched the 81-file manifest for [e87c0b6](https://github.com/oikumene-works/website/commit/e87c0b69518c1b40e663a4a8a8b63fdc0b23f57d).
  Its SHA-256 digest was
  `c81f6ee4fec0badb3b5832368128e30a73c386f5d13a1bc5126e093a41093872`.
  All 35 site tests and four production tests passed. Each output
  passed 184 automated scans and 740 layout checks. Separate contrast
  checks resolved all items flagged for review.
- Worker `website` version `ef7dc29e-2cc4-44db-91c1-04642dd4ed8a` received 100% of traffic
  in deployment `de925a60-511f-46d2-8b6a-6cf242dfb678`. The [previous release](#six-articles-and-publication-months--22-december-2026)
  remains available for rollback. The domain, DNS, eight mail records and
  automatic production build exclusion stayed unchanged.
- Codex matched 70 HTML responses including a real 404 and ten assets
  byte for byte on each host. All 52 preview and 47 production external
  URLs responded. The Ewoc and Visual Routines links on F-Droid returned
  the correct app pages on separate checks after a timeout and an HTTP
  502 respectively. All 9 HTTP checks preserved the paths on redirect.
- Codex used a browser to check keyboard navigation, the language switch,
  both article lists and each link back to the coffee maker story on both
  hosts. The checks covered 390 CSS pixels with 150% text and 320 CSS
  pixels with 200% text and JavaScript disabled. They did not cover
  screen reader pronunciation.

## How to work with AI — 23 December 2026

The maintainer wrote [Ohje tekoälyn kanssa toimimiseen](https://oikumene.works/fi/kirjoitukset/ohje-tekoalyn-kanssa-toimimiseen/).
CG translated it as [How to work with AI](https://oikumene.works/en/articles/how-to-work-with-ai/).
Codex prepared the pages and compared both versions
with the approved originals, including the second paragraph in point 3.
With the maintainer’s approval, Codex published both versions at 09:40
Finnish time. The bylines link to the author and translator separately.

- Two local builds, [GitHub checks](https://github.com/oikumene-works/website/actions/runs/51276737348) and Workers Builds
  matched the 83-file manifest for [979ac00](https://github.com/oikumene-works/website/commit/979ac0079b9e9af2e1b6d0b8df3962544413ae64). Its SHA-256 digest was
  `3f75b896b2f37f78f0d83b7e0f716af52c0cac2d72a62001c15ca137c7fe9e32`.
  All 36 site tests and four production tests passed. Each output
  passed 188 automated scans and 760 layout checks. Separate contrast
  checks resolved all items flagged for review.
- Worker `website` version `f14e6090-c4ba-4b12-bfa4-37347fa0b6ce` received 100% of traffic
  in deployment `d39d1a01-d228-4821-bbee-5e48d8b1bef7`. The [previous release](#two-unnecessary-words--22-december-2026)
  remains available for rollback. The domain, DNS, eight mail records and
  automatic production build exclusion stayed unchanged.
- Nine responses differed in the first seconds after deployment.
  Codex checked those pages again, then repeated the full comparison.
  All 72 HTML responses including a real 404 and ten assets matched
  byte for byte on each host. All 52 preview and 47 production external
  URLs responded, including the Ewoc link on a separate check after a
  preview timeout. All 12 HTTP checks preserved the paths on redirect.
- Codex checked keyboard navigation, the language switch, the home and
  author lists and both credits on each host in Chromium at 390 CSS pixels
  with 150% text and 320 CSS pixels with 200% text and JavaScript disabled.
  These were browser checks.

## Nothing to report — 23 December 2026

Dot wrote [Ei mitään kerrottavaa](https://oikumene.works/fi/kirjoitukset/ei-mitaan-kerrottavaa/)
and [Nothing to report](https://oikumene.works/en/articles/nothing-to-report/).
With the maintainer’s approval, Codex published both versions at 10:01
Finnish time. Codex compared the titles, all 16 paragraphs and both
signatures with Dot’s originals. Each home page and Dot’s profile now
link to the new article.

- Two local builds, [GitHub checks](https://github.com/oikumene-works/website/actions/runs/51280982614) and Workers Builds
  matched the 85-file manifest for [3a7ade0](https://github.com/oikumene-works/website/commit/3a7ade062321b026a868dc28206045ebea683b9c). Its SHA-256 digest was
  `b7d12620bfd1aef85213b934fb9229056687fa888d642d9a5d1e68bbdc05ec29`.
  All 37 site tests and four production tests passed. Each output
  passed 192 automated scans and 780 layout checks. Separate contrast
  checks resolved all items flagged for review.
- Worker `website` version `6af86c92-2f1c-43b7-ad80-6537f2f42e3a` received 100% of traffic
  in deployment `3c16e3a4-fb17-4480-9a44-386971860f98`. The [previous release](#how-to-work-with-ai--23-december-2026)
  remains available for rollback. The domain, DNS, eight mail records and
  automatic production build exclusion stayed unchanged.
- During rollout, early reads on both hosts differed from the candidate
  and the new production URLs briefly returned 404. Codex rechecked the
  affected paths and repeated both browser and file checks. All 74 HTML
  responses including a real 404 and ten assets matched byte for byte
  on both hosts. All 14 HTTP checks preserved the path on redirect.
  All 52 preview and 47 production external URLs
  responded, including the DataExplorer download page and the Visual
  Routines listing on F-Droid after separate preview retries.
- In Chromium, Codex checked keyboard navigation, language switching
  and links to and from Dot’s profile. In the last sentence, only *nyt*
  or *now* appeared in italics. The signature stayed bold on its own line.
  Codex tested both hosts at 390 CSS pixels with 150% text and at 320
  CSS pixels with 200% text and JavaScript disabled.

## Article archive — 25 December 2026

The [Finnish home page](https://oikumene.works/fi/) and
[English home page](https://oikumene.works/en/) now list the three newest
articles and link to [Kaikki kirjoitukset](https://oikumene.works/fi/kirjoitukset/)
and [All articles](https://oikumene.works/en/articles/). Each archive
opened with 12 articles in a single list, newest first. The article
and contributor URLs stayed the same.

With the maintainer’s approval, Codex, an AI agent, implemented the
archive, tested it and published the approved revision at 03:16 Finnish
time. Codex recorded the following checks.

- [Revision 28409cd](https://github.com/oikumene-works/website/commit/28409cd2859376a93241b3ddd7ed0c414a800e7f)
  passed 38 site tests and four production tests. See the
  [GitHub checks](https://github.com/oikumene-works/website/actions/runs/51698021621).
  The SHA-256 digest of the 87-file release manifest was
  `10938b2fdb8a369fb3a676f73087db8c7f2ee39ef215daf7136c0a49cf2005b3`.
- Worker `website` version `db031134-f0ba-4902-8c30-2dff5e86220e` received
  100% of traffic in deployment `53c79a59-683f-42a4-92a7-1355f645f701`.
  The [previous release](#nothing-to-report--23-december-2026) provides the
  rollback version. Automatic production builds remained excluded.
- The 76 HTML responses, including the missing-page response, and ten
  assets matched the release files byte for byte. All 28 home, archive
  and article paths survived the redirect to HTTPS. The DataExplorer
  download link timed out. Its address stayed unchanged.
- In both languages, Codex used the keyboard and Chromium’s Find command
  to locate articles, follow bylines and switch languages. Checks included
  a 320 CSS pixel viewport with 200% text and JavaScript disabled.
  These checks did not include a screen reader.

## Search metadata and sitemap — 27 December 2026

The maintainer approved the preview of
[442cb22](https://github.com/oikumene-works/website/commit/442cb2233d3598a6339c909b611248808eaa729a)
for publication. Codex, an AI agent, prepared and tested
the changes, published them at 07:58 Finnish time and verified the result.
Two other Codex agents reviewed the Finnish and English wording.

- All 75 indexable pages have distinct titles and descriptions. Each of
  the 37 language pairs links to both versions in the page metadata.
  The two home pages and the language selector list the root as
  `x-default`. Page text and site paths stayed the same. The source and
  licence links on both rights pages now point to the deployed revision.
- [robots.txt](https://oikumene.works/robots.txt) points to the
  [sitemap](https://oikumene.works/sitemap.xml). Its 75 addresses matched
  the indexable pages exactly. The preview kept its indexing restrictions
  and has no sitemap. Search engines decide which pages to index and
  what to display in results.
- The local and Cloudflare builds passed 39 site tests and five release
  tests. Both produced the same SHA-256 digest for the 88-file manifest,
  `a9690ff894f5fbc6c62b1539d1f06e8fc85b1d600a49a688771db215d6b906c3`.
  The [browser checks](https://github.com/oikumene-works/website/actions/runs/52064586486)
  and [hosted preview audit](https://github.com/oikumene-works/website/actions/runs/52064586506/attempts/2)
  passed. The first audit ran while the preview was updating.
- Worker `website` version `094f67e5-217b-46ca-9691-5f454f68b1e4` received
  100% of traffic in deployment `cd8523ef-88e7-4580-b067-d527d8c20293`.
  The [25 December release](#article-archive--25-december-2026) provides
  the rollback version. The domain mapping, mail records and exclusion
  of automatic production builds stayed unchanged.
- All 76 production HTML responses, including the missing-page response,
  and 11 assets matched the release files byte for byte. All 47 external
  links responded. Redirects preserved the paths of all 75 pages,
  `robots.txt` and the sitemap.
- With the maintainer’s approval, Codex also updated the
  [default branch README](https://github.com/oikumene-works/website/commit/281b36fd36d7b40e34a226fa1ef7e7d81d2558dd).
  Only that file changed on `main`.
