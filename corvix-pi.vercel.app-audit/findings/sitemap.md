# Sitemap — findings

Source: sitemap_discovery.py --expand + app/sitemap.ts.

- 1 sitemap file (declared in robots.txt), HTTP 200, valid urlset, 6,222 bytes.
- 40 URLs, 40 unique, 0 duplicates, 0 invalid locs, 0 cross-host URLs.
- lastmod present on 12/40 (blog posts only, 2026-03-25 to 2026-04-22); all other routes omit lastModified (see Technical finding).
- Crawl reconciliation: 41 pages crawled (40 sitemap URLs + /blog/page/2, which is intentionally noindex and correctly excluded from the sitemap), 0 orphans, 0 uncrawled sitemap URLs, orphans_verified=true.

No structural sitemap defects. The only gap is lastmod coverage (Low, truthful dates only).
