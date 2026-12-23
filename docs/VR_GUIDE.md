# Visual Routines guide

Oikumene normally shows one bilingual guide for the latest Visual Routines
version available on F-Droid. Earlier guides stay on GitHub. The site builds from
a local snapshot without fetching the guide or scheduling updates.

## Local integration on 22 December 2026

At the maintainer's request, Codex imported [v1.0.0](https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0)
from [the tagged files](https://github.com/oikumene-works/visual-routines/tree/6ac513c8fc9a0254885b921ba74b2480a66db38d/docs/guide).
Both guides and the manifest matched the reviewed exports byte for byte.
This is the first guide release, so there are no older guides to list.
The home and project pages link to the guide after the F-Droid link.
Codex tested both routes, switching languages within a topic, search,
keyboard navigation, large text and the browser's A4 print output.

After reviewing the public preview, the maintainer approved publishing this
first guide before F-Droid offers 1.0.0. Codex wrote the approved Finnish
note for readers on 0.3.0 and translated it into English. The site inserts
it below the version number for 1.0.0 only. The tagged text and the
in-app guides are unchanged. For later releases, confirm availability
before switching guides. Public preview and production each require approval.

## Try the fictional example

Use Node.js 24 and a new private directory. Run from the website root.

```sh
npm --prefix tools/guide-import ci --ignore-scripts
npm --prefix tools/guide-import test
scratch=$(mktemp -d)
node tools/guide-import/import.mjs --example tools/guide-import/example "$scratch/demo"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$scratch/demo/site"
```

Visit the [Finnish guide](http://127.0.0.1:8080/fi/projektit/visual-routines/kayttoohje/)
or the [English guide](http://127.0.0.1:8080/en/projects/visual-routines/guide/).
Stop the server with Ctrl+C. The two example topics match the fictional
package from the VR exporter. An exporter change should keep the example
identical on both sides.

For the browser suite install the [accessibility dependencies](../tools/accessibility/README.md)
and have `pdftotext` on the path. Set `GUIDE_BROWSER` to a local Chromium
executable or use Playwright's installed Chromium.

```sh
npm --prefix tools/accessibility ci --ignore-scripts
node --test tools/accessibility/guide.test.mjs
```

The suite intercepts all page requests. It exercises both languages with
and without JavaScript, keyboard navigation, the language switch, searches
inside collapsed topics, large text, axe checks and printed content. It uses
Chromium's PDF renderer with the native print dialog suppressed. It cannot
establish screen reader speech, physical printing or mobile device behaviour.

## Input and local review

The importer reads exactly `fi.md`, `en.md` and `guide.json`. The
[example](../tools/guide-import/example/guide.json) shows format version 1.
The headings in both documents must match their registered anchors in
order. A linked contents list follows the versioned introduction. Paragraphs
above the first topic of a section belong to that section. The importer
preserves the two texts independently. A backslash or two spaces at the
end of a line produce a Markdown hard break. Ordinary wrapping stays soft.
Raw HTML (including a literal `<br>`), images, non-local links, unresolved
fragments and unsupported markup stop the import.

Both languages use `#guide-<id>` for a section or topic. Check the meanings
of changed heading pairs during review. A move or rename keeps the same ID.
An unexpected disappearance, level change, anchor reassignment or reuse of
a retired ID stops the import. Resolve removals editorially before updating
the registry. Never guess a destination from list position or similar words.

Use `--candidate DIRECTORY NEW_DIRECTORY` to rehearse a local versioned
export. Like `--example`, this mode writes a local `site/` only. Both modes
are excluded from production.

On 21 December Codex reproduced a rejected Markdown hard break and corrected
the importer. For 1.0.0 (4), Codex checked 7 sections, 46 topics, 134 links
and 15 intentional line breaks in each language. The local browser checks
covered keyboard use, search, switching languages at the same topic, reading
without JavaScript, and layouts down to 320 CSS pixels at 200% text size.
Codex compared the text and line breaks in full A4 PDFs and one selected
topic with the rendered guides, then checked that the reader restored the
open topics. This was a local rehearsal with Chromium's print renderer.

## Import a release

For a separately selected public release, the command is
`node tools/guide-import/import.mjs --release vX.Y.Z NEW_DIRECTORY`.
Use the actual stable tag in place of `vX.Y.Z`. It checks the
[GitHub release](https://docs.github.com/en/rest/releases/releases#get-a-release-by-tag-name)
in `oikumene-works/visual-routines`, resolves its tag and reads the three files
from `docs/guide/` at that exact public commit. It writes a local preview and
`vr-guide.json` with the revision, SHA-256 digests, validated content, IDs
and previous guide references. The importer never installs its output.

The single [F-Droid availability check](https://f-droid.org/en/docs/All_our_APIs/)
compares the highest listed version code and its name with the manifest.
A pending, superseded or unknown result leaves the current guide in place.
A match is evidence for review only. Check the actual release and download
availability before publication. Review the links to the source, licence,
earlier guides and both languages. The release list also covers versions
that were never installed on this site.

For an approved local review, copy the verified snapshot to `src/vr-guide.json`
in a separate checkout and run `npm test`. Follow the
[site release procedure](RELEASE.md) to verify both builds before any
approved publication. A failed import leaves the previous site untouched.
Keep earlier public commits accessible.

CG supplied the first validator, reader interactions and print styles.
Codex adapted these, implemented the importer and static integration,
authored the fictional example and ran the local tests.
