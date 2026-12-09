# Visual comparison — Experiential Labs reference / Corvix implementation

Reference and target screenshots were captured with Playwright at matching CSS-pixel viewports. Source and destination copy, imagery, logos and product content intentionally differ; these comparisons focus on shared visual structure and behavior.

## Capture pairs

| Viewport | Reference screenshot | Corvix screenshot | Overlay | Difference |
|---|---|---|---|---|
| 1440 × 900 | `docs/design-references/experiential-labs/home-desktop-1440-latest.png` | `docs/design-references/corvix-after-transplant/home-desktop-1440-latest.png` | `docs/design-references/corvix-after-transplant/overlay-home-desktop-1440.png` | `docs/design-references/corvix-after-transplant/difference-home-desktop-1440.png` |
| 390 × 844 | `docs/design-references/experiential-labs/home-mobile-390-latest.png` | `docs/design-references/corvix-after-transplant/home-mobile-390-latest.png` | `docs/design-references/corvix-after-transplant/overlay-home-mobile-390.png` | `docs/design-references/corvix-after-transplant/difference-home-mobile-390.png` |

Overlays are 50/50 blends; difference images amplify pixel differences. Pixel differences include the intentional destination content and artwork substitutions and are not interpreted as component-level defects in isolation.

## Shared visual anchors checked

| Anchor | Reference | Corvix final |
|---|---|---|
| Header height | 68px | 68px |
| Desktop content max width | 1200px | 1200px |
| Desktop main left edge at 1440px | x=120px | x=120px |
| 1440px navigation text | 15px / 23.25px | 15px / 23.25px |
| 1440px navigation item gap | 32px | 32px |
| Home hero H1 at 1440px | x=120px, y=191px, 658×127px; 60.48px / 62.90px, −2.42px tracking | x=120px, y=188px, 655×126px; 60.48px / 62.90px, −2.42px tracking |
| Hero split at 1440px | x=120px, y=149px, width 1200px; 658 / 470px columns, 72px gap | x=120px, y=154px, width 1200px; 655 / 473px columns, 72px gap |
| Centered footer surface at 1440px | x=80px, width 1280px | x=80px, width 1280px |
| Footer content left at 1440px | x=120px | x=120px |
| Footer first navigation group at 1440px | x≈509px | x=509px |
| Narrow-page horizontal overflow | none in sampled source viewports | none at 1440 / 1024 / 768 / 390 / 375px |

## Intentional, content-driven differences

- The source navigation offers six product/platform links; Corvix uses its own Services, Portfolio, Blog, About and Explore links, so the measured overall nav block width differs although label typography and spacing match.
- The source footer includes its larger platform / company navigation inventory and is about 691px tall at 1440px. Corvix's footer is about 369px tall because it uses only existing service, project, company and legal links.
- The 390px source header displays a primary CTA and menu. Corvix retains its theme toggle as a destination feature and displays that toggle (x=172–210px), the Corvix project CTA (x=218–324px) and menu trigger (x=332–370px) in a non-overlapping three-column header.
- The desktop H1 box is within 3px vertically and 3px in width of the sampled source box; the hero split starts 5px lower, with a 3px column-width redistribution. This residual geometry is minor relative to the intentionally different content.
- Corvix keeps its original WebGL / blue visual and existing project thumbnails; the source product-dashboard artwork is not copied.
- The reference currently displays a cookie-measurement notice. Corvix has no corresponding consent-management integration, so no inert or misleading consent banner was introduced.

The remaining differences are tied to destination-owned content, link inventory, visuals and features rather than the shared header, hero typography and placement, container, footer frame or responsive navigation geometry.
