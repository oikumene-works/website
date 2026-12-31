# Licence scope — Oikumene Works website

This is a scoped licence notice, not a licence for the whole repository. It implements the operator's 3 December 2026 choice for eligible original technical code. To the extent Oikumene can grant the relevant rights, the technical source files listed below are available under the unmodified [Mozilla Public License Version 2.0](MPL-2.0.txt). See the [official Mozilla text](https://www.mozilla.org/en-US/MPL/2.0/) and [FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/). The standard licence text is copied verbatim from the SPDX licence-list-data text file (blob ee6256cdb62a765749a71aae3abea32884301cd1); no custom condition is attached to MPL.

## Covered source

- `src/render-translation.mjs`, `src/translation.js` and `src/translation.css`, including the browser copies of the latter two in `assets/`
- `src/render-passage.mjs`, `src/passage.js`, `src/passage-reader.js` and `src/passage.css`, including the browser copies of the latter three in `assets/`
- `src/render.mjs`, `src/styles.css`, `src/language.js`, `src/perspectives.js`
- `src/render-builder.mjs`, `src/prompt-builder.js`, `src/prompt-builder.css`
- `src/render-wording.mjs`, `src/wording.js`, `src/wording.css` and the copies of the latter two under `assets/`
- `src/render-what-if.mjs`, `src/what-if.js`, `src/what-if.css` and the copies of the latter two under `assets/`
- `src/render-guide.mjs`, `src/guide.js`, `src/guide.css`, `tools/accessibility/guide.test.mjs`
- `tools/guide-import/import.mjs`, `tools/guide-import/markdown.mjs`, `tools/guide-import/source.mjs`, `tools/guide-import/validate.mjs`, `tools/guide-import/guide.test.mjs`
- `scripts/build.mjs`, `scripts/site-files.mjs`, `scripts/site.test.mjs`, `scripts/production.test.mjs`
- `cloudflare.config.ts`, `.github/workflows/accessibility.yml`, `tools/accessibility/check.mjs`, `tools/accessibility/live-preview-check.mjs`, `.github/workflows/public-preview-audit.yml`

These files carry SPDX-License-Identifier: MPL-2.0. The following original technical configuration files, where comments are impractical or unnecessary, are also identified by this notice: `package.json`, `tools/accessibility/package.json`, `tools/guide-import/package.json`, `.gitignore`, `tools/accessibility/.gitignore`, `src/preview-headers.txt`. This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL was not distributed with a covered file, You can obtain one at https://mozilla.org/MPL/2.0/.

The generated files under `assets/` named `site.css`, `language.js`, `perspectives.js`, `prompt-builder.css` and `prompt-builder.js` are copies of covered sources in both builds. The optional guide also copies `guide.css` and `guide.js`. The `_headers` files and covered technical portions of HTML also derive from covered sources. The generated robots directive makes no claim to exclusive rights in trivial configuration.

The preferred source form is available in this repository. In the tracked preview, HTML comments and both rights pages refer to the review branch. In production, the corresponding links identify the exact source commit, this notice and the MPL text. Keep that revision publicly available and preserve the notices when distributing new revisions. See [Release and rollback](../docs/RELEASE.md) for reproduction and verification.

## Not covered by this notice

- The translation prompts and editorial text in `src/translation-text.js` and its browser copy, the exercise, artwork and quoted texts embedded in the translation renderer and both language versions. Only the technical code in the files listed under Covered source is covered by this notice.
- The editorial labels, prompts and examples in `src/passage-text.js`, the separate numbering data in `src/passage-numbers.js` and their copies under `assets/`.
- The bilingual wording comparison, readings and research prompts in `src/wording-text.js` and its copy in `assets/wording-text.js` are editorial material.
- The bilingual statements, explanations and research prompts in `src/what-if-text.js` and its copy in `assets/what-if-text.js` are editorial material.
- `src/content.mjs`, `src/articles.mjs`, `src/contributors.mjs`, `src/legal-content.mjs`, `src/projects.mjs`, `src/perspectives.mjs`, `src/research-prompts.mjs`, `src/prompt-builder.mjs`, their editorial output, the site's explanatory prose, research material and separate project contents. Editorial examples quoted in tests or identifiers used in templates are not a grant over the corresponding original works.
- `src/brand.mjs` (mixed technical and logo design material), SVG marks, favicon, name and other brand material. Exclusion is not a claim of registered trade mark or copyright in every element.
- General documentation, legal record, dependency lock, third-party material, packages and services. Dependency licences remain their own; in particular Playwright is Apache-2.0, axe packages MPL-2.0, as recorded in the lock. The packages are development-only, not part of public/.
- The guide examples, imported Visual Routines text and accompanying guide data. See [guide provenance](../docs/VR_GUIDE.md) for the roles of CG and Codex. The import tool's Markdown dependencies retain the licences listed in its lockfile.
- All separately licensed projects and rights already granted elsewhere. No project licence is replaced, and MPL code is not subject to the separate commercial disclosure condition.

