# Corvix — Full SEO Audit

**Site:** https://corvix-pi.vercel.app/ · **Audit date:** 2026-12-09 · **Method:** Claude-SEO `/seo audit` workflow (Stage-0 fetch-once crawl + bundled scripts + codebase inspection of `/root/Desktop/corvix`)

## 1. Executive verdict

Corvix has a technically clean, fully crawlable site — 41/41 pages return 200 with self-referencing canonicals, a valid 40-URL sitemap, strong security headers, valid JSON-LD on every sampled template, and a production build that passes TypeScript with zero errors — but that engineering quality is carrying almost no search weight: the canonical identity lives on an **unowned `*.vercel.app` subdomain in a crowded "Corvix" name space**, the proof and guide content is too thin to earn rankings (median case study ≈126 words, median blog post ≈390 words), and social/entity metadata is systematically incomplete (og:image missing on 33 of 40 sitemap URLs).

**SEO Health Score: 67/100** · **Business type:** Agency / professional service (software & AI development, with Austin local-service pages and business-formation support) · **Single biggest lever:** move the site to an owned domain and unify the entity graph around it — that one migration unlocks brand trust, Search Console domain data, email identity, credible sameAs/schema identity, and clean www/TLS behaviour at once.

**Top 3 blockers**

1. **Borrowed identity.** `SITE_URL` defaults to `https://corvix-pi.vercel.app` (`lib/site.ts`); every canonical, sitemap entry and JSON-LD URL uses it, while corvix.com/.co/.ca/.tech belong to unrelated entities found in brand SERPs.
2. **Thin proof and guide content.** 19 of 41 pages measure under 300 words; all five case studies measure 123–172 words with capability lists but no challenge/approach/outcome sections, and the 12 blog guides (313–465 words) are half to a third the depth their titles promise.
3. **Incomplete share/entity metadata + zero field measurement.** og:image is missing on 33/40 sitemap URLs and og:url on 17, the organisation entity has no `@id`/`sameAs` (and uses an apple-touch icon as its logo), and no GSC/CrUX/PSI credentials exist — so neither social presentation nor Core Web Vitals can currently be verified in the field.

## 2. Coverage & data limitations (read this first)

| Item | Value / status |
|---|---|
| Pages crawled | **41** (complete crawl, `crawl_complete: true`, truncated: false, 0 errors, 0 robots-skipped) |
| HTML pages | 41 |
| Sitemap URLs | 40 (valid urlset, 0 duplicates, 0 invalid; +1 intentionally-noindex `/blog/page/2` crawled but correctly excluded from sitemap) |
| Crawl target | Live production `https://corvix-pi.vercel.app/` on 2026-12-09; the on-disk project also builds clean (46 static routes, `npm run build` exit 0, 2026-12-09) |
| Tools used | `render_page.py`, `crawl_site.py`, `sitemap_discovery.py --expand`, `transport_check.py`, `page_checks.py` (homepage + 6 templates), `keyword_discover.py` (autocomplete **disabled**), `agentic_check.py`, `analyze_visual.py` + desktop/mobile screenshots, `content_quality.py`, WebSearch spot-checks |
| Unavailable | GSC, GA4, CrUX, PageSpeed API (no credentials — `google_auth.py` Tier −1); DataForSEO; Moz/Bing backlinks (Tier 0, Common Crawl cache empty); local Lighthouse (Chrome launch failed in the audit environment) |
| Keyword volumes | **Unmeasured.** All numeric volume/difficulty/rank fields are `null` (strict-null rule); difficulty/opportunity are qualitative SERP inferences |
| Assistant visibility | WebSearch-proxy grounding check only — not a live assistant scrape |
| Environment note | Screenshots/renders ran with Chromium's sandbox disabled because the audit host runs as root (tool warning). This affects the audit environment, not the site |

