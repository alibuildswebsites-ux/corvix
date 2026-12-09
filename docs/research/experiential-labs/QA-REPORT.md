# Corvix design transplant — QA report

## Repository and build

- Working branch: `experiential-labs-design-transplant` (local changes remain uncommitted and have not been pushed to GitHub). The production release was deployed directly with Vercel CLI to the existing `corvix` project. Latest header/footer refinement deployment: `https://corvix-njnnn4kly-alibuildswebsites-projects.vercel.app` (Ready; aliased to the existing production domain).
- Original GitHub `main` branch and `origin` remote left unchanged.
- Vercel project: `alibuildswebsites-projects/corvix` (`prj_oVk2Evubutg3ztGzKcmBhIWttdic`), production deployment `dpl_4vQbFub7qBVFWijJmfsFb77sN8vq`. Status: Ready. Production alias: `https://corvix-pi.vercel.app`. Deployment URL: `https://corvix-bvtd8jpug-alibuildswebsites-projects.vercel.app`.
- `npm run lint`: passed.
- `npm run build`: passed; 43 static / SSG app entries generated.
- `git diff --check`: passed.
- `package.json` build script explicitly uses `next build --webpack`. The default Turbopack production build reused stale CSS output in this workspace (new HTML with old styles); switching the production build script to Webpack emitted the current styles and was verified against served CSS.
- Patched dependency lockfile: Next.js 16.5.1, `sharp` 0.35.6 and `source-map-js` 1.3.0. `npm audit` and `npm audit --omit=dev`: 0 vulnerabilities.
- Vercel production build also passed using its configured Node.js 24.x environment and generated all 43 static / SSG entries.
- Production preview: `http://localhost:3011`. Production site: `https://corvix-pi.vercel.app`.

## Route and content checks

- 27 representative routes audited: all returned HTTP 200.
- Each audited page exposed one H1, one main landmark, a shared body-level header and footer, a description and a canonical URL.
- No missing image `alt`, unlabeled form control, empty `href`, or `href="#"` was observed in the audited pages.
- Category, page-2 archive, and four case-study routes are generated only from actual destination post / portfolio records. No empty Local SEO category or contentless source-only route was added.
- Page-2 canonical is `/blog/page/2` and it is `noindex,follow`; category and case-study title suffixes are added once by the global metadata template.
- Corvix-owned JSON-LD, canonical base, Open Graph / Twitter image metadata, robots, favicon, manifest and existing content URLs remain in place.

## Responsive and visual checks

- Home page measured at 1440, 1024, 768, 390 and 375 CSS pixels. No horizontal overflow; the header remains 68px; navigation switches to the mobile disclosure by 768px.
- Eight representative routes (home, portfolio, contact, blog archive, one article, one case study, one service and the Austin location hub) were each checked at 1440 / 1024 / 768 / 390 / 375px: 40 combinations, zero horizontal overflow, one H1, 68px header and zero broken images.
- Measured alignment anchors: at 1440px, 1200px main content; 68px header; 15px navigation labels with 32px gaps; home H1 at x=120/y=191 with 60.48px / 62.90px / −2.42px tracking; 658px/470px hero columns with a 72px gap; 1280px footer surface with content at x=120px; first footer nav column at x=509px. At 390px, home H1 at x=20/y=186 with 38px / 39.52px / −1.52px tracking. These match the measured source geometry / type samples.
- Source / target viewport screenshots captured at identical sizes: 1440×900 desktop and 390×844 mobile. 50/50 overlays and contrast-amplified difference images are also stored in `docs/design-references/corvix-after-transplant/`; see `VISUAL-COMPARISON.md`.
- Content-driven height differences are expected: Corvix copy, destination visual assets and actual link inventory are retained, not replaced with source product copy or screenshots. The Corvix footer is shorter because its real navigation groups contain fewer entries.

## Interaction tests

- Desktop Explore dropdown: opens, exposes its real links, closes on Escape, and restores focus to the trigger.
- Mobile header keeps the project CTA, theme toggle and menu visible at 390px / 375px with no overlap; at 768px the same controls remain separated, and desktop nav returns at 1024px. Mobile menu: first-link focus, Tab / Shift+Tab trapping, Escape closure, body scroll-lock cleanup and trigger focus restoration all passed.
- Theme toggle: light/dark state updates and persists after reload.
- Portfolio: `Raza` search returns one result; React filter returns two; title ascending and descending sort orders verified; no-match empty state and reset restore all four projects.
- Contact form: explicit existing Formspree endpoint and POST method confirmed; name/email/message are required and correctly labelled; empty form fails native validity. No live submission was made.
- Theme persistence was verified after hydration/reload (light/dark `data-theme` matches the local stored choice).
- Article reading progress and existing scroll reveal / reduced-motion mechanisms remain in the code.
- Final Corvix production browser console: 0 errors.