## Translation exercise

The [translation example](../src/render-translation.mjs) quotes Psalm 115:3
to compare specific wording. CG supplied the Hebrew text with vowel points,
the Finnish quotations and the practice translation. The Hebrew follows the
[Westminster Leningrad Codex](https://www.studylight.org/interlinear-study-bible/hebrew/psalms/115-3.html)
without cantillation or meteg marks. The two Finnish quotations come from
the [1933](https://www.raamattu.fi/raamattu/KR38/PSA.115) and
[1992](https://www.raamattu.fi/raamattu/KR92/PSA.115) editions. The English
comparisons use the [World English Bible Updated](https://ebible.org/engwebp/PSA115.htm)
and the [Berean Standard Bible](https://biblehub.com/bsb/psalms/115.htm).
The page identifies each edition and marks emphasis added for comparison.
Codex, an AI agent, checked the sources and integrated the example using
GPT-6.3 Astra with Max reasoning effort.

## Bible passage numbering

CG supplied the Finnish prototype with numerical limits and gaps.
Codex, an AI agent, adapted it and checked the source notices using
GPT-6.3 Astra with Max reasoning effort. The [tables](../src/passage-numbers.js)
give the highest verse number in each chapter and selected gaps. These tables contain
no Bible text, concordance, alignment, morphology or verse mappings.
The checks cannot establish whether a verse is printed in a specific
edition or whether two references identify equivalent passages.

- Finnish 1992 via [GetBible](https://github.com/getbible/Unbound-Biola/blob/master/Finnish__Pyha_Raamattu_%281992%29__pyharaamattu1992__LTR-copyright.html).
  The notice identifies Kirkon keskusrahasto as the copyright holder of the
  translation and restricts redistribution of its text. The numbering tables use only numerical facts
  from that source. No permission to reproduce that translation is implied.
- Finnish 1933/38 via the [HELFI FABC 2020.3 Text Edition](https://github.com/amikael/HELFI/blob/master/LICENSES.md),
  credited to the Finnish Analytical Bible Concordance Project of
  Aika[media] Oy and Anssi Yli-Jyrä. HELFI identifies this text edition
  as public domain and gives separate terms for other corpus components.
- English, Septuagint, Vulgate and Russian Orthodox numbering derived from
  [SIL.Scripture resources](https://github.com/sillsdev/libpalaso/tree/11235ab2861c5d66e1595ac654557d21d30687ee/SIL.Scripture/Resources).
  The [MIT notice](https://github.com/sillsdev/libpalaso/blob/11235ab2861c5d66e1595ac654557d21d30687ee/LICENSE)
  for SIL Global is included in the source and served copies of the tables.
  These links identify the notices checked for this preview. The prototype
  did not pin the revisions used to compile the counts.

## Provenance and limitations

Reviewed the integrated preview tree at ab7aaffc94ccaca057db6c598767da2a19945b0d, development history (initial scaffold, subsequent same-maintainer design/implementation commits and accessibility additions), actual technical source and dependency declarations. The code appears to be original project-specific implementation with standard interfaces and no identified imported third-party implementation files in this scope. The repository history records one maintainer identity, not proof of copyright ownership or human authorship. Grant only rights the operator may lawfully grant; AI-assisted output may not qualify for protection and third-party rights are not cleared by this notice. No independent exhaustive similarity or legal review has been performed. New contributions and assets need scope/provenance checks before inclusion.

## Editorial permission

The bilingual rights pages contain the prepared Oikumene Commercial Use Additional Permission 1.0, with stable `#commercial-use-1-0` anchors. This is a separate permission alongside CC BY-NC 4.0 for individually designated works, not a blanket grant. No editorial work is designated by this revision. The local research prompt text, choice labels and explanations are editorial material. The former external claim research tool, CBE and other projects retain their existing terms. Candidate original editorial works must be identified, provenance and rights checked, and marked individually with rights holder, direct original URL, CC licence link and additional-permission link. The approved disclosure principle and full draft terms are in section 12 of [the legal record](../docs/LEGAL_AND_COMPLIANCE.md). The enforceability of the additional permission has not been independently established, and the legal draft's duration/cure mechanism remains a prepared technical detail.