Full raw evidence is in `raw/` (`crawl-summary.json`, `homepage.json/html`, `sitemap-discovery.json`, `transport.json`, `page-checks-*.json`, `agentic.json`, `visual.json`, `keyword-discovery.json`, `content-quality-home.json`); per-category findings are in `findings/*.md|.json`.

## 3. Weighted score breakdown

| Category | Score | Weight | Weighted | Top takeaway |
|---|---:|---:|---:|---|
| Technical SEO | 88 | 22% | 19.4 | Exemplary crawlability/headers/canonicals; deductions are domain ownership, www TLS, HSTS scope, sitemap lastmod |
| Content Quality | 56 | 23% | 12.9 | Honest, well-bounded service/legal copy, but thin case studies, shallow guides, no named authors |
| On-Page SEO | 66 | 20% | 13.2 | Unique titles/meta/H1s everywhere; og:image/og:url systemically missing, 6 short titles, 9 short descriptions |
| Schema / Structured Data | 54 | 10% | 5.4 | Valid everywhere, fragmented everywhere: no `@id` graph, no BreadcrumbList, minimal Article/Service |
| Performance (CWV) | 68 | 10% | 6.8 | Static + fast-by-construction proxies (76 KB HTML, ~21.6 KB gz CSS, WebP imagery); **field CWV unmeasured** |
| AI Search Readiness | 62 | 10% | 6.2 | llms.txt + server rendering pass; entity collisions and zero category-query citations hold it back |
| Images | 70 | 5% | 3.5 | Complete alt text and efficient WebP; no blog covers, og:image gaps, generic alt pattern |
| **Total** | | **100%** | **67.3 → 67** | |

Synthesis (10-principle framework, condensed): *Perceive* — the crawl facts above. *Think* — first principle: search systems reward a single, owned, consistently-described entity; Corvix currently describes several disconnected fragments on borrowed land. *Connect (system)* — the owned-domain migration is the keystone: it unblocks domain-level GSC/CrUX data, credible sameAs, professional email, and TLS/www hygiene in one change. *Accept* — falsifiable thresholds are set in the 30-day recheck (og completeness 100%, word floors, crawl cleanliness, grounding citations). *Act/Grow* — leading indicators to watch weekly in GSC once connected: impressions on the owned domain, Austin service-page queries, and branded-click share vs same-name entities.

## 4. Keyword opportunities & PAA/questions

Volumes are unmeasured (no GSC/DataForSEO/Ahrefs). `est_difficulty`/opportunity are inferred from 2026-12-09 SERP crowding.

| Keyword | Intent | Target URL | Opp. | Recommended action |
|---|---|---|---|---|
| AI agent development Austin | Commercial | /locations/austin-tx/ai-development | High | Optimize existing URL |
| Custom AI agents for business | Commercial | /services/ai-integrations | Medium | Optimize existing URL |
| Secure RAG architecture knowledge base | Informational | /blog/rag-architectures-secure-knowledge-bases | High | Optimize existing URL (deepen) |
| Software development agency Austin | Commercial | /locations/austin-tx | High | Optimize existing URL |
| Web development agency Austin (Next.js/React) | Commercial | /locations/austin-tx/web-development | High | Optimize existing URL |
| Mobile app development Austin | Commercial | /locations/austin-tx/mobile-app-development | Medium | Optimize existing URL |
| React Native development Austin | Commercial | /locations/austin-tx/mobile-app-development | Medium | Optimize existing URL |
| Texas LLC formation Austin guide | Informational | /blog/texas-llc-formation-austin-startup-guide | Medium | Optimize existing URL |
| EIN application non-resident founders | Informational | /blog/ein-roadmap-us-business-non-residents | Medium | Optimize existing URL |
| Wyoming LLC for global founders | Informational | /blog/engineering-logic-wyoming-llc-global-founders | Low | Optimize existing URL |
| Business automation integrations agency | Commercial | /services/business-automation | Medium | Optimize existing URL |
| AI agents vs chatbots architecture | Informational | /blog/autonomous-agents-vs-chatbots-architectural-shift | Medium | Optimize existing URL |
| Next.js production performance / Core Web Vitals | Informational | /blog/zero-shift-design-optimizing-cls | Medium | Optimize + consolidate with Next.js 15 post |
| React 19 production guide | Informational | /blog/anatomy-production-ready-react-19-app | Low | Optimize existing URL |
| Technical SEO / website growth services | Commercial | /services/growth-infrastructure | Low | Optimize existing URL |
| US business formation support for founders | Transactional | /services/business-setup | Medium | Optimize existing URL |
| Startup MVP development Austin | Commercial | — (gap) | Medium | Create dedicated page |
| SaaS product development agency | Commercial | /portfolio (interim) | Low | Create dedicated page |

