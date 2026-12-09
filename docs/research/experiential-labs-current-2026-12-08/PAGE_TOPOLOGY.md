# Page topology and route-level layout patterns

## Shared shell

`body → Navbar (68px sticky) → main#main (centered frame) → Footer (full viewport width)`.

Desktop shell: header spans viewport; main content frame is 1280px maximum with a 1200px inner measure; footer extends edge-to-edge but constrains navigation content to 1200px. Mobile shell: header remains 68px, main has 20px gutters, footer retains a two-column navigation layout.

## Page families

### Home `/`
1. Split editorial hero: kicker + large heading on left; explanatory paragraph and CTAs on right.
2. Horizontal capability strip.
3. Working Corvix Studio console with left workspace navigation and main view.
4. Asymmetric services / selected work / process / testimonials sections.
5. Technology-in-practice section and close CTA.
6. Full-bleed footer.

### Company and contact
- About: breadcrumb/kicker, 820px heading measure and readable company narrative.
- Contact: single-column editorial heading and lede, followed by the existing project form and contact details in a responsive two-column section.

### Services
- Index: source-inspired asymmetric service tiles; mobile stacks to one column.
- Detail: split title/lede introduction, numbered deliverables, approach narrative, contact CTA and relevant reading.

### Portfolio and case studies
- Portfolio: split heading/lede, filter/search/sort toolbar, live results summary, project grid and empty/reset state.
- Case study: project metadata and visual first, then project narrative/capabilities/technology and related work.

### Blog
- Archive: topic rail, featured story and metadata/artifact panel, category chapters, all-articles archive and pagination.
- Category/page 2: route-specific title/lede, populated article cards and pagination.
- Article: title/metadata, reading progress, intro, structured content sections and related articles.

### Legal
- Privacy, Terms and Disclaimer share a centered 680px document column, compact kicker/title/update-date stack, numbered sections and cross-document links.

### Austin location pages
- Location hub and four service pages use a local-intent heading/lede, clear service summary, capability/answer sections, internal links and FAQ/CTA. These route families have no one-to-one source route and therefore use the source's editorial structure without borrowing its product-only content.
