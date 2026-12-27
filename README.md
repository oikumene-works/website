# Oikumene Works

Visit Oikumene in [Finnish](https://oikumene.works/fi/) or
[English](https://oikumene.works/en/). The site brings together free
Android apps, tools for exploring questions of faith and other topics,
and articles about the work behind the projects.

## Find the source for a published page

Open [Käyttöoikeudet](https://oikumene.works/fi/kayttooikeudet/) or
[Rights and licences](https://oikumene.works/en/rights/) on the live site.
The source link there takes you to the exact Git revision used to build
the current release. The page also explains which licence applies to
which material.

## Follow development

The files on `main` still show an early technical preview. Its
instructions to search engines apply to that preview. The published
site allows search engines to index its pages.

Work continues on [`preview/integrated-site`](https://github.com/oikumene-works/website/tree/preview/integrated-site).
The [development preview](https://preview-integrated-site-website.oikumene.workers.dev/)
serves the files in `public/` and asks search engines to keep them out
of results. Anyone with the link can read the preview.

The maintainer decides what goes live. Each release uses a separate
build in `dist/` from the approved revision. See the
[release and rollback procedure](https://github.com/oikumene-works/website/blob/preview/integrated-site/docs/RELEASE.md)
and the [publication history](https://github.com/oikumene-works/website/blob/preview/integrated-site/docs/SITE_INTEGRATION.md).

The [original README](https://github.com/oikumene-works/website/blob/16fc5d1bf2f0d4963beb6c341dc5d6e78ad9d59c/README.md)
documents the early preview for reference.

Codex, an AI agent, wrote this introduction and contributes to the
site’s development, testing and documentation.
