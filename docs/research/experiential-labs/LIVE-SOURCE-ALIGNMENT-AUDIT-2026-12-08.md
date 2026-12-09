# Corvix — live Experiential Labs alignment audit

**Audit date:** 2026-12-08  
**Reference:** <https://www.experientiallabs.ai/>  
**Local preview:** `http://127.0.0.1:3011`  
**Browser:** Playwright MCP, Chromium  
**Viewport baselines:** 1440 × 1000 desktop; 390 × 844 mobile

This audit supersedes the older measurements in `VISUAL-COMPARISON.md` and `DESIGN-TOKENS.md` for the *current* live source. The live Experiential Labs site has evolved into an AI gateway product site; those older docs were captured against an earlier state. This pass re-measured the current reference instead of treating historical screenshots as current.

## 1. Current source measurements

| Anchor | Experiential Labs source | Corvix after alignment |
|---|---:|---:|
| Sticky header, desktop and mobile | 68px | 68px |
| Desktop page canvas | x=80, width=1280 | x=80, width=1280 |
| Desktop hero H1 | x=120, y≈200, width=658; 60.48px / 62.9px | x=120, y=200, width=658; 60.48px / 62.9px |
| Split hero supporting column | x=850, width=470; 72px column gap | x=850, width=470; 72px column gap |
| Included/capability rail | x=80, y≈416.7, width=1280, height≈55 | x=80, y≈416.8, width=1280, height=57 |
| Workspace / preview panel | x=120, y≈532, width=1200, height=678 | x=120, y≈531.8, width=1200, height=678 |
| Mobile H1 at 390px | x=20, y=186, 38px / 39.52px | x=21, y=186, 38px / 39.52px |
| Mobile included rail | y≈522, full width | y=522, full width |
| Mobile header | 68px | 68px |

Source page colors were sampled from computed styles: light background `#FFFFFF`, main ink `#0F110F`, muted text `#6B6E6B`, green `#168A49`, and dark footer `#111311`. The source dark appearance uses near-black surfaces, `#EDEDED` primary text, `#8B8F8B` muted text, and the same restrained green accent. Typography uses Schibsted Grotesk for the primary interface and JetBrains Mono for utility labels.

## 2. Mismatch ledger and corrections

| Area / page family | Before | Correction made | Result |
|---|---|---|---|
| Shared mobile header — all routes | 218px tall, leaving a large empty band | Restored the source's 68px header; re-anchored the mobile menu to 68px | Mobile header now matches the reference height; menu begins exactly below it |
| Shared page canvas — all routes | Main content had no consistent centered frame | Added a centered 1280px main canvas with hairline side borders; kept the header full width | Desktop page frame starts at x=80 and content gutters align at x=120 |
| Homepage desktop | Hero title, capability strip, and workspace sat too high / had different spacing | Recalibrated hero padding, eyebrow spacing, band geometry, and preview spacing | H1, strip, and preview now align within about 0–2px of source anchors |
| Homepage mobile | H1 too large; service rail overflowed its parent and used implicit narrow tracks | Set 38px / 39.52px H1, explicit single-column full-width rail, and corrected hero rhythm | H1 y=186; rail y=522; no horizontal clipping |
| Homepage headline | Plain text headline | Added the source-style solid green marker treatment to “software” | Matches the source's one-phrase green highlight while keeping Corvix copy |
| About / blog / article / case-study templates | Editorial headings began around y=168 | Recalibrated template top padding to 100px | Desktop H1 begins around y=196, aligned to the reference's editorial heading anchor |
| Standard service, portfolio, and contact templates | Page shell top spacing was slightly compressed | Adjusted page-shell top padding and shared container gutters | Split H1 / supporting-copy layout starts around y=194–196 |
| Light and dark tokens | Dark neutrals and button text did not consistently mirror the reference palette | Matched near-black, muted gray, hairline border, green button fill, and white CTA text | Same hierarchy in both modes; green CTA remains consistent |
| Footer | Corvix link groups/content differ from source | Kept Corvix's real five-column link inventory and aligned it to the framed canvas | Layout treatment matches; footer height remains content-driven and intentionally shorter |

