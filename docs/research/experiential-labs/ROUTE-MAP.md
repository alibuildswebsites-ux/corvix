# Experiential Labs → Corvix route and content map

Reference inspected with Playwright on 2026-12-08. The source sitemap exposes 60 URLs (marketing/product pages, blog archive/category/pagination/article routes, case studies, company and legal pages). Corvix content remains authoritative; source copy, product claims, prices, logos, and images are not reused.

## Existing Corvix routes preserved

- `/` → source homepage composition, populated with Corvix's hero, four services, four portfolio records, testimonials and project CTA.
- `/services` and `/services/[slug]` → source marketing/product page hierarchy, populated from `data/services.ts` and related Corvix blog content.
- `/portfolio` → source editorial/case-study card layout, populated from `data/portfolio.ts` and the local portfolio screenshots.
- `/blog` and `/blog/[slug]` → source blog archive/article structures, populated exclusively from `data/blogs.ts`.
- `/about`, `/contact`, `/privacy`, `/terms`, `/disclaimer` → source company/contact/legal page patterns with existing Corvix content.
- `/locations/austin-tx` and its four service subpages → source landing-page hierarchy with existing Austin content.

## New content-backed routes

- `/blog/category/[category]` → filters existing posts for the three categories with published Corvix articles: Engineering, AI, and Business. Local SEO is a declared type but currently has no posts, so no empty category route is generated.
- `/blog/page/[page]` → paginated archive; 6 existing articles per page, no generated or copied articles.
- `/case-studies/[slug]` → case-study-style details for the four existing portfolio records. These pages use only title, client, description, tags, local preview image, and the live/GitHub URLs already in `data/portfolio.ts`; no metrics or claims are invented.

## Source-only routes intentionally not created

`/setup`, `/pricing`, `/startups`, `/provider`, `/intelligence`, `/custom-models`, `/security`, `/uncensored`, `/cyber`, `/train`, `/enterprise`, `/call`, `/agents`, `/privacy-choices`, `/1ms-api`, and the source's individual blog/case-study slugs have no equivalent Corvix content or service. Relevant existing content remains available under Corvix's own routes; no blank/placeholder pages are added.

## Preservation

Dynamic service/blog paths, Austin landing pages, metadata, JSON-LD, Formspree integration, favicon/manifest, portfolio assets, `llms.txt` and `llms-full.txt` remain destination-owned. Unrelated routes are not removed.
