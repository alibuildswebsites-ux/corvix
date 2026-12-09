# Technical analysis — source and destination

- Source page is rendered as a modern React-based site with responsive CSS utilities and a GSAP-style pinned horizontal track (confirmed from runtime DOM: `data-horizontal-scroll-section`, `data-horizontal-scroll-wrap`, `data-horizontal-scroll-panel`, and a pin spacer).
- Destination is Next.js App Router + React 19 + TypeScript + global CSS, with GSAP 3.15, `@gsap/react` and a local `lib/gsap.ts` that registers ScrollTrigger.
- Chosen equivalent: GSAP ScrollTrigger using a single tween over the whole track. This preserves native vertical page scrolling and supports reverse-direction scrubbing without a custom scroll listener.
- Existing local `PortfolioRail` is confined to `/portfolio`; the homepage gets a dedicated component to avoid cross-route regressions.
