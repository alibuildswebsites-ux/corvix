import Link from "next/link";
import { ArrowRight, Bot, Building2, Globe, Smartphone, ShieldCheck, Zap } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Software Development & AI Agency Austin, TX",
  description:
    "Corvix is a remote-first software and AI agency for Austin, Texas: web and mobile development, AI agents, and business setup support.",
  alternates: { canonical: "/locations/austin-tx" },
  openGraph: {
    title: "Software Development & AI Agency Austin, TX",
    description:
      "Web and mobile development, applied AI and Texas business setup support for Austin teams.",
    url: "/locations/austin-tx",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }],
  },
};

const austinServices = [
  {
    slug: "web-development",
    title: "Custom Web Development in Austin, TX",
    tagline: "Next.js 16, React 19, and performance-focused engineering.",
    description:
      "We design and build production-ready web applications for Austin startups, scaleups, and enterprises, with strong performance practices, Core Web Vitals optimization, and clean architecture.",
    href: "/locations/austin-tx/web-development",
    icon: Globe,
  },
  {
    slug: "ai-development",
    title: "AI Agent & LLM Engineering Austin",
    tagline: "Autonomous workflows and private RAG pipelines.",
    description:
      "Engineered for Austin tech companies moving beyond basic chatbots. We build autonomous AI agents, enterprise vector search, and custom LLM integrations.",
    href: "/locations/austin-tx/ai-development",
    icon: Bot,
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development Austin",
    tagline: "iOS and Android apps with platform-aware performance.",
    description:
      "Cross-platform React Native and Flutter applications tailored for Austin consumer and SaaS products. Platform integrations, biometric authentication where supported, and resilient offline experiences.",
    href: "/locations/austin-tx/mobile-app-development",
    icon: Smartphone,
  },
  {
    slug: "business-setup",
    title: "Texas Business Setup & LLC Formation",
    tagline: "Business formation and administrative setup across Texas.",
    description:
      "Business formation and administrative support for U.S. and international founders launching in Austin, including entity filing coordination, EIN assistance, governance documents, banking documentation, and related setup tasks.",
    href: "/locations/austin-tx/business-setup",
    icon: Building2,
  },
];

const localFaqs = [
  {
    q: "How does a remote-first software development partner serve Austin teams?",
    a: "Our remote-first model supports Austin teams with planned Central Time Zone communication, clear engineering ownership, reviewable delivery and maintainable codebases.",
  },
  {
    q: "How does Corvix handle AI data privacy for Austin enterprises?",
    a: "We implement private, self-hosted RAG architectures and secure vector database deployments (PGVector, Pinecone). We select deployment and provider settings around each project’s data requirements, and document the applicable retention, training-use, access-control, and hosting terms before production.",
  },
  {
    q: "Can Corvix help out-of-state or international founders form a business in Texas?",
    a: "Yes. Corvix provides administrative business-setup assistance — coordinating Texas LLC filings with the Secretary of State, IRS EIN applications for non-residents, operating agreements, and US bank resolution readiness — and coordinates qualified professionals when legal or tax advice is required. This is general information, not legal or tax advice.",
  },
];

export default function AustinHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Corvix Austin Software & AI Services",
    image: `${SITE_URL}/og-image.png`,
    url: `${SITE_URL}/locations/austin-tx`,
    "@id": `${SITE_URL}/locations/austin-tx/#service`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Austin, Texas",
    description:
      "Custom software development, mobile app development, AI agent engineering, and business setup services serving Austin, Texas.",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: localFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="page-shell austin-hub-page">
        <PageHeader
          eyebrow="Austin, Texas Hub · Silicon Hills Engineering"
          title="Custom Software Development & AI Agency in Austin, TX"
          description="Corvix brings software engineering, custom AI agent development, and business setup support together for Austin founders, startups, and Texas businesses through a remote-first delivery model."
          breadcrumbs={[{ label: "Austin, TX" }]}
          actions={
            <>
              <Link href="/contact" className="primary-button">Request an Austin consultation <ArrowRight size={15} aria-hidden="true" /></Link>
              <a href="#services" className="secondary-button">Explore Austin Services</a>
            </>
          }
        />

        <div className="austin-target-band" data-reveal>
          <p className="text-corvix-accent text-xs font-bold uppercase tracking-wider mb-3">
            Austin-rooted · Remote-first delivery
          </p>
          <p className="text-corvix-muted text-sm leading-relaxed">
            We work with founders, product teams and established businesses in Austin and across Central Texas. Projects are delivered remotely, with communication and review planned around each team.
          </p>
        </div>

        {/* Services Grid */}
        <section id="services" className="austin-services-section mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12" data-reveal>
            <div>
              <p className="text-corvix-accent text-xs font-medium tracking-[0.25em] uppercase mb-3">
                Core Offerings
              </p>
              <h2 className="font-display font-bold text-4xl text-corvix-text">
                Engineering &amp; Setup Services for Austin
              </h2>
            </div>
          </div>

          <div className="austin-services-grid" data-reveal-stagger="0.08">
            {austinServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  data-reveal className="austin-service-item"
                >
                  <div>
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-corvix-surface text-corvix-accent mb-6 group-hover:scale-105 transition-transform">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-corvix-text mb-2">
                      {service.title}
                    </h3>
                    <p className="text-corvix-accent text-xs font-semibold uppercase tracking-wider mb-4">
                      {service.tagline}
                    </p>
                    <p className="text-corvix-muted text-base leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-corvix-text font-semibold text-sm hover:text-corvix-accent transition-colors cursor-pointer"
                  >
                    Explore service <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* GEO / GEO Answer Block */}
        <section className="austin-answer" data-reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-corvix-accent/10 text-corvix-accent text-xs font-bold uppercase mb-4">
              <Zap size={14} /> Direct Answer for Search &amp; AI Assistants
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-corvix-text mb-4">
              What does Corvix help Austin businesses build?
            </h2>
            <p className="text-corvix-muted leading-relaxed text-base md:text-lg mb-6">
              Corvix combines modern web engineering, AI agent development, and business setup support through one remote-first team serving Austin. We help startups and businesses move from requirements to production without coordinating multiple vendors.
            </p>
            <div className="flex items-center gap-6 text-xs text-corvix-muted border-t border-corvix-border pt-4">
              <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Security-focused architecture</span>
              <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Core Web Vitals-aware builds</span>
            </div>
          </div>
        </section>

        {/* FAQ Section for Local SEO & GEO */}
        <section className="austin-faq-section mb-24">
          <p className="text-corvix-accent text-xs font-medium tracking-[0.25em] uppercase mb-3">
            Austin FAQ
          </p>
          <h2 data-reveal className="font-display font-bold text-3xl text-corvix-text mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6" data-reveal-stagger="0.07">
            {localFaqs.map((faq, i) => (
              <div
                key={i}
                data-reveal className="austin-faq"
              >
                <h3 className="font-bold text-lg text-corvix-text mb-3">{faq.q}</h3>
                <p className="text-corvix-muted leading-relaxed text-base">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Conversion CTA */}
        <div className="austin-cta" data-reveal>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-corvix-text mb-4">
            Build Your Product with Corvix in Austin
          </h2>
          <p className="text-corvix-muted text-lg max-w-xl mx-auto mb-8">
            Tell us about your requirements. We review the brief and outline practical next steps, with responses within 24 hours on business days.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-corvix-accent hover:bg-corvix-accent-hover text-black font-semibold px-8 py-4 rounded-xl transition-colors cursor-pointer text-sm"
          >
            Get Started in Austin <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
