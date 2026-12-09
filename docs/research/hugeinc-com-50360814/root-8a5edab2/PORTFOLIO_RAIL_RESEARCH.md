# Corvix /portfolio rail — source audit before implementation

Research target: `https://corvix-pi.vercel.app/portfolio` (desktop 1440 × 900), compared with the already-inspected Huge homepage `Our work.` pinned rail.

## Existing implementation measured

- The portfolio uses five horizontal cards, each 920px wide, inside a 1198px viewport; the track is 4822px wide and the requested track travel is 3624px.
- Its motion mode is desktop-only (`min-width: 901px`). Tablet and mobile use a native horizontal swipe/scroll-snap rail, so behavior is not consistent with the homepage or Huge reference.
- Desktop pinning is manually simulated using a `window` scroll listener. Each scroll callback reads `getBoundingClientRect()` for the section and viewport, sets/removes fixed positioning and section padding, changes timeline progress, and updates card/nav/count state.
- The current section has `overflow: clip`; the viewport is made `position: fixed` and is released by a calculated end position.
- The code calculates a vertical travel range of `max(track distance × 1.04, viewport height × 1.2)`. At the measured desktop width that is approximately 3769px.

## Reproducible defects

- Document `scrollHeight` was 2562px at a 900px viewport, leaving only 1662px of possible vertical scroll for a rail that needs approximately 3769px.
- When scrolled to the document's maximum, the track had moved only about 962px and the active item remained card 2 of 5. The remaining portfolio cards could not be reached by vertical scrolling.
- This is caused by manually pinning only the inner viewport and adding just one viewport-height worth of section padding, rather than using a real pinned section with pin spacing calculated from the horizontal travel distance.
- The custom scroll listener performs layout reads followed by layout-affecting writes during scroll. It also recalculates active-card DOM attributes on every update. These are avoidable sources of main-thread work.
- A one-second synthetic scroll/rAF trace in the existing desktop page recorded 55 frames, 18.18ms average frame interval, 33.30ms p95, 33.40ms maximum, with 19 intervals above 16.7ms. This is a remote browser baseline, not a guaranteed physical-device FPS measurement.

## Reference behavior to apply consistently

- Pin the complete rail section (heading, card viewport, navigation/footer) with GSAP ScrollTrigger.
- Use one GPU-friendly track transform tween with `ease: "none"`, `scrub: true`, `pin: true`, and `end` equal to the actual measured track travel.
- Set travel distance to `track.scrollWidth - viewport.clientWidth`; for five equal-width full panels, this is exactly four panel widths.
- The same progress maps to the same position while scrolling up or down. Do not add a second reverse animation or any timed autoplay.
- Keep progress updates lightweight: only change active-card/nav/count state when the active index changes, never on every frame.
- Use the same shared hook for homepage and portfolio so the animation lifecycle, pin calculation, resize behavior, and reduced-motion handling cannot drift apart.
- Preserve Corvix's project content, project links, filters/sort/search and theme; no Huge assets or copy.

## Post-implementation verification

### Shared implementation

- Added `hooks/usePinnedHorizontalRail.ts` and used it for both homepage `HomeWorkRail` and `/portfolio` `PortfolioRail`.
- Both rails now use `pin: section`, `pinSpacing: true`, `scrub: true`, linear easing, dynamic `track.scrollWidth - viewport.clientWidth`, and ScrollTrigger-managed refresh and reversal.
- Removed the portfolio's custom `window` scroll handler, repeated viewport positioning writes, and active-state work on every scroll event.
- Track motion is a single GPU-friendly `translate3d` transform (`force3D`, `will-change: transform`); active-card labels are updated only when the index changes.
- Project slides use eager, low-priority image fetches to prevent an incoming card's image from first loading while it is moving into view.
- Reduced-motion mode renders a vertical list with no horizontal pin or horizontal swipe dependency.

### Verified travel geometry / direction

| Route | Viewport | Measured panel | Measured travel | Four-panel travel | Result |
|---|---:|---:|---:|---:|---|
| `/` | 1440 × 900 | 1278px | 5112px | 5112px | Pass |
| `/` | 768 × 900 | 766px | 3064px | 3064px | Pass |
| `/` | 390 × 844 | 388px | 1552px | 1552px | Pass |
| `/portfolio` | 1440 × 900 | 1198px | 4792px | 4792px | Pass |
| `/portfolio` | 768 × 900 | 703px | 2810px | ~2810px | Pass (fractional CSS pixel rounding) |
| `/portfolio` | 390 × 844 | 370px | 1480px | 1480px | Pass |

Both routes were sampled at 0%, 25%, 50%, 75% and 100% progress, then traversed backward. The track returned to precisely corresponding offsets and active-card indexes. At the end of the portfolio rail, card 5 is active, the count reads `05 / 05`, and the next button is disabled. Clicking the next control seeks to card 2; clicking the fifth indicator seeks to card 5.

### Other behavior / release checks

- Filtering `commercial` yields 1 of 5 projects and a single static card; clearing filters restores all five and restores pin/scrub mode.
- All five project images load on both homepage and portfolio route.
- No document-level horizontal overflow at 1440, 768 or 390.
- Reduced-mode layout was checked in-browser by applying its motion-mode state: all five portfolio cards stack vertically, the track transform is removed, the viewport overflow is visible, and page horizontal overflow remains zero. The browser tool did not expose an OS reduced-motion emulator, so the operating-system preference switch itself was not device-emulated.
- A synthetic requestAnimationFrame scroll sweep after the shared-controller change sampled 60 frames over ~1 second on the homepage (16.67ms average interval, 16.8ms maximum). The portfolio sampled 59 frames (~16.95ms average, 16.7ms p95, one 33.3ms interval). This is a remote browser cadence check, not a hardware-specific 60 FPS guarantee.
- `npx eslint` for the edited components and hook — passed.
- `npx tsc --noEmit` — passed.
- `git diff --check` — passed.
- `npm run build` — passed; Next.js generated all 82 pages.
