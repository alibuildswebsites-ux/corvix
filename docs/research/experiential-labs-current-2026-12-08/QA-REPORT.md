# Corvix visual transplant — final QA report

**Reference:** `https://www.experientiallabs.ai` (live inspection on 2026-12-08)  
**Destination:** Corvix repository, branch `experiential-labs-design-transplant`  
**Preview:** `http://127.0.0.1:3011`  
**Screenshots:** `docs/design-references/experiential-labs-current-2026-12-08/`  

## Summary

- Re-aligned shared structure and route-specific layout patterns to the current live source while preserving Corvix's copy, service catalogue, blog posts, portfolio projects, legal content and working Formspree contact flow.
- Fixed the footer's 1280px-spread box-shadow that painted over preceding page content, making light pages appear dark; the footer is now a true full-width surface.
- Refined About, Contact, Services, Blog and legal page introductions and composition; re-captured light/dark desktop/mobile screenshots after entrance motion settled.

## Page-family changes

- **Home:** retained the source-matched split hero, 68px header, capability strip and console geometry; no unnecessary rewrite.
- **About:** heading constrained to the source's 820px measure while preserving the left editorial edge.
- **Contact:** single-column editorial intro aligned to the source company/contact pattern; original required form fields, Formspree action and validation remain.
- **Services:** service index now uses an asymmetric 7/5 then 5/7 card grid, with a single-column mobile fallback.
- **Service detail:** split introduction, deliverables, CTA and related-reading structure retained and verified.
- **Portfolio/case studies:** existing Corvix project inventory, search/filter/sort, empty state and factual project details preserved.
- **Blog:** topic rail, featured-story structure, real-data topic panel, category chapters, archive/pagination and article reader verified.
- **Legal:** Privacy, Terms and Disclaimer use one 680px centered reading measure and common title/updated-date layout.
- **Austin:** location hub and four service pages retain destination content and use the shared editorial/service structure.

## Browser test results

| Check | Result |
|---|---|
| Generated content routes | 38 routes checked in light and dark (76 route states) |
| Route status | All returned HTTP 200 |
| H1/main/footer landmarks | Present, exactly one main H1 per checked route |
| Header height | 68px across checked routes |
| Horizontal overflow | None in route checks |
| Responsive boundary checks | 42 states: 375px, 768px and 1024px across 7 core routes × 2 themes |
| Framework overlays / page errors / browser console | 0 in route matrix |
| Loaded broken images | 0 in route matrix; screenshot pages were image-decoded before capture where needed |
| Screenshot evidence | 76 screenshots across 19 templates × light/dark × 1440/390px; 8 desktop templates additionally full-page |
| Theme persistence | Light → dark → reload → dark persisted (separate context without a test bootstrap override) |
| Mobile nav | Opens, focuses first link, locks body scroll; Escape closes and restores focus/scroll state |
| Desktop Explore menu | Opens; Escape closes and restores trigger focus |
| Home console | Overview/Services/Selected Work/How We Work views and service selection update correctly |
| Portfolio | Search, no-match empty state, clear/reset restore all 4 projects |
| Blog carousel | Next moves to the next article and updates the counter |
| Contact form | Native required-field validity and POST endpoint verified; no real submission made |
| Build/lint | `npm run lint`, `npm run build` (Webpack; 43 static/SSG entries), `git diff --check` passed before the final Contact/Blog title refinements; rerun after those refinements is pending below |

## Final build and production release

- Final local `npm run lint`: passed.
- Final local `npm run build` using `next build --webpack`: passed; 43 static/SSG entries generated.
- Final `git diff --check`: passed.
- Vercel production deployment: Ready; deployment URL `https://corvix-mmlpxqg0b-alibuildswebsites-projects.vercel.app`; aliased to `https://corvix-pi.vercel.app`.
- Production Playwright smoke test: 11 representative routes × 2 themes = 22 live states, all HTTP 200; correct body theme, 68px header, one H1, main/footer landmarks, full-width footer, no horizontal overflow, and zero page/console errors.

## Evidence files

- `DESIGN_TOKENS.md` — source tokens and responsive measurements.
- `ROUTE_MAP.md` — source-to-Corvix structural mapping and intentional source-only exclusions.
- `COMPONENT_INVENTORY.md` — shared and route-specific components/interactions.
- `PAGE_TOPOLOGY.md` — route page structures from top to bottom.
- `INTERACTIONS.md` — interaction/accessibility contract.
- `MISMATCH_LEDGER.md` — identified visual mismatches and corrections.
- `source/` — 40 source screenshots (10 source routes × 2 themes × 2 sizes).
- `after/` — 76 destination screenshot captures and `final-qa.json`.
- `comparison-*-desktop.jpg` and `comparison-*-mobile.jpg` — source (left) vs Corvix (right) screenshot montages.

## Intentional deviations and limitations

- Experiential Labs is currently an AI gateway product, while Corvix is an agency. Source pricing, model usage, account/billing, API credential, security platform and sign-in flows are not invented in Corvix.
- Source `/case-studies` currently returns 404; Corvix's portfolio and case-study detail routes remain grounded in its actual projects.
- Content length and route-specific sections differ where Corvix's real content differs; this is visual-structure alignment, not a literal content/brand copy.
- No formal axe/WCAG conformance audit or live Formspree submission was performed.