## Accessibility scope and remaining limitations

Semantic landmarks, one-H1 structure, route-level metadata, image alternatives, link destinations, labelled forms, keyboard navigation, focus return, focus trapping, reduced-motion behavior, and live status regions were checked. An axe/WCAG conformance audit was not run; this report is not a certification of WCAG 2.2 AA conformance.

The optional `clone-website` skill was not present in the installed skill catalog. Browser-based source and destination inspection used the available persistent Playwright workflow.

## Deployment verification and security

- Live production smoke test: all 27 audited routes returned HTTP 200 on `https://corvix-pi.vercel.app`.
- Live homepage: 68px header, one H1 / main / footer, Schibsted Grotesk and JetBrains Mono loaded, no broken images, no horizontal overflow, and no production browser console errors.
- Live production interactions: portfolio search and React technology filter return expected result counts; desktop Explore disclosure and mobile navigation keyboard / focus behavior pass.
- `npm audit` and `npm audit --omit=dev`: 0 vulnerabilities after updating the lockfile.


## Header and footer alignment pass (December 2026)

- Source computed styles and geometry were re-read at 1440, 1024, 768, 390 and 375px, with additional boundary checks at 900, 800 and 600px.
- Header: 68px sticky bar; centered three-track desktop layout; two-track responsive layout; source breakpoint behavior verified at 900/800px. Corvix retains its own wordmark, theme toggle, project CTA and accessible mobile menu.
- Footer: source-matched 1280px centered dark surface, 48px top inset, 2:1 brand-to-link-column proportions, 32px desktop column gaps, five columns at desktop and two columns from tablet through mobile; full-width copyright divider. Corvix link labels and content remain destination-owned.
- Removed the footer slogan “Built for speed. Designed to scale.” and decorative arrow from the footer CTA. Verified no emoji characters or slogan remain in rendered footer text.
- Post-edit layout checked at 1440, 1024, 900, 800, 768, 600, 390 and 375px: zero horizontal overflow, header remains 68px, expected nav breakpoint, footer columns adapt as expected.
- Nine representative routes (home, About, Services, Portfolio, Blog, Contact and legal pages) returned HTTP 200 locally and on the latest live production deployment. Mobile menu still opens, focuses its first link, closes on Escape and restores focus.
- `npm run lint`, `npm run build` (43 app entries), `npm audit` and `git diff --check` passed.


## Page-by-page corrective pass (December 8, 2026)

This is a local corrective pass on the existing experiential-labs-design-transplant branch. It has **not** been deployed and has **not** been pushed to GitHub.

### Design and page fixes

- Revisited the live Experiential Labs homepage and measured its main visual anchors: Schibsted Grotesk H1 at x=120 / y=196 with a 658px column at 1440px, the capability strip at y=353, and the dashboard shell at a 1200px width with an 18px outer radius, 9px inset and 10px inner radius.
- Reworked the Corvix homepage to use the same top-page rhythm and dashboard geometry while retaining Corvix's own copy, services, work, process and projects. The updated Corvix H1 measures x=120 / y=196 / 658px; capability strip y=353; dashboard shell x=120 / y=462 / 1200×678px. The top-of-page alignment is now close to the source measurements.
- Rebuilt the dashboard panel as a working Corvix workspace with Overview, Services, Selected work and How we work views. Service selection updates the real service detail panel and the work view uses the real portfolio records and image assets.
- Added a technology / engineering-priorities layer and a closing project CTA using only capabilities and tags present in Corvix's actual data. Source product usage, model metrics, plans, integrations and prices were not fabricated.
- Recalibrated the shared PageHeader to the source's split desktop introduction and a single-column mobile stack. Aligned the About, Services, Portfolio, Contact, Blog, legal, Austin and article templates with the shared 1200px content grid.
- Rebalanced the Services index into two equal columns for its four services. Replaced the generic service detail layout with a two-column introduction / numbered deliverables hierarchy and related reading.
- Standardized the Austin service subpages on the shared page shell; removed their oversized, inconsistent top padding.
- Replaced broad light-mode text overrides with semantic theme tokens for text, cards, surfaces and borders. Added pre-hydration theme initialization so the saved theme is applied before normal page interaction. Confirmed both themes persist through reload.
- Corrected the About statistics label to the actual four core services. Testimonial surfaces and content alignment now use shared theme tokens and the common content grid.

