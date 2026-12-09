# Live source route map → Corvix destination families

The source was re-checked live on 2026-12-08. Its route set and product context differ from the older reference that informed the initial transplant. Route mapping is structural, not a transfer of source content or functionality.

| Source reference | Corvix destination | Visual pattern adapted |
|---|---|---|
| `/` | `/` | Split marketing hero, capability strip, workspace presentation, asymmetric sections, CTA, footer |
| `/about` | `/about` | Company/editorial title and readable company narrative |
| `/blog` | `/blog`, `/blog/category/[category]`, `/blog/page/[page]`, `/blog/[slug]` | Topic navigation, featured article, category chapters, compact archive, long-form reading layout |
| `/contact` | `/contact` | Direct enquiry hierarchy, contact details and accessible form |
| `/privacy` | `/privacy` | Narrow legal-document column and clear section hierarchy |
| `/terms` | `/terms` | Narrow legal-document column and clear section hierarchy |
| `/pricing` | `/services` and `/services/[slug]` (structure only) | Tiered/comparison hierarchy is not copied; actual Corvix service descriptions and deliverables remain authoritative |
| `/cyber`, `/train`, `/enterprise` | `/services/[slug]` and Austin service pages (structure only) | Split feature introductions, editorial feature sections and clear CTA hierarchy; no fake platform features/metrics |
| Source `/case-studies` | `/portfolio` and `/case-studies/[slug]` | Source `/case-studies` index currently returns 404; Corvix portfolio remains based on real project records |
| Shared source shell | All Corvix routes | 68px sticky header, Schibsted Grotesk, green accent, centered 1200px content system, full-bleed dark footer |

Corvix-only routes preserved: `/services`, `/services/[slug]`, `/portfolio`, `/case-studies/[slug]`, `/blog/category/[category]`, `/blog/page/[page]`, `/disclaimer`, and the Austin location hub plus four service routes. Source-only account, model usage, billing, setup prompt, security, and provider flows have no Corvix counterpart and are not fabricated.
