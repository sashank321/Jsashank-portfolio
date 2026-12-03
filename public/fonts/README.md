These are the existing site's Latin variable WOFF2 fonts, copied unchanged from
the successful Next.js 16.2.10 build on 2026-12-03. Cormorant Garamond includes
normal and italic styles; Inter includes the normal style. Both retain weights
300-700 and the original family names used by the particle-text canvas.

Bundling these files makes builds independent of Google Fonts responses and
avoids the extensionless-font-URL loader failure described in
https://github.com/vercel/next.js/issues/99114.

Official font sources and licenses:
- https://github.com/google/fonts/tree/main/ofl/cormorantgaramond
- https://github.com/google/fonts/tree/main/ofl/inter

The unchanged SIL Open Font License texts are included alongside the files.