### Post-fix browser verification

- **38 destination routes × 2 widths × 2 themes = 152 route states** checked after the final edits at 1440px and 390px. All routes returned HTTP 200. All states had one non-empty H1, a main landmark, 68px header and footer; no blank route, horizontal overflow, broken image or framework overlay was detected. The document theme matched the requested theme for every state.
- Settled-state theme and contrast samples were checked on 13 route templates in both modes (26 states): home, About, Services, service detail, Portfolio, Contact, Blog archive, article, case study, Austin hub, Austin service page, Privacy and Terms. The expected page background and primary text colors resolved in both themes.
- Responsive core templates (home, Services, Portfolio and Contact) were checked at 375px, 768px and 1440px in light and dark mode: 24 states, no overflow, one H1, correct theme, 68px header and footer.
- Source-aligned homepage measurements were checked after the final CSS pass: H1 x=120/y=196/658px; capability strip y=353/57px high; dashboard shell x=120/y=462/1200×678px; inner panel x=130/y=472/1180px wide. Console border radii measured 18px outer and 10px inner.
- Interaction checks passed: mobile menu open/focus/scroll lock/Escape/focus restoration; desktop Explore disclosure/Escape/focus restoration; all four workspace views and service selection; Portfolio text search, technology filter, sort and reset; empty and filled contact form native validity. No live contact message was submitted.
- The preview served the current Webpack-built CSS asset successfully (HTTP 200). No failed requests or page exceptions were recorded during the final interaction pass.
- npm run lint, npm run build (43 generated static / SSG entries), npm audit (0 vulnerabilities) and git diff --check passed.

### Scope and fidelity notes

The reference is an AI software product website, while Corvix is an agency site with a different service catalogue, route inventory and business content. The work matches its shared visual language and key structural measurements, not the source's product copy or product-specific pages. Source-only pricing, account, usage, model, setup and enterprise flows are not represented as fake Corvix content. This is a substantial first page-by-page correction pass; remaining content-specific detail differences should be treated as visual follow-up items rather than described as a literal content clone.

The optional clone-website skill is not installed in this project environment. The available frontend-design, app-builder, design-taste, React best-practices and frontend testing/debugging skills were used alongside the persistent Playwright browser workflow.

### Follow-up page-specific pass and final release (December 8, 2026)

This follow-up supersedes the earlier “not deployed” status above for the release described here. The previously tested homepage / shared-template changes were deployed first to Production at https://corvix-pi.vercel.app. The following page-specific improvements were then made locally and are included in the release at the end of this pass.

- Expanded all 12 individual articles with post-specific architecture, implementation, evaluation, and operational guidance. Added substantive conclusion copy to the article sections, corrected duplicate / mis-sequenced numbered sections, and removed an overconfident Wyoming cost-benefit claim.
- Corrected legacy reading-time estimates by calculating reading time from the actual article body and applying the calculation consistently on article, archive, category, and featured-post views.
- Removed unsupported performance / model-provider claims from article copy and rewrote them as implementation guidance with explicit measurement caveats.
- Re-audited all four live portfolio destinations. Replaced inaccurate project descriptions with observed product types and capabilities: personal portfolio, real-estate listing site, financial consulting site, and machine-learning demo. Case-study pages now show project type, concrete capabilities, project focus, and an explicit note that the health demo's prediction endpoint returned HTTP 404 during verification. No clinical inference capability is claimed as working.
- The five Austin location pages were checked at 1440px and 390px in both themes (20 route states). All returned HTTP 200, showed the expected H1 and page content, had no horizontal overflow or broken images, and rendered the correct light / dark body background.
- The 12 article routes and four case-study routes were checked at 1440px and 390px in both themes (64 route states). All returned HTTP 200, displayed their expected H1 and content, had no horizontal overflow or broken images, and retained the correct theme. Portfolio received additional explicit 1440px / 390px theme checks in both modes; search and machine-learning filter returned one matching result each.
- Blog featured carousel navigation was tested on mobile: first item -> second item -> first item; counter updated correctly.
- npm run lint, npm run build (43 static / SSG app entries), and git diff --check passed after the page-specific edits.
- Production deployment is performed only after this verification. No Git commit or push is part of this release.
