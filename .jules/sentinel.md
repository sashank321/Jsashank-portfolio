## 2026-12-03 - Consolidate HTTP security headers
**Finding:** PRs #1-2 and #4-95 repeatedly proposed the same missing response headers.
**Resolution:** Configure one policy for all paths in next.config.ts. Preserve static rendering and animation styles; allow script evaluation only during development. Keep HSTS scoped to the deployed hostname rather than opting unverified subdomains into preload.
**Prevention:** Check the default branch and existing PRs before creating another header proposal. Test both production and local development behavior.

## 2026-12-03 - Avoid shell interpretation of commit messages
**Finding:** PR #3 identified shell interpolation in the standalone commit-generation script.
**Resolution:** Use execFileSync with argument arrays for both git commands. Regression tests isolate all filesystem and Git operations and exercise shell metacharacters in a commit message.

## 2026-12-03 - Preserve existing PR history during integration
**Resolution:** Retain original commits and dates through merge ancestry. Resolve duplicate header and journal edits into the tested implementation. Keep the current Sashank identity when integrating the unrelated Yashwanth customization inherited by PRs #15-20. Retain the existing dependency versions rather than incidental lockfile refreshes or widened ESLint ranges.

## 2026-12-03 - Keep font loading independent of build-time network responses
**Finding:** One preview failed in the Google Fonts loader with the extensionless-font-URL issue tracked at https://github.com/vercel/next.js/issues/99114.
**Resolution:** Bundle the existing Latin variable WOFF2 files and licenses locally. Preserve family names, weights, styles, preloads, and fallback metrics so the UI and particle canvas continue using the same fonts.
