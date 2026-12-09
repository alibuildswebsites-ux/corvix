# Implementation QA — Corvix homepage work rail

## Build and static checks

- `npm run build` — passed; Next.js compiled, TypeScript passed, and all 82 static pages generated.
- `npx eslint app/page.tsx components/sites/hugeinc-com-50360814/root-8a5edab2/HomeWorkRail.tsx` — passed.
- `npx tsc --noEmit` — passed.
- `git diff --check` — passed.

## Browser checks (fresh production-build preview)

All sizes use fresh page loads at the stated viewport. The section was sampled at 0%, 25%, 50%, 75% and 100% horizontal progress, then scrolled upward to verify that the same animation reverses.

| Viewport | Work section / panel width | Total travel | Expected (4 × panel width) | Result |
|---|---:|---:|---:|---|
| 1440 × 900 | 1278px | 5112px | 5112px | Pass |
| 768 × 900 | 766px | 3064px | 3064px | Pass |
| 390 × 844 | 388px | 1552px | 1552px | Pass |

At each viewport, track x-offsets matched 0, -1 panel, -2 panels, -3 panels and -4 panels. The section remained pinned at the viewport top throughout the timeline, and reverse scrolling returned to the same offsets and active slide indices.

- All five Corvix case-study links rendered in order and pointed to their matching `/case-studies/[id]` routes.
- All five card images loaded successfully in the desktop browser check.
- Document scroll width equaled the viewport width at desktop, tablet and mobile (no horizontal page overflow).
- Local browser console: no JavaScript errors observed; one warning was emitted in the mobile preview.
- Reduced-motion layout is implemented as a normal stacked card list. Runtime emulation of OS reduced-motion preference was not available in the connected browser controls, so that preference switch itself was not device-emulated.

## Scope preservation

- Homepage hero, services, engineering priorities, process, testimonials, CTA, header/footer and other routes were not replaced.
- The existing portfolio index and its independent rail remain unchanged.
- Huge branding, text, fonts and project images were not copied; only the pinned, scroll-scrubbed horizontal interaction model was reproduced with Corvix's own content.
