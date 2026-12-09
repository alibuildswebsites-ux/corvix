# Layout architecture — work rail

- Use the existing homepage `<main>` editorial frame (max-width 1280px); do not introduce a new app or route.
- The work section is exactly one viewport tall and contains a heading area followed by an overflow-hidden track viewport.
- The track is a single flex row. Each panel uses `flex: 0 0 100%`, so its width equals the section viewport. With N panels, ScrollTrigger end distance is `track.scrollWidth - viewport.clientWidth` (for five panels, exactly four panel widths).
- ScrollTrigger pins the section at `top top`, scrubs the track x transform linearly, and uses the same timeline when the user scrolls backward.
- At reduced motion, no pin or scrub is created; the track becomes a vertical grid so every project remains reachable.
- All new CSS selectors are scoped under `.home-work-section` / `.home-work-*`.