**Questions (question-mining fallback — live PAA boxes are hidden in WebSearch):**

| Question | Answered on site? | Target |
|---|---|---|
| How does a remote-first partner serve Austin teams? | Yes (Austin hub FAQ) | /locations/austin-tx |
| How does Corvix handle AI data privacy for Austin enterprises? | Yes (Austin hub FAQ) | /locations/austin-tx |
| Can Corvix help international founders form a Texas business? | Yes (hub + business-setup page, with FinCEN link + not-legal-advice boundary) | /locations/austin-tx/business-setup |
| Do non-residents need an SSN to get an EIN? | Yes (EIN guide, Form SS-4 handling) | /blog/ein-roadmap-us-business-non-residents |
| What is the difference between AI agents and chatbots? | Yes (comparison post) | /blog/autonomous-agents-vs-chatbots-architectural-shift |
| How much does it cost to form an LLC in Texas? | **No** (franchise-tax threshold covered; formation fee never stated) | /blog/texas-llc-formation-austin-startup-guide |
| What does an Austin web engagement cost / how long does it take? | **No** (only Terms §3 covers proposals generically) | /services/web-development |
| Which stack do Austin founders choose for Next.js 16 + RAG? | Yes (Austin tech-stack post) | /blog/austin-tech-stack-nextjs-16-rag-pipelines |

## 5. Competitor snapshot (WebSearch, 2026-12-09) & content gaps

Competitors selected by SERP overlap on Austin AI/web category queries: **codestreaks.com, lonestarcoders.com, desss.com**. Corvix appeared in **none** of the returned top results for the three category/use-case queries tested.

| Dimension | Corvix | Competitors | Winner |
|---|---|---|---|
| Dedicated Austin service pages | 5 Austin pages | Multiple Austin service/tech pages each | Competitors |
| Local entity proof | "Austin-based/remote-first" claims; no address/phone/GBP signals | DESSS publishes an East Austin office address; Codestreaks claims Austin base | Competitors |
| Proof & outcomes | Case studies ~126 words, scope-only | Delivered-systems/sector claims on service pages | Competitors |
| Pricing transparency | None anywhere | Category SERPs surface fixed-price/all-in offers | Competitors |
| AI content depth | 12 posts × ~390 words, no covers | Dedicated Austin AI/agent pages | Competitors |

**Prioritized content gaps:** (1) pricing/engagement-model expectations (BOFU, High); (2) verified case-study outcomes (BOFU, High); (3) AI use-case-by-industry pages (MOFU, Medium); (4) Austin local-proof hub within GBP rules (MOFU, Medium); (5) Texas LLC formation-cost breakdown (TOFU, Medium).

## 6. AI / agentic readiness, grounding check & entity consistency

**Crawler matrix (robots.txt):** `*` group allows all (200, reachable); no named AI groups, no Content-Signal declared → draft generated at `fixes/03-robots-or-llms.txt` (`search=yes, ai-input=yes, ai-train=no` — owner must confirm the training stance before publishing). User-triggered agents: nothing blocked at root. Hidden AI-directive text: none found on any crawled page.

