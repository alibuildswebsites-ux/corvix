# Behavior extraction — Huge “Our work.”

## Interaction model

- **Primary trigger:** native vertical page scroll.
- **Action:** pin the whole work section and translate one horizontal track left in sync with vertical scroll.
- **Reverse:** scrolling upward scrubs the same translation backward; no separate reverse handler or click state is needed.
- **Per-card click:** each panel is a link to its corresponding case study; clicks navigate, they do not drive the rail.
- **Hover:** image uses a subtle scale-up transition; no independent autoplay or timed carousel was observed.

## Measured desktop state (1440 × 900 CSS px)

- Work section: `1400 × 900` px, x=20; section has `70px` top padding.
- Heading: Matter, `600`, `145.648px` font-size, `131.083px` line-height, `-7.2824px` letter-spacing.
- Work card article: `1360 × 628.16` px, x=40, y=3161.36; `32px` internal padding, `8px` radius, overflow hidden.
- Each slide panel is `1400px` wide. Five panels produce `5600px` total horizontal travel (`4 × 1400px`).
- Pin spacer height: `6500px` (900px viewport + 5600px travel).
- Track offset is proportional to scroll progress: at 3100px scroll in the 1280px layout, track offset was -512px from section start; at later points the translation continued at approximately one CSS pixel per vertical scroll pixel.
- At the end of the pin, track offset is -4960px in the 1280px-wide layout and the section releases back into normal flow.

## Responsive observations

- 1280 × 720: five panels, each 1240px wide; total travel 4960px; pin spacer 5680px.
- 768 × 900: five panels, each 768px wide; total travel 3072px; pin spacer 3972px.
- 390 × 844: five panels, each 390px wide; total travel 1560px; pin spacer 2404px.
- The same scroll-pinned horizontal model remains active at desktop, tablet and mobile widths. No horizontal document overflow was observed at 768 or 390.

## Motion states

- At the beginning: panel 1 fills the viewport; track x=0.
- During downward scrolling: track x decreases continuously; panels enter from the right and leave to the left.
- At the end: final panel fills the viewport; track x equals negative total travel.
- During upward scrolling: the exact same track movement reverses with scroll progress.

## Accessibility / resilience

- Keep every card link keyboard-focusable and expose its destination in the link name.
- Honor `prefers-reduced-motion`: avoid pinning and render cards as a normal vertical list when reduced motion is requested.
- Use real document scrolling (no nested scroll container), no autoplay, and no JavaScript-only navigation.
