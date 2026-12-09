import { services } from "@/data/services";
import { blogPosts, type BlogPost } from "@/data/blogs";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { ArrowUpRight, Bot, Building2, Check, Gauge, Globe, Plus, Smartphone, Workflow, Zap, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const SERVICE_FAQS = [
  {
    q: "How is pricing handled?",
    a: "Pricing, payment terms, timelines, and deliverables are set out in a written proposal or statement of work accepted before work begins — submitting an inquiry does not create any obligation.",
  },
  {
    q: "How do we get started?",
    a: "Share your goals, current setup and what you need help with through the contact form. We will review the brief and discuss a practical scope and next steps.",
  },
  {
    q: "Can this service be tailored to an existing product or workflow?",
    a: "Yes. We can discuss a new build, an improvement to an existing system or an integration with tools your team already uses. The right scope depends on your requirements and technical environment.",
  },
  {
    q: "What happens after delivery?",
    a: "We can discuss maintenance, support and future improvements as part of the project scope, based on the needs of your product or team.",
  },
];

const AUSTIN_SERVICE_LINKS: Record<string, string> = {
  "web-development": "/locations/austin-tx/web-development",
  "mobile-development": "/locations/austin-tx/mobile-app-development",
  "ai-integrations": "/locations/austin-tx/ai-development",
  "business-setup": "/locations/austin-tx/business-setup",
};

const ICONS: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Bot,
  Building2,
  Workflow,
  Gauge,
};

// Keyword terms used to relate a service to relevant blog posts.
// Matching is a soft tag/keyword overlap so it never depends on slug shape.
const SERVICE_TERMS: Record<string, string[]> = {
  "web-development": [
    "next.js",
    "react",
    "web",
    "ui",
    "performance",
    "cls",
    "layout",
    "enterprise",
    "scaling",
  ],
  "mobile-development": ["mobile", "react native", "flutter", "app"],
  "ai-integrations": [
    "ai",
    "llm",
    "rag",
    "agent",
    "chatbot",
    "autonomous",
    "gpt",
    "orchestration",
    "knowledge",
  ],
  "business-automation": ["automation", "workflow", "crm", "api", "lead", "integration", "webhook"],
  "growth-infrastructure": ["seo", "performance", "analytics", "cloud", "hosting", "maintenance", "core web vitals"],
  "business-setup": [
    "llc",
    "ein",
    "business",
    "compliance",
    "non-resident",
    "founder",
    "startup",
    "irs",
  ],
};

// Relate a service to blog posts by keyword overlap, ranked by score.
// Falls back to the latest posts so the section is never empty.
function getRelatedPosts(serviceSlug: string, limit: number): BlogPost[] {
  const terms = SERVICE_TERMS[serviceSlug] ?? [];
  const scored = blogPosts
    .map((post) => {
      const haystack = [post.slug, post.title, post.excerpt, ...post.keywords]
        .join(" ")
        .toLowerCase();
      const score = terms.reduce((acc, term) => acc + (haystack.includes(term) ? 1 : 0), 0);
      return { post, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return scored.slice(0, limit).map(({ post }) => post);
  }
  return blogPosts.slice(0, limit);
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Not Found" };
  const title = `${service.title} | Corvix`;
  const description = service.description;

  return {
    title,
    description,
    alternates: { canonical: "/services/" + service.slug },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/services/${service.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = ICONS[service.iconName] ?? Zap;
  const relatedPosts = getRelatedPosts(service.slug, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${service.slug}/#service`,
    name: service.title,
    description: service.description,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: ["Austin, Texas", "United States"],
    serviceType: service.details,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntityOfPage: `${SITE_URL}/services/${service.slug}`,
    mainEntity: SERVICE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="page-shell service-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHeader
        eyebrow={service.tagline}
        title={service.title}
        description={service.description}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        actions={<Link href="/contact" className="primary-button">Discuss this service <ArrowUpRight size={14} aria-hidden="true" /></Link>}
      />

      <figure className="article-cover" data-reveal>
        <Image src={`/services/${service.slug}/opengraph-image`} alt={`${service.title} — Corvix service`} width={1200} height={630} priority sizes="(max-width: 900px) 100vw, 960px" />
      </figure>

      <div className="service-detail-overview">
        <div className="service-detail-intro" data-reveal>
          <p className="eyebrow">How we approach it</p>
          <span className="service-detail-tag"><Icon size={15} aria-hidden="true" /> {service.slug.replaceAll("-", " ")}</span>
          <h2>{service.overviewHeading}</h2>
          <p>{service.overview}</p>
          <ul className="service-outcomes">{service.outcomes.map((outcome) => <li key={outcome}><Check size={14} aria-hidden="true" /> {outcome}</li>)}</ul>
          <Link href="/contact" className="section-link">Talk through your requirements <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>

        <div className="service-deliverables" data-reveal>
          <h2>What&apos;s included</h2>
          <ol>
            {service.details.map((detail, index) => (
              <li key={detail}>
                <span>0{index + 1}</span>
                <p>{detail}</p>
                <Check size={15} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section className="service-detail-cta" data-reveal>
        <h2>Have a project involving {service.title}?</h2>
        <Link href="/contact" className="primary-button">Start a conversation <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </section>

      <section className="service-detail-faq" aria-labelledby="service-faq-heading">
        <div data-reveal><p className="eyebrow">Before we begin</p><h2 id="service-faq-heading">A few things to know.</h2></div>
        <div className="service-faq-list" data-reveal-stagger="0.08">
          {SERVICE_FAQS.map((faq) => (
            <details data-reveal key={faq.q}><summary><span>{faq.q}</span><Plus size={19} strokeWidth={1.6} aria-hidden="true" /></summary><p>{faq.a}</p></details>
          ))}
        </div>
      </section>

      <section className="service-detail-cta" data-reveal>
        <h2>Working with Corvix in Austin?</h2>
        <p>See how {service.title.toLowerCase()} applies specifically to Austin teams, founders, and businesses.</p>
        <Link href={AUSTIN_SERVICE_LINKS[service.slug] ?? "/locations/austin-tx"} className="primary-button">Explore Austin services <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </section>

      <section className="service-detail-related">
        <p className="eyebrow">Further reading</p>
        <div className="home-section-intro" data-reveal>
          <h2 className="section-title">Technical insight</h2>
          <Link href="/blog" className="section-link">All articles <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
        <div className="service-detail-related-grid" data-reveal-stagger="0.07">
          {relatedPosts.map((post) => (
            <Link data-reveal key={post.slug} href={`/blog/${post.slug}`}>
              <span>{post.category}</span>
              <strong>{post.title}</strong>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
