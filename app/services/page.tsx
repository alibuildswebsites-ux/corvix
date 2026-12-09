"use client";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { SITE_URL } from "@/lib/site";
import { Plus } from "lucide-react";

export default function ServicesPage() {

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Corvix Services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.slug}`,
    })),
  };

  return (
    <PageWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <div className="page-shell services-index-page">

        <PageHeader
          eyebrow="What we offer"
          title="Services"
          description="Six connected service areas for building digital products, applying AI, improving operations and setting up a business."
          breadcrumbs={[]}
        />
        <div data-reveal>
          <p className="page-lede">The six areas below are usually combined, not bought one at a time: a product might need web engineering, an AI workflow, and the integrations behind both. Start from the outcome you need — a launch-ready website or product, a support workflow that stays grounded in your data, automation for repetitive operations, or the business formation paperwork behind all of it — and we will scope the right combination in writing.</p>
        </div>
        <h2 className="sr-only">Our Services</h2>
        <div className="services-page-grid" data-reveal-stagger="0.08">
          {services.map((s, index) => (
            <div key={s.slug}>
              <ServiceCard service={s} index={index} />
            </div>
          ))}
        </div>
        <section className="service-detail-faq" aria-labelledby="engagements-heading">
          <div data-reveal><p className="eyebrow">Before we begin</p><h2 id="engagements-heading">How pricing and engagements work.</h2></div>
          <p data-reveal className="page-lede">Most clients start with a written proposal that fixes scope, deliverables, pricing, payment terms, timelines, responsibilities, and intellectual property for that engagement before any work begins. The questions below cover what clients usually ask before signing anything.</p>
          <div className="service-faq-list" data-reveal-stagger="0.08">
            <details data-reveal><summary><span>How is pricing set?</span><Plus size={19} strokeWidth={1.6} aria-hidden="true" /></summary><p>Every engagement is scoped and priced in a written proposal before work begins. The proposal sets out the scope, deliverables, pricing and payment terms, timelines, responsibilities, and intellectual-property terms for that project, so there are no hourly surprises or unpublished rate cards to guess at.</p></details>
            <details data-reveal><summary><span>What happens first?</span><Plus size={19} strokeWidth={1.6} aria-hidden="true" /></summary><p>Share your goals and current setup through the contact form. We review the brief, discuss a practical scope and next steps, and agree priorities before any build starts.</p></details>
            <details data-reveal><summary><span>Can we start small?</span><Plus size={19} strokeWidth={1.6} aria-hidden="true" /></summary><p>Yes. Many engagements begin with a focused first release — a launch-ready website, a bounded AI workflow, or a setup checklist — with maintenance and improvements agreed as a separate, written scope.</p></details>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
