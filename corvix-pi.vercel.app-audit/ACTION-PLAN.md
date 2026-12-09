# Corvix — Action Plan

Companion to `FULL-AUDIT-REPORT.md` (audit date 2026-12-09, health score **67/100**). Every task carries Priority, Surface, Effort, Unblocks/Depends-on, a Verify/Falsify check, and a Leading indicator.

## Quick Wins (Days 1–7)

| # | Task | Priority | Surface | Effort | Unblocks / Depends on | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | Add `og:image` + `og:url` to every layout/`generateMetadata` template (fixes the 33 missing og:images / 17 missing og:urls; `/blog` og:url mismatch) | High | Codebase/CMS | Low | Depends on: nothing. Unblocks: share CTR, social presentation | Re-check all 40 sitemap URLs: og:image present and og:url == canonical on every indexable page; page_checks og findings = 0 on sampled templates | og completeness 33/40 → 40/40 missing-image count |
| 2 | Apply `fixes/04-titles-and-descriptions.csv` (6 short titles, 9 short descriptions incl. `/privacy` 59-char description) | Medium | Codebase/CMS | Low | Depends on: nothing | Re-crawl: 0 titles <30 chars, 0 descriptions <120 chars | Short-metadata count → 0 |
| 3 | Publish entity `@graph` (fixes/01) in root layout; add BreadcrumbList pattern (fixes/02) to service/blog/Austin templates; link provider/creator nodes by `@id` | High | Codebase/CMS | Low | Depends on: nothing (use current origin; regenerate `@id` bases after domain migration). Unblocks: entity resolution | Rich Results Test: one connected graph; BreadcrumbList validates on sampled pages | Validator errors = 0; connected-graph present on all templates |
| 4 | Add truthful `lastModified` to sitemap routes (from content-change dates/git history — never auto-today) | Low | Codebase/CMS | Low | Depends on: nothing | `sitemap_discovery.py`: lastmod coverage up, `lastmod_invalid_count` = 0 | lastmod 12/40 → ≥38/40 with valid dates |
| 5 | Owner decision + publish Content-Signal in robots.txt (fixes/03 draft: `search=yes, ai-input=yes, ai-train=no`) | Low | Hosting/DNS | Low | Depends on: owner training-policy decision | `agentic_check.py` content-signal = pass | Signal live in production robots.txt |
| 6 | Homepage answer block + single primary-offer hierarchy (fixes/05 §1); fix "Austin-based" vs "remote-first" terminology to one phrase | Medium | Codebase/CMS | Low | Depends on: owner picks primary offer. Unblocks: citability, SXO clarity | First-100-words extract states one primary offer; terminology consistent sitewide (grep) | Grounding-check citability on recheck |

## Strategic Investments (Weeks 2–8)