**Agent-readiness checks (`agentic_check.py`):** P0 — server-rendered content **pass** (644 words without JS), robots reachable **pass**, named AI groups *info*. P1 — llms.txt **pass** (plus `llms-full.txt`, 200), user-agent behaviour pass, Content-Signal *info*, Markdown delivery *info* (`/index.md` 404 — optional for a server-rendered site). P2/P3 — WebMCP entry point and every `/.well-known/*` discovery file **N/A** (expected: no API/OAuth/commerce surface); the single contact form is unannotated (info). **Lighthouse Agentic Browsing fraction: unavailable** — local Lighthouse could not launch Chrome in this environment and no PSI key is configured; nothing here is estimated.

**Search & Entity Grounding Check (WebSearch Proxy), 2026-12-09** — brand queries surfaced this site (`corvix-pi.vercel.app`, its `/about`, `/locations/austin-tx`, `/privacy`) alongside the LinkedIn presence, always inside the same-name crowd. All three category/use-case queries (Austin AI agents, Austin Next.js hiring, Texas LLC formation) returned **zero** Corvix citations. No factual errors about Corvix were observed in returned snippets; the errors are absence and ambiguity, not misinformation.

**Off-site entity consistency:**

| Surface | Finding |
|---|---|
| Owned domain | None — canonical host is `corvix-pi.vercel.app`; business email is a gmail address |
| Same-name collisions | corvix.co (Colombia), corvix.ca (Canada), corvix.tech, corvix.com (for sale), ThemeForest "Corvix" theme, Corvx/Cvorix firms |
| LinkedIn company | Slug `crovixlabs` ("Crovix Labs") carries this site's email/website in its snippet — ownership/name unconfirmed (owner action, fixes/05) |
| LinkedIn founder | Profile matches (Corvix from Apr 2026) but the person is never named on the website |
| GitHub | Org `alibuildswebsites-ux` matches the repo remote/README ecosystem; profile-to-site linkage to confirm |
| Positioning | "Austin-based" vs "remote-first serving Austin" used interchangeably; no address/phone/hours published anywhere |

## 7. Top copy-paste fixes (full files in `fixes/`)

1. **Entity graph** (`fixes/01-organization-schema.jsonld`): one `@graph` with `@id` `…/#organization`, real logo asset, `sameAs` (GitHub org today; LinkedIn only once ownership/name are confirmed), replacing the unlinked ProfessionalService in `app/layout.tsx`.
2. **OG defaults everywhere** (root cause of the 33 missing og:images): give every layout/`generateMetadata` an `openGraph` with `images` + `url`, e.g. in `app/services/[slug]/page.tsx` add `images: ["/og-image.png"]` (per-post covers later) alongside the existing `url`.
3. **Short metadata** (`fixes/04-titles-and-descriptions.csv`): 12 ready rows — e.g. `/privacy` 23-char title / 59-char description → "Privacy Policy: How Corvix Handles Your Information" / 160-char description.
4. **Service + BreadcrumbList pattern** (`fixes/02-service-schema.jsonld`): provider linked by `@id`, `serviceType` from `data/services.ts`, breadcrumb trail matching the visible UI.
5. **robots.txt Content-Signal** (`fixes/03-robots-or-llms.txt`, generated by `agentic_fix.py`): publish only after the owner confirms the `ai-train=no` stance.

## 8. Category findings (evidence summary — detail in `findings/`)

**Technical (88).** Works: one-hop HTTPS (308), TLS 1.3 verified, full security-header set, valid robots/sitemap, 41/41×200, self-canonicals, GSC verification, clean static build. Findings: High — canonical host is an unowned Vercel subdomain; Low — `www.` TLS hostname mismatch, HSTS without includeSubDomains/preload, sitemap lastmod on only 12/40 URLs, CSP `unsafe-inline` (theme script).

