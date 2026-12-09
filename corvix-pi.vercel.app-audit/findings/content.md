# Content Quality — findings

Score 56/100 (weight 23).

- **High — 19 of 41 pages are under 300 words; case studies are the thinnest.** crawl_site.py word counts: 19/41 pages <300w and 11 <200w. All five case studies measure 123–172 words (median 126 by crawl) — client/project-type/lede, scope paragraph, capability list, tags, links — with no challenge, approach, timeline, role, or outcome section (app/case-studies/[slug]/page.tsx).
- **High — Blog guides are too thin for their promised scope.** 12 posts measure 313–465 words (median 390) while titles promise production guides/blueprints (e.g. 'RAG Architectures: Implementing Secure Knowledge Bases'). All 12 are dated within 2026-03-25 to 2026-04-22 (sitemap lastmod), and only 3 carry a Sources section.
- **Medium — No named humans behind the expertise (E-E-A-T gap).** Blog authors are three team labels only ('Corvix Engineering' ×7, 'Corvix AI Lab' ×3, 'Corvix Business' ×2 in data/blogs.ts); the About page names no founders, engineers or reviewers, and there are no author pages. WebSearch shows a LinkedIn founder profile, but the site itself never names a person.
- **Medium — Thin hub and listing pages.** /services measures 101 words, blog category pages 97–192 words, /portfolio 265 words (crawl_site.py) — index pages that give searchers and AI extractors almost no answer text.
- **Low — Stale framework framing on performance content.** One post is titled 'Next.js 15 Enterprise Production Guide' while the site itself runs Next.js 16.3.1 (package.json) and another post guides readers on Next.js 16; no dateModified exists anywhere to signal review cycles.
