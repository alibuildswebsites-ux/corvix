# Component inventory — Corvix source-aligned system

| Shared / route component | Where used | Structure and behavior | Notes |
|---|---|---|---|
| Sticky header + primary nav | All routes | 68px header; desktop primary links and Explore disclosure; mobile menu drawer; theme toggle and CTA | Kept accessible labels, focus handling, Escape behavior and existing nav routes |
| Theme toggle | All routes | Light/dark `data-theme` switch persisted in `localStorage` | Verified across reload with a non-resetting test context |
| PageHeader + breadcrumbs | Service, portfolio, contact, taxonomy and long-form route families | Kicker, H1, optional lede, breadcrumb trail, optional action | Split H1/lede is retained where the source uses a split product-style introduction; About/Contact/legal use editorial single-column treatment |
| Project Console | Home | Workspace tabs: Overview, Services, Selected Work, How We Work; service picker updates real detail pane | Uses real Corvix service and portfolio data, not product metrics or account data |
| Service cards | Services index | Four real service cards in an asymmetric 7/5 then 5/7 grid; single-column mobile fallback | All existing service routes are preserved |
| Service detail hierarchy | `/services/[slug]` | Split introduction, numbered deliverables, CTA and related technical reading | Service details remain sourced from `data/services.ts` |
| Portfolio toolbar and cards | `/portfolio` | Search, technology filter, sort order, clear/reset, empty state and selected-project cards | Search and filters use actual project titles, descriptions and tags |
| Case-study detail | `/case-studies/[slug]` | Project header, real project screenshot, project/client metadata, overview, capabilities and links | No fabricated KPIs or customer outcomes |
| Blog topic navigation and FeaturedPost | `/blog` | Topic links, previous/next featured-post control, content-driven topic panel | Panel uses the selected article's actual category, location, tags, date and reading-time estimate |
| Blog category/archive/pagination | Blog family | Category chapter grids, article list, page 2 navigation | Only populated categories and existing post data are used |
| Article reader | `/blog/[slug]` | Article metadata, reading progress, long-form content, sections and related posts | Content remains destination-owned |
| ContactForm | `/contact` | Labeled native fields, validation, honeypot, Formspree POST, pending/success/error/retry states | No real message submitted during QA |
| Legal document shell | Privacy, Terms, Disclaimer | 680px centered reading column, title/updated date, numbered sections, cross-links | Same width and title hierarchy across all legal routes |
| Austin location templates | Location hub + four service pages | Local service split hero, answer/feature sections, capability details, CTA and FAQ | Austin-specific content is kept separate from general national service routes |
| Full-bleed footer | All routes | 1200px centered inner layout, five desktop columns, responsive two-column layout | Uses a real full-width footer surface; no spreading shadow over main page content |

## System constraints

- One 68px header and one full-bleed footer across route families.
- One semantic page H1 and main landmark on every content route.
- One green brand accent; light/dark surfaces remain semantically paired.
- Shared content max-width 1200px; long-form prose constrained to a readable measure.
- Icon buttons are labeled; controls remain operable by keyboard; reduced-motion behavior is retained.