**Content (56).** Works: boundary-honest service copy, sourced legal guidance with disclaimers, no fabricated metrics/testimonials. Findings: High — 19/41 pages <300 words, case studies ~126 words with no outcomes; High — blog guides 313–465 words vs production-guide promises, all dated 2026-03-25→04-22, only 3/12 with Sources; Medium — team-label authorship, no named people; Medium — thin hubs (`/services` 101 words); Low — stale "Next.js 15" framing on a Next.js 16 site, no `dateModified` discipline.

**On-Page (66).** Works: zero duplicate titles/descriptions, one H1 per page, descriptive anchors. Findings: Medium — og:image missing 33/40, og:url missing 17 (+1 mismatch on `/blog`); Medium — 6 titles <30 chars, 9 descriptions <120 chars (`/privacy` worst at 59); Medium — homepage intent split across three offers/CTAs; Low — generic H1s ("Blog", "About Corvix"), duplicate "Blog" H1 on paginated archive.

**Schema (54).** Works: valid JSON-LD on every sampled template with sensible type coverage. Findings: High — fragmented entities (no `@id`/`@graph`/`sameAs`; apple-touch icon as logo; gmail contact); Medium — no BreadcrumbList despite breadcrumb UI, Article without image/dateModified/publisher logo, minimal Service schema; Low — no FAQPage mirror for rendered Austin Q&A, underspecified CreativeWork for case studies.

**Performance (68, provisional).** Works: fully static routes, edge-cached, 76 KB homepage HTML, ~21.6 KB gz CSS, swap/preloaded fonts, WebP imagery, text LCP. Findings: High — **field CWV unmeasured** (no CrUX/GSC/PSI; local Lighthouse failed); Medium — shared JS chunks ≈40–69 KB gz each plus a 2,848-line stylesheet and a dual GSAP/framer-motion stack (with unreferenced `HeroCanvas`/`ProjectConsole` components in tree); Medium — fill images without dimensions; Low — unmeasured INP on kinetic/scroll-reveal interactions (reduced-motion respected).

**AI Search (62).** Works: llms.txt + llms-full.txt pass, server-rendered text, permissive robots, extractable service definitions, zero hidden directives. Findings: High — brand-name collisions + borrowed host prevent entity resolution; Medium — absent from category-query results; Low — no named AI groups/Content-Signal (draft ready), no Markdown delivery, llms.txt linked-list structure; Info — WebMCP/well-known N/A for a brochure site.

**Images (70).** Works: 0 missing alt (of 12 crawled), WebP 12–130 KB with responsive sizes, 1200×630 homepage OG image. Findings: Medium — 33/40 URLs without og:image, blog posts render zero images; Low — fill-image dimensions, repeated generic alt pattern, leftover Next scaffold SVGs and a 284 KB 512 icon in `/public`.

**Supplementary.** *Sitemap:* structurally perfect (40 unique valid URLs, 0 orphans/uncrawled); only lastmod coverage is missing. *SXO:* page types fit intent and footer mesh is strong, but Austin subpages each hang off a single hub inlink and transactional pages carry no pricing/engagement expectations. *Visual/mobile:* no overflow, touch targets pass, 16 px base type; hero CTA hierarchy competes with itself. *Local:* Austin pages make location claims with no GBP/address/phone/review signals anywhere (publish only real, staffed facts). *Backlinks:* unmeasured (Tier 0; no Moz/Bing credentials) — no referral claims are made.

---

*Artifacts: `raw/` evidence corpus · `findings/` per-category findings · `fixes/` Ready-to-Paste Fix Kit · `screenshots/` desktop/mobile captures · `audit-data.json` validated envelope (PASS) · PDF/HTML/XLSX companions generated from the same envelope.*

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Built by agricidaniel. Join the AI Marketing Hub community
🆓 Free  → https://www.skool.com/ai-marketing-hub
⚡ Pro   → https://www.skool.com/ai-marketing-hub-pro
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