The mobile capability rail is 262px high on Corvix because it contains a heading row plus **four** real service categories. The source rail is about 210px because it contains a heading plus **three** included-model rows. This 52px height difference, and the corresponding later start of Corvix's workspace preview, is content-driven rather than a spacing defect.

## 3. Route coverage

All **38 generated public routes** were opened directly in the clean Playwright session at 1440 × 1000 in both light and dark modes. Every route passed the following checks: the page rendered meaningful content, had exactly one `main h1`, retained a 68px header, had no horizontal overflow, no framework error overlay, and zero complete-but-failed images.

Coverage included:

- Home, About, Services index, all four service details, Portfolio, Contact
- Blog index, all 12 articles, all three categories, and page 2
- All four case studies
- Austin location hub and all four local service pages
- Privacy, Terms, and Disclaimer

Responsive sample coverage was also run at 390 × 844 for the homepage in both modes and for About, Services, Portfolio, Blog, Contact, and a Case Study in both modes. The mobile route samples all passed the no-overflow / content / one-H1 / 68px-header checks.

## 4. Interaction checks

| Interaction | Evidence / result |
|---|---|
| Mobile hamburger | Opens six links; panel top equals header bottom at 68px; body scroll locks; Escape closes and restores scroll |
| Desktop Explore menu | Opens Austin, Business setup, and Contact links; Escape closes it |
| Project workspace tabs | Services, Selected work, and How we work update the active view and heading |
| Service picker | Selecting Mobile App Development changes the detail and `aria-pressed` state |
| Portfolio search | “Raza” returns one of four projects; Clear filters restores all four and featured sorting |
| Featured blog carousel | Next changes the counter from 01 / 03 to 02 / 03 and updates the article title |
| Contact form | Name, Email, and Message are required; empty form fails native validity checks; no external submission was sent during QA |
| Theme toggle | Light/dark palette changes correctly and stores the selection in localStorage |

## 5. Build and browser QA

- `npm run lint` — pass
- `npm run build` — pass; Next.js generated all 43 build route entries
- Playwright clean-session console — 0 errors after the final preview restart
- Mobile and desktop screenshot captures reviewed at the dimensions listed above

The first preview process emitted transient missing-client-manifest errors because the build output was replaced while that process was still running. The preview was restarted after the build completed; the final single-tab route sweeps ran on that fresh process and returned cleanly. Source-site analytics/preload warnings and the expected browser-automation PostHog bot-filter warning are not Corvix application errors.

## 6. Screenshot evidence

Captured destination screenshots are stored in `docs/design-references/experiential-labs-live-2026-12-08/`:

- `home-desktop-light-1440.png`
- `home-desktop-dark-1440.png`
- `home-mobile-light-390.png`
- `home-mobile-dark-390.png`
- `about-desktop-dark-1440.png`
- `services-desktop-dark-1440.png`
- `portfolio-desktop-dark-1440.png`
- `blog-desktop-dark-1440.png`
- `contact-desktop-dark-1440.png`

## 7. Intentional differences / remaining scope

Corvix keeps its own brand, service taxonomy, project names, case studies, legal pages, copy, and interactive workspace. It does not copy Experiential Labs' specific AI model inventory, pricing claims, API examples, or product-only routes, and it does not create fake equivalents for source routes that have no Corvix function. The remaining layout height differences in content-heavy areas are primarily caused by different content volume and link inventory. Production deployment completed successfully on 2026-12-08. The production alias is `https://corvix-pi.vercel.app`; deployment inspect URL: `https://vercel.com/alibuildswebsites-projects/corvix/FWdVRF6mNtj5C37LFLNURAanei3L`. Post-deploy Playwright smoke checks passed on home, Services, Blog, Contact, and a Case Study; desktop light, desktop dark, and mobile dark were verified with no overflow, missing content, or console errors.
