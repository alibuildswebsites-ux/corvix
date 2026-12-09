# Experiential Labs — live source design tokens

Reference captured from `https://www.experientiallabs.ai` on 2026-12-08 using Playwright. The source currently presents an AI gateway product; Corvix remains an agency website, so these tokens and layout patterns are used as visual references only. Source copy, product metrics, logos, pricing, and product claims are not copied into Corvix.

## Foundation

| Token | Observed source value |
|---|---|
| Display/body font | Schibsted Grotesk with system sans-serif fallback |
| Body type | 16px / 25.6px, normal weight |
| Primary ink (light) | `rgb(15, 17, 15)` |
| Primary ink (dark) | `rgb(237, 237, 237)` |
| Page background (light) | `rgb(255, 255, 255)` |
| Page background (dark) | `rgb(17, 17, 17)` |
| Muted text | `rgb(107, 110, 107)` in light; lighter grey in dark |
| Accent | restrained green, source CTA approximately `#168a49` |
| Header height | 68px |
| Header surface | white/black with approximately 0.88 alpha |
| Content frame | 1280px maximum, centred |
| Main inner measure | 1200px maximum |
| Footer frame | full-bleed dark surface with 1200px inner content |

## Desktop geometry (1440px viewport)

- Header: 68px high; horizontal padding 120px; three track layout; centered nav gap 32px.
- Split hero: inner frame x=120, width=1200; first column 658px, second 470px, gap 72px.
- Hero H1: approximately 60.48px / 62.9px, regular, tight tracking.
- Included/content strip: approximately 55px tall, separated by hairline rules.
- Product workspace shell: approximately 1180px wide, around 660px high, nested 18px / 10px / 8px radii and 9px inset.
- Footer: full viewport width, dark surface; 1200px content width; five desktop columns, 32px column gap.

## Responsive behavior

- Header remains 68px on mobile; desktop navigation is replaced with a menu disclosure.
- Split marketing hero becomes a single-column stack on narrow screens.
- Horizontally segmented inclusion strip becomes stacked rows on mobile.
- Main content uses 20px side insets on 390px viewports; dense dashboard examples simplify to stacked panels.
- Footer navigation becomes a two-column grid on mobile.

## Corvix theme mapping

Corvix retains its own semantic theme variables and its green accent, using Schibsted Grotesk. The visual system maps source ink/surfaces/borders into `--site-bg`, `--site-surface`, `--site-card`, `--site-ink`, `--site-muted`, `--site-accent`, and `--site-border`. Both theme variants must be independently tested; the light surface is not a reverse-inverted dark palette.
