# Schema / Structured Data — findings

Score 54/100 (weight 10).

- **High — Fragmented entity graph: no @id, no sameAs, logo is an apple-touch icon.** The root ProfessionalService (app/layout.tsx) has no @id and no sameAs, uses apple-touch-icon.png (a 180px home-screen icon) as 'logo', and a gmail address. Every Service/Article/CreativeWork script re-declares an unlinked Organization 'Corvix' node, so crawlers see many disconnected entities.
- **Medium — No BreadcrumbList schema despite breadcrumb UI.** Service, blog and Austin pages render visual breadcrumbs (PageHeader) but emit no BreadcrumbList JSON-LD.
- **Medium — Article schema lacks image, dateModified and publisher logo.** app/blog/[slug]/page.tsx Article has headline/description/datePublished/author(Organization)/publisher(name+url)/mainEntityOfPage only. Posts have no cover images, so no image property is possible today.
- **Medium — Service schema is minimal on /services/* pages.** Service JSON-LD (app/services/[slug]/page.tsx) has name/description/provider and an OfferCatalog of Offers with no url, price, areaServed or serviceType; only Austin variants add areaServed.
- **Low — FAQ content on Austin pages has no FAQPage mirror.** app/locations/austin-tx/page.tsx and business-setup render real Q&A (remote-first delivery, AI data privacy, international formation) with no FAQPage JSON-LD.
- **Low — Case-study CreativeWork typing is underspecified.** Case studies emit CreativeWork with name/description/genre/creator/image but no url to the live project, date, or creator @id (app/case-studies/[slug]/page.tsx).
