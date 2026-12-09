# Interaction and accessibility notes

## Shared navigation and shell

- Sticky 68px header with semantic primary navigation, current-route indication, and a destination-owned project CTA. The CTA remains visible on mobile beside the Corvix theme toggle and menu trigger.
- Desktop Explore disclosure reports `aria-expanded`, closes on Escape or outside pointer interaction, and restores focus to its trigger on Escape.
- Mobile menu animates in, updates `aria-expanded`, locks background scrolling, moves focus to its first link, traps Tab / Shift+Tab within the menu, and closes on Escape or navigation. Focus returns to the trigger when it closes.
- Light / dark theme toggle updates the root `data-theme`, exposes its state to assistive technology, and persists the selected theme in local storage.
- A skip link, a single `<main id="main">`, semantic header/footer, breadcrumb `<nav>` + ordered list, and one primary H1 are shared across routes.

## Destination-specific interactions

- Blog archive links use the actual Corvix article data; populated category pages filter existing posts, and page 2 paginates the existing 12 posts (6 per page).
- The homepage Project Console switches between Overview, Services, Selected work and How we work. Selecting a service updates the detail pane and its internal link; project items navigate to the corresponding Corvix case-study route.
- Portfolio search searches existing project titles, clients, descriptions and tags. Technology filtering uses the actual tags in `data/portfolio.ts`; A–Z / Z–A sorting operates on actual project titles. A live result count, clear control and no-match state are provided.
- Existing GSAP reveal behavior, scroll progress on articles, testimonial movement, portfolio external links, and Framer Motion navigation transitions are retained.
- Contact fields preserve the Formspree integration, native required/type constraints, honeypot, pending/success/error/retry messaging and live status region. The form uses an explicit POST fallback. QA inspected validity and action/method but did not submit a real message.
- Buttons and links lead to working internal routes, genuine external project URLs, or the existing mail contact; no `href="#"` placeholders were found in the audited routes.

## Intentionally not recreated

Experiential Labs includes product/account controls that do not map to Corvix's available services or data. Corvix therefore does not create pretend pricing tiers, subscriptions, sign-in, billing, model usage dashboards, API key flows, cookie consent or fabricated customer statistics. Search, filters and sorting are implemented only where actual Corvix content supports them. There is no invented case-study metric, review, client claim or price.

## Accessibility scope

- Visible keyboard focus styles, semantic landmarks, meaningful image alt attributes, labelled form fields, `aria-current`, `aria-expanded`, and live status messages are retained or added.
- Reduced-motion handling is present in CSS and existing GSAP reveal hooks.
- Browser tests exercised desktop dropdown Escape/focus return, mobile menu focus trap / Escape / scroll-lock cleanup, theme persistence, all Project Console views, Portfolio search/filter/sort/reset, labelled required fields and native validation.
- This browser-assisted review is not a formal axe run or certification of WCAG 2.2 AA conformance.
