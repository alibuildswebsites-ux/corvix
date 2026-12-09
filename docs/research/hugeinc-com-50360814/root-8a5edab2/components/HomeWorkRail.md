# Component specification — HomeWorkRail

## Scope

Rebuild only the motion system of `https://www.hugeinc.com/` → homepage → “Our work.” within Corvix `/`. Do not copy Huge copy, images, font or brand identity. Preserve Corvix's five portfolio items and existing `/case-studies/[id]` destinations.

## Structure

- Section (`section.home-work-section`) with a stable heading area.
- View all work link → `/portfolio`.
- Overflow-hidden viewport (`.home-work-rail-viewport`).
- Single flex track (`.home-work-rail-track`).
- Five equal-width panels; each is a semantic `article` with one full-surface Next.js link to `/case-studies/${item.id}`.
- Each slide uses its existing Corvix image, client name, title, description, position number and CTA.

## Exact motion contract

- Desktop, tablet and mobile: enable the same pinned horizontal timeline when `prefers-reduced-motion: no-preference`.
- `gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: section, pin: true, start: "top top", end: () => "+=" + distance(), scrub: true, invalidateOnRefresh: true, anticipatePin: 1 } })`.
- `distance() = max(0, track.scrollWidth - viewport.clientWidth)`.
- With five slides this equals four panel widths, matching Huge's measured 5 × width track / 4 × width scroll travel.
- The same ScrollTrigger progress moves forward and backward as document scroll direction changes.
- On resize and image/layout refresh, recompute the travel distance using ScrollTrigger refresh; do not hard-code device-specific distances.
- When reduced motion is active, do not pin; show all slides vertically.

## Acceptance checks

1. At the rail start: transform x≈0; panel 1 is fully visible.
2. At 25%, 50%, 75% and 100% progress: x≈-0.25D, -0.5D, -0.75D and -D.
3. Reverse scroll from 75% to 25% returns to x≈-0.25D without jumps.
4. At widths 1440, 768 and 390: each panel width equals the rail viewport; no document-level horizontal overflow.
5. All 5 links point to the right case-study route; “View all work” points to `/portfolio`.
6. Reduced-motion mode stacks cards and does not create a ScrollTrigger pin.
7. `npx eslint app/page.tsx components/sites/hugeinc-com-50360814/root-8a5edab2/HomeWorkRail.tsx` and `npm run build` both pass.