| # | Task | Priority | Surface | Effort | Unblocks / Depends on | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 7 | **Owned-domain migration**: register/attach domain, `NEXT_PUBLIC_SITE_URL`, 301 every path from `corvix-pi.vercel.app`, apex+www TLS, domain property in GSC, resubmit sitemap | High | Hosting/DNS | Medium | Depends on: owner domain purchase. Unblocks: Tasks 10, 12, entity sameAs credibility, professional email | `transport_check.py` clean on new host; old host single-hop 301s; canonical/og/sitemap host = owned domain | % of canonicals on owned domain → 100% |
| 8 | Expand 5 case studies to 600–900 words (challenge → approach → stack/role → verified outcome-or-explicit-scope) | High | Codebase/CMS | High | Depends on: project records from owner (no invented metrics) | Re-crawl word counts ≥600 per case study; page_checks thin-content cleared | Case-study median words 126 → ≥600 |
| 9 | Deepen top-3 blog posts to 1,200+ words (AI agents Austin, RAG, Texas LLC) + Sources sections sitewide; retitle/refresh the "Next.js 15" post; add `dateModified` discipline | High | Codebase/CMS | High | Depends on: nothing (primary sources already used on legal posts as the pattern) | page_checks word counts; every post renders Sources; no superseded-version titles | Guide median words ~390 → ≥800 (top-3 ≥1,200) |
| 10 | Connect GSC + CrUX on the owned domain; record p75 LCP/INP/CLS baseline; then bundle/CSS prune pass (dual animation libs, dead components, 2,848-line stylesheet) | High | Hosting/DNS | Medium | Depends on: Task 7 | Field CWV recorded per template; chunk-size before/after table; no lab regression | p75 CWV pass rate per template tracked weekly |
| 11 | Named author/reviewer bios + About people section (owner-confirmed names/credentials only); link from Article schema | Medium | Codebase/CMS | Medium | Depends on: owner-supplied facts | Articles show named author/reviewer; zero unconfirmed credentials published | Posts with named human byline → 12/12 |
| 12 | Per-post OG/cover images + Article image/publisher-logo/dateModified; Service schema enrichment from `data/services.ts`; FAQPage mirrors on Austin pages | Medium | Codebase/CMS | Medium | Depends on: Task 3 (@id graph), Task 9 covers decision | Validator: complete Article/Service/FAQPage on sampled URLs | Schema completeness checklist per template |
| 13 | Pricing/engagement expectations block (owner-confirmed engagement models only) + Texas LLC cost-breakdown section | Medium | Codebase/CMS | Medium | Depends on: owner-confirmed ranges (never invented prices) | Pages render expectations block; formation-fee question answered with verified SOS figure | BOFU pages answering cost/how-it-starts = all service pages |
| 14 | Internal-link pass: homepage/services/blog Austin content → each Austin subpage (currently 1 inlink each); dedicated startup-MVP page decision | Medium | Codebase/CMS | Low | Depends on: nothing | Re-crawl: Austin subpages ≥3 contextual inlinks; 0 orphans maintained | Min inlinks on transactional pages 1 → ≥3 |
| 15 | Off-site entity cleanup (fixes/05 §3): confirm/align LinkedIn company, GitHub org profile website, GBP only if eligible with real facts; earn 2–3 third-party mentions | Medium | Off-Site Accounts | Medium | Depends on: Task 7 (owned domain), owner account access | Profiles show identical name/website/email; grounding recheck cites owned domain | Brand-query entity cluster dominant on recheck |

## 30-Day Recheck Protocol — **2027-01-08**

Re-run exactly these checks and compare against this audit's baselines:

1. **Assistant visibility:** re-run the same 6 grounding queries (2 brand, 1 category, 3 use-case) as a Search & Entity Grounding Check (WebSearch Proxy). Success threshold: site cited on ≥1 category/use-case query (baseline: 0/4 non-brand).
2. **Crawl:** `crawl_site.py` — 0 broken internal links, 0 orphans, crawl_complete; word-count floors (case studies ≥600w, services index ≥300w); duplicate titles/descriptions/H1s = 0.
3. **Metadata completeness:** all sitemap URLs re-checked — og:image 40/40, og:url == canonical 40/40, 0 titles <30 chars, 0 descriptions <120 chars.
4. **Structured data:** Rich Results Test / validator on homepage (entity graph), one Service page, one Article, one case study.
5. **Transport:** `transport_check.py` on the (new) production host — TLS verified incl. www, single-hop redirects, HSTS posture.
6. **Sitemap:** `sitemap_discovery.py --expand` — URL count reconciles with crawl, duplicates/invalid = 0, lastmod coverage reported.
7. **Agentic:** `agentic_check.py` — Content-Signal pass (if Task 5 shipped), llms.txt format notes cleared, server-rendered pass retained.
8. **Field performance (if Task 10 shipped):** GSC/CrUX p75 LCP <2.5s, INP <200ms, CLS <0.1 per key template; otherwise record "still unmeasured" explicitly — do not estimate.
9. **Score:** recompute the weighted health score from the 7 categories; publish the delta vs **67** with per-category movement and what caused it.

If Tasks 1–6 (Quick Wins) are not shipped by 2027-01-08, the recheck records each as still-open with its original evidence — the score does not move on intention, only on re-measured output.
