# Design tokens measured from Experiential Labs

Reference site: `https://www.experientiallabs.ai/`  
Measurements captured with Playwright from computed styles and element bounds on 2026-12-08. Paired reference screenshots are stored in `docs/design-references/experiential-labs/`.

## Color and surfaces

| Token / property | Reference value |
|---|---|
| Page background | `#FFFFFF` |
| Primary text | `#0F110F` |
| Muted text / navigation | `#6B6E6B` |
| Accent green | `#168A49` |
| Dark hero / media panel | `#0C0D0C` |
| Footer surface | `#111311` |
| Footer secondary text (sampled) | `#8B8F8B` |
| Header background | `rgba(255,255,255,.88)` |
| Header bottom separator | subtle 1px border |

Corvix has reusable light/dark variables in `app/globals.css`. Its selected dark theme remains available and persists locally; source light-theme values are the light-mode baseline. The destination's blue WebGL/portfolio visual remains its own asset and accent, not a replacement brand color.

## Typography

| Element | 1440px sample | 1280px sample |
|---|---|---|
| Body | Schibsted Grotesk, 16px / 25.6px, weight 400 | same |
| Navigation | Schibsted Grotesk, 15px / 23.25px, weight 400 | same |
| H1 | 60.48px / 62.90px, weight 400, tracking −2.42px | 53.76px / 55.91px, weight 400, tracking −2.15px |
| Mobile H1 at 390px | 38px / 39.52px, weight 400, tracking −1.52px | same |
| H2 | 46px / 49.68px, weight 400, tracking −1.61px | 43.52px / 47px, weight 400, tracking −1.52px |
| Utility / code | JetBrains Mono | JetBrains Mono |
| Footer links | 14px / 21.7px | 14px / 21.7px |
| Footer headings | 14px / 21.7px, weight 500 | 14px / 21.7px, weight 500 |

Schibsted Grotesk and JetBrains Mono are loaded through Next.js font optimization; no Experiential Labs font or image file is copied into Corvix's public assets.

## Geometry and responsive behavior

| Element | Measured behavior |
|---|---|
| Sticky header | 68px at all sampled widths |
| Main content | 1200px maximum |
| Outer horizontal gutters | about 40px at 1024px; 31px at 768px; 20px at 390px / 375px |
| Home hero content top | y=149px at 1440px; y=144px at 390px | same |
| Home hero columns at 1440px | 658px / 470px; 72px gap | same |
| Header nav | 15px labels, 32px inter-item gap; desktop visible at 1024px, collapsed by 768px |
| Footer panel | 1280px maximum, centered; 40px desktop inset, 20px mobile inset |
| Footer columns | Brand + 4 navigation groups, 32px desktop column gap |
| Theme transition | background / text transition around 350ms |
| Motion accessibility | respect `prefers-reduced-motion` |

## Application notes

These values are reference anchors, not a claim that every destination section must have identical height. Corvix copy length, images, project count, and service taxonomy remain destination-owned, so line breaks and the amount of content can legitimately differ. The Corvix footer is shorter than the source footer because it contains the destination's actual link set rather than the source's product, account, and legal navigation inventory.


## Corvix post-correction measurement anchors

The source remains the reference. The following destination measurements were collected after the page-by-page homepage correction on 2026-12-08.

| Element | Corvix local preview at 1440px |
|---|---|
| H1 position / column | x=120px / y=196px / 658px width |
| Capability strip | y=353px, 57px height |
| Project workspace shell | x=120px / y=462px / 1200×678px |
| Workspace outer / inner radius | 18px / 10px |
| Workspace inner frame | x=130px / y=472px / 1180px width |
| Shared header | 68px |
| Shared content maximum | 1200px |
| Footer panel | 1280px maximum, centered |

The light palette uses white page background, #0F110F primary text and #6B6E6B muted copy. The dark palette uses #111311 page background, #F1F3F1 primary text and #A7AFA7 muted copy. Card, surface, border and typography classes resolve from semantic theme variables; the footer remains intentionally dark in both themes.
