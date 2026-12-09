# Visual mismatch ledger

Reference: live Experiential Labs, captured 2026-12-08. Viewports: 1440×900 and 390×844. Corvix uses its own business copy, four service areas, four portfolio records, blog content, contact provider, and legal content.

| Route family | Observed mismatch | Correction in this pass | Verification target |
|---|---|---|---|
| Shared footer | 1280px-spread footer box-shadow paints over preceding route content, making otherwise light pages appear dark | Replaced the large spread shadow with a true full-viewport-width footer surface and a centered 1200px inner grid | About, Contact, Services, Portfolio, Blog and legal pages in both themes |
| About | Display heading occupied a 1120px measure rather than the source's 820px editorial measure | Constrained the H1 to 820px while preserving the left edge of the content frame; widened prose measure to a readable 820px | 1440px and 390px, both themes |
| Services index | Four identical two-column cards produced a regular 2×2 block | Replaced with an asymmetric 7/5 then 5/7 grid; mobile collapses to one column | 1440px, 768px, 390px, both themes |
| Blog featured story | Right column contained only small reading-time metadata and left excessive empty space | Replaced it with an editorial topic panel populated exclusively from the selected article's category, location, keywords, date and reading time | Carousel previous/next, desktop/mobile, both themes |
| Legal pages | H1/content columns were too broad and the H1 sat in a split grid | Introduced a shared 680px legal reading column, compact eyebrow/title/updated-date stack and mobile adaptation | Privacy, Terms, Disclaimer in both themes |
| Header/home hero | Major geometry already closely follows the live source (68px header, split H1, 1200px hero frame) | Kept shared geometry; avoid needless broad rewrite | Header interaction, home desktop/mobile, both themes |

## Intentional deviations

- Corvix does not reproduce the source's AI gateway console, usage statistics, model list, billing tiers, sign-in, API credentials, or product pricing.
- Contact remains a real Corvix project form using the existing Formspree endpoint and validation states.
- Portfolio, case studies, testimonials, and legal content remain Corvix-owned. No source client examples, logo, text, prices, metrics, or product screenshots are reused.
- Source `/case-studies` returned 404 during the live route audit; it is not treated as a source template.
