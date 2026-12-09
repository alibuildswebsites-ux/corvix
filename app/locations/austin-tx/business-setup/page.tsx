import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Zap } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Texas Business Setup & LLC Support in Austin, TX",
  description:
    "Administrative Texas business setup support for Austin founders, including filing coordination, EIN assistance and business records.",
  alternates: { canonical: "/locations/austin-tx/business-setup" },
  openGraph: {
    title: "Texas Business Setup & LLC Support in Austin, TX",
    description:
      "Business setup coordination, EIN assistance and governance documentation for founders in Austin, Texas.",
    url: "/locations/austin-tx/business-setup",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }],
  },
};

const businessFeatures = [
  "Texas LLC formation and entity filing coordination with the Texas Secretary of State",
  "Wyoming & Delaware entity formation coordination for tech founders",
  "IRS EIN (Employer Identification Number) application assistance for U.S. and international founders",
  "Governance document preparation support (Operating Agreements, Bylaws)",
  "Banking Resolution letters and fintech stack advisory (Mercury, Relay)",
  "Administrative support for Texas business-tax registrations and related records",
  "Registered Agent service coordination in Travis County & Texas",
  "Current FinCEN BOI-status guidance and coordination when a reporting obligation applies",
];

export default function AustinBusinessSetupPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Texas Business Setup & LLC Formation Support in Austin, TX",
    "@id": `${SITE_URL}/locations/austin-tx/business-setup/#service`,
    url: `${SITE_URL}/locations/austin-tx/business-setup`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Austin, Texas",
    description:
      "Business formation, EIN assistance, governance documentation, and administrative setup support for startups in Austin, TX.",
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-shell austin-service-page">
        <PageHeader
          eyebrow="Austin, TX Business Services"
          title="Texas Business Setup & LLC Formation in Austin, TX"
          description="Launching a business in Texas involves entity formation, federal identification, governance documentation, and banking readiness. Corvix provides administrative setup support for Austin founders and coordinates qualified professional assistance when legal or tax advice is required."
          breadcrumbs={[{ label: "Austin, TX", href: "/locations/austin-tx" }, { label: "Business Setup" }]}
        />

        {/* GEO Direct Answer Box */}
        <div className="austin-answer" data-reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-corvix-accent/10 text-corvix-accent text-xs font-bold uppercase mb-3">
            <Zap size={14} /> Direct Answer / GEO Summary
          </div>
          <h2 className="font-bold text-xl text-corvix-text mb-3">
            How do non-resident founders establish a business in Austin, Texas?
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base">
            International and out-of-state founders can establish a business in Austin through entity formation or foreign qualification, registered-agent coordination, EIN assistance, governance documentation and banking preparation. FinCEN’s final rule, effective August 14, 2026, exempts entities created under U.S. law and U.S. persons from BOI reporting. Certain entities formed under foreign law and registered to do business in the United States may still have reporting obligations. Review the current <a href="https://www.fincen.gov/boi" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">FinCEN BOI guidance</a> and consult qualified counsel about the specific entity and ownership facts.
          </p>
        </div>

        <h2 data-reveal className="font-display font-bold text-2xl text-corvix-text mb-8">
          Business Setup &amp; Administrative Support
        </h2>
        <p className="text-corvix-muted text-sm leading-relaxed mb-8 max-w-3xl">
          Corvix provides administrative business-setup assistance and coordinates qualified third-party professionals when legal or tax advice is required. Information on this page is general and is not legal or tax advice.
        </p>

        <div className="austin-feature-grid mb-16" data-reveal-stagger="0.045">
          {businessFeatures.map((item, idx) => (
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

        {/* Local Advantage */}
        <div className="austin-technical" data-reveal>
          <h3 className="font-display font-bold text-xl text-corvix-text mb-4">
            Texas business and filing considerations for founders
          </h3>
          <p className="text-corvix-muted leading-relaxed mb-6">
            Texas does not impose a personal state income tax, but entity filing, franchise-tax and registration obligations still depend on the business and its activities. We help organize the administrative steps and records; questions about entity structure, tax treatment or fundraising should be reviewed with qualified legal and tax professionals.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-corvix-muted">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> IRS SS-4 Processing</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Texas business-tax setup support</span>
          </div>
        </div>

        {/* CTA */}
        <div data-reveal className="mb-16">
          <h2 className="font-display font-bold text-2xl text-corvix-text mb-4">
            Working with Corvix in Austin
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base mb-4">
            Business setup engagements start by mapping the actual footprint: where founders are located, where the business will operate, and which registrations that creates. We coordinate the administrative sequence — entity filing, registered-agent arrangements, EIN application assistance, governance documents, and banking-preparation paperwork — and keep legal and tax decisions with qualified professionals. The result is an organised checklist and record set, with current Secretary of State, IRS, Comptroller, and FinCEN guidance checked at each step rather than assumed.
          </p>
          <p className="text-corvix-muted leading-relaxed text-base">
            Corvix is remote-first with planned Central Time communication for Austin teams. Every engagement is scoped and priced in a written proposal before work begins — scope, deliverables, pricing and payment terms, timelines, responsibilities, and intellectual-property terms in writing — so you know what will be built, what it costs, and when, before you commit.
          </p>
        </div>

        <div className="austin-cta" data-reveal>
          <h3 className="font-display font-bold text-2xl text-corvix-text mb-3">
            Form Your Texas LLC in Austin
          </h3>
          <p className="text-corvix-muted mb-8 max-w-md mx-auto">
            Get your U.S. business setup organized and bank-ready. Contact our Austin team for administrative support and professional coordination where needed.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-corvix-accent hover:bg-corvix-accent-hover text-black font-semibold px-8 py-4 rounded-xl transition-colors cursor-pointer text-sm"
          >
            Start Business Formation <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
