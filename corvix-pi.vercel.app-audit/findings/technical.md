# Technical SEO — findings

Score 88/100 (weight 22).

- **High — Canonical host is a Vercel subdomain, not a brand domain.** SITE_URL falls back to https://corvix-pi.vercel.app (lib/site.ts) and every canonical, sitemap URL and JSON-LD url uses it. The plain names corvix.com/.co/.tech/.ca are held by unrelated entities (WebSearch, 2026-12-09), so the brand's authority, email identity (alibuildswebsites@gmail.com) and entity signals sit on a shared *.vercel.app host that the business does not own.
- **Low — www sibling host fails TLS hostname verification.** transport_check.py: www.corvix-pi.vercel.app resolves but the *.vercel.app certificate does not cover it (SSLError hostname mismatch). Anyone linking/sharing the www form hits a browser warning.
- **Low — HSTS lacks includeSubDomains and preload.** Strict-Transport-Security is max-age=31536000 only (next.config.ts); transport_check.py flags includeSubDomains missing and preload requirements unmet.
- **Low — Sitemap lastmod only present on blog posts (12/40 URLs).** app/sitemap.ts sets lastModified only for blogRoutes; static, Austin, service and case-study routes omit it. sitemap_discovery.py confirms lastmod_count=12 of 40.
- **Low — CSP relies on 'unsafe-inline' for scripts and styles.** transport_check.py flags 'unsafe-inline' in script-src. This is driven by the beforeInteractive theme-init inline script in app/layout.tsx and Next/style requirements.
