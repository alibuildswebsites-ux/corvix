import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Zap } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Web Development Agency Austin, TX | Next.js & React",
  description:
    "Custom Next.js and React web development in Austin, TX: responsive websites and web apps with performance, accessibility, and launch support.",
  alternates: { canonical: "/locations/austin-tx/web-development" },
  openGraph: {
    title: "Custom Web Development Agency Austin, TX",
    description:
      "Next.js and React web development for Austin teams, with performance and accessibility considered throughout delivery.",
    url: "/locations/austin-tx/web-development",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }],
  },
};

const features = [
  "Next.js 16 App Router & Server Actions architecture",
  "React 19 Server Components for instant page transitions",
  "Core Web Vitals measurement and performance optimization",
  "Layout-stable animation architecture with CSS and WebGL",
  "Headless CMS integration (Sanity, Contentful, Strapi)",
  "Custom REST & GraphQL API integrations",
  "Tailwind CSS 4 zero-runtime styling engine",
  "Accessibility practices informed by WCAG 2.2 AA and Core Web Vitals measurement",
];

export default function AustinWebDevPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom Web Development Austin, TX",
    "@id": `${SITE_URL}/locations/austin-tx/web-development/#service`,
    url: `${SITE_URL}/locations/austin-tx/web-development`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Austin, Texas",
    description:
      "High-performance web application development services in Austin, TX using Next.js 16, React 19, and modern TypeScript stack.",
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-shell austin-service-page">
        <PageHeader
          eyebrow="Austin, TX Engineering Services"
          title="Custom Web Development Agency in Austin, TX"
          description="We architect production-grade web applications for Austin tech ventures, VC-backed startups, and Texas businesses. Built on Next.js 16, React 19, and TypeScript, our web products combine performance-focused engineering with interactive visual polish."
          breadcrumbs={[{ label: "Austin, TX", href: "/locations/austin-tx" }, { label: "Web Development" }]}
        />

        {/* GEO Direct Answer Box */}
        <div className="austin-answer" data-reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-corvix-accent/10 text-corvix-accent text-xs font-bold uppercase mb-3">
            <Zap size={14} /> At a glance
          </div>
          <h2 className="font-bold text-xl text-corvix-text mb-3">
            How does Corvix build custom websites in Austin?
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base">
            Corvix engineers web applications in Austin, TX using Next.js 16, React 19, and Tailwind CSS 4. We focus on Core Web Vitals, layout stability, modular architecture, technical SEO, headless CMS support, and API integrations.
          </p>
        </div>

        <h2 data-reveal className="font-display font-bold text-2xl text-corvix-text mb-8">
          Web Engineering Capabilities
        </h2>

        <div className="austin-feature-grid mb-16" data-reveal-stagger="0.045">
          {features.map((item, idx) => (
            <div
              key={idx}
              data-reveal className="austin-feature"
            >
              <div className="w-5 h-5 rounded-full bg-corvix-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Check size={12} className="text-corvix-accent" />
              </div>
              <span className="text-corvix-muted text-sm leading-relaxed">{item}</span>
            </div>
          ))}
        </div>

        {/* Technical Standards Section */}
        <div className="austin-technical" data-reveal>
          <h3 className="font-display font-bold text-xl text-corvix-text mb-4">
            Why Austin Startups Choose Next.js 16
          </h3>
          <p className="text-corvix-muted leading-relaxed mb-6">
            Next.js 16 gives teams explicit control over rendering and caching. Partial prerendering is available through Cache Components when a project opts in and configures it deliberately. We choose static rendering, request-time data or streaming around the page requirements, then measure the result on the real journey.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-corvix-muted">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Server-Side Rendering (SSR)</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Incremental Static Regeneration (ISR)</span>
          </div>
        </div>

        {/* CTA */}
        <div data-reveal className="mb-16">
          <h2 className="font-display font-bold text-2xl text-corvix-text mb-4">
            Working with Corvix in Austin
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base mb-4">
            Most Austin web engagements start with a decision about what the site has to do: generate enquiries, sell, onboard users, or run a product. We shape the information architecture, user journeys, visual system, and technical foundation around that decision — a marketing site, an e-commerce storefront, a CMS build, or a custom web application each need different foundations. Scope, architecture choices, and success measures are agreed before implementation begins, and performance is measured on the production journey rather than promised from a framework name.
          </p>
          <p className="text-corvix-muted leading-relaxed text-base">
            Corvix is remote-first with planned Central Time communication for Austin teams. Every engagement is scoped and priced in a written proposal before work begins — scope, deliverables, pricing and payment terms, timelines, responsibilities, and intellectual-property terms in writing — so you know what will be built, what it costs, and when, before you commit.
          </p>
        </div>

        <div className="austin-cta" data-reveal>
          <h3 className="font-display font-bold text-2xl text-corvix-text mb-3">
            Start Your Web Project in Austin
          </h3>
          <p className="text-corvix-muted mb-8 max-w-md mx-auto">
            Discuss your technical requirements with our Austin engineering team. We deliver custom estimates within 24 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-corvix-accent hover:bg-corvix-accent-hover text-black font-semibold px-8 py-4 rounded-xl transition-colors cursor-pointer text-sm"
          >
            Request Austin Scoping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
