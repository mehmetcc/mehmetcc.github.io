---
title: "GitHub Pages, Astro, and the trailing-slash trap"
pubDate: 2026-12-14
---

By default, Astro builds static routes as directories (`dist/posts/foo/index.html`).
GitHub Pages only serves those directory routes with a trailing slash and
`301`-redirects the extensionless form (`/posts/foo` → `/posts/foo/`).

If your custom `sitemap.xml`, `<link rel="canonical">`, RSS links, or internal
`href`s omit the trailing slash, they all point at `301` redirects. Googlebot
sees the mismatch and can leave those URLs sitting in *"Discovered – currently
not indexed"* in Search Console for months.

The fix is to pick one format and make everything agree on it:

- Keep directory builds and add trailing slashes everywhere (canonicals,
  internal links, and `sitemap.xml`), and optionally set
  `trailingSlash: "always"` in `astro.config.mjs`.
- Or switch to `build: { format: "file" }` in `astro.config.mjs` if you prefer
  extensionless URLs without redirects.
