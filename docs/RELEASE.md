# Website release and rollback

**Status on 17 December 2026.** The site is in prelaunch review. Preparing or testing a build gives no permission to activate the domain, merge to main or publish. Keep the two operator decisions separate. The [integration record](SITE_INTEGRATION.md) tracks the approved content and the [operating record](LEGAL_AND_COMPLIANCE.md) covers the service and its remaining checks.

## Prepare a candidate without deploying

Use a clean checkout of the exact candidate from `oikumene-works/website`, with Git and Node 24. From its root run

```sh
git rev-parse HEAD
npm run check:release
```

This runs the following commands in order. Each build replaces its own output directory.

| Command | Result |
| --- | --- |
| `npm test` | Rebuilds the tracked preview in `public/` and tests the site and all three rendering modes. |
| `npm run build:production` | Writes the production files to the ignored `dist/` directory. |
| `npm run test:production` | Checks the existing files, links, source revision, indexing and separation of the two outputs. |

Record the full commit SHA and manifest SHA-256 printed by the last command. The manifest covers every file in `dist/`, including `_headers`. The digest covers sorted lines of the file hash, two spaces, relative path and LF. Repeating the build on that commit should yield the same digest. Never deploy a directory left over from a failed run.

The production builder uses the Git checkout itself. It rejects changes to the site, build scripts, licence files or build configuration and mismatches with `GITHUB_SHA` or `WORKERS_CI_COMMIT_SHA` when supplied. A local test commit is useful for testing. For release, check that the exact commit, [licence scope](../LICENSES/README.md) and [MPL text](../LICENSES/MPL-2.0.txt) are publicly retrievable using the URLs in both built rights pages. Retain the source revision in the public repository. A merge or squash that changes the SHA needs a new build and verification.

Run the [browser checks](../tools/accessibility/README.md) for both outputs. Review incomplete results and external links. Check changes to data handling or rights before accepting the candidate.

After the matching preview build succeeds, run the [hosted preview audit](../tools/accessibility/README.md#hosted-checks) against the named preview. Verify the origin and revision in the report. Require byte matches for all routes and assets, including a real HTTP 404. Review any storage, external request or link findings, including the three revision-specific GitHub links from the production build. A named preview can move. A mismatch requires checking what was actually deployed before rerunning.

## Keep the two deployment paths separate

- The named preview uses `npm test` and `npx --yes cf@1.0.0-rc.2 previews deploy ./public`. It stays in `prelaunch` until both published home pages work.
- The legacy Workers Builds trigger on `main` still targets `public/`. Keep the draft off main. This revision rejects the default preview build when [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) reports `WORKERS_CI_BRANCH=main`. That check only exists on revisions containing it. It cannot stop an earlier revision or a direct deployment.
- Before a main update, disable or pause that automatic deployment under the approved release plan and confirm its state. Keep the preview trigger intact. For a controlled release, use the exact tested checkout and `dist/` only. If automated production deployment is chosen later, review both commands together and retain explicit release approval.

## Domain activation and first publication

1. **Obtain approval for domain activation.** Before changing nameservers, compare the authoritative and proposed DNS records again, including all Tuta records, proxy status and DNSSEC. Keep a recoverable copy of the old settings. Protect mail delivery and leave Cloudflare Email Routing off. Keep the website hostname detached from the old Worker content. After migration, verify authoritative DNS and mail in both directions. Check certificate readiness before attaching the website.
2. **Obtain approval to publish the tested version.** Record the candidate SHA, digest, current Worker version ID, hostname configuration and fallback before making a change. Verify the Cloudflare account is Oikumene and the Worker is `website`. Check the current pinned CLI and [directory deployment](https://developers.cloudflare.com/cf/projects/) against the approved configuration. With the hostname still detached on first release, deploy the verified files using `npx --yes cf@1.0.0-rc.2 deploy ./dist` from the repository root. Record the new Worker version and deployment ID. Confirm the intended version before attaching the approved hostname. Keep the default workers.dev address disabled.
3. Check HTTPS and HTTP redirects. Run the [production audit](../tools/accessibility/README.md#hosted-checks) from the exact published checkout after attachment. Compare the deployed bytes and response headers with the candidate. Confirm the normal pages allow indexing and the 404 page retains `noindex`. Check cookies, requests, storage and `site_insights_sharing` on the active domain. Record any security challenge path that could not be observed.
4. Only after both public home pages work, set `previewMode` to `development` on the preview branch, regenerate `public/` and confirm the language-specific links and `noindex` on the named preview. Keep this change out of the just-published release.

## Recover from a failed release

- **Before first attachment**, stop and keep the hostname detached. **After first attachment**, if no working production version exists, use the agreed fallback to remove only the new website mapping. Verify the site is no longer served there and mail is unaffected. The old scaffold and preview deployments are unsuitable recovery targets.
- **For later releases**, stop further automatic deployments. Under the agreed rollback authority, use the [Workers dashboard rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) to select the recorded last known good production version. Verify traffic is on that version. Check routes, certificates and other settings separately. If the version is unavailable, rebuild the retained source commit, compare the recorded digest and use the approved deployment path.
- Recheck both languages, assets, a missing path and the affected function, including a fresh browser session. Record the restored version, time and result. Keep the deployment trigger paused until the branch is reconciled with the working version. Treat any DNS or mail recovery as a separate decision.
