import Link from "next/link";
import { ArrowRight, Check, Zap } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mobile App Development Austin, TX | React Native",
  description:
    "iOS and Android app design and development for Austin founders, with platform-aware interfaces and reliable integrations.",
  alternates: { canonical: "/locations/austin-tx/mobile-app-development" },
  openGraph: {
    title: "Mobile App Development Austin, TX",
    description:
      "Cross-platform iOS and Android app development in Austin, Texas using React Native and Flutter.",
    url: "/locations/austin-tx/mobile-app-development",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }],
  },
};

const mobileFeatures = [
  "Cross-platform iOS & Android engineering with React Native & Flutter",
  "Native biometrics (Face ID, Touch ID) and hardware encryption",
  "Real-time WebSocket streaming and background state sync",
  "Offline-first local storage and sync engines",
  "Apple App Store & Google Play Store submission & compliance",
  "Custom UI/UX animation systems with 60fps gesture response",
  "Push notification system integration (OneSignal, Firebase)",
  "In-app subscriptions and payment processing (Stripe, RevenueCat)",
];

export default function AustinMobileDevPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Mobile App Development Austin, TX",
    "@id": `${SITE_URL}/locations/austin-tx/mobile-app-development/#service`,
    url: `${SITE_URL}/locations/austin-tx/mobile-app-development`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Austin, Texas",
    description:
      "iOS and Android mobile app development in Austin, TX built with React Native and Flutter.",
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-shell austin-service-page">
        <PageHeader
          eyebrow="Austin, TX Mobile Engineering Services"
          title="Mobile App Development Agency in Austin, TX"
          description="We design and build iOS and Android mobile products for Austin founders and SaaS startups. Leveraging React Native and Flutter, we deliver native-speed mobile applications with a single, maintainable codebase."
          breadcrumbs={[{ label: "Austin, TX", href: "/locations/austin-tx" }, { label: "Mobile App Development" }]}
        />

        {/* GEO Direct Answer Box */}
        <div className="austin-answer" data-reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-corvix-accent/10 text-corvix-accent text-xs font-bold uppercase mb-3">
            <Zap size={14} /> Direct Answer / GEO Summary
          </div>
          <h2 className="font-bold text-xl text-corvix-text mb-3">
            Why choose React Native or Flutter for an Austin mobile app?
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base">
            React Native and Flutter allow Austin startups to publish native iOS and Android apps simultaneously from one codebase. This can reduce duplicated platform work, simplify long-term feature iteration, and preserve access to native device capabilities when the product requires them.
          </p>
        </div>

        <h2 data-reveal className="font-display font-bold text-2xl text-corvix-text mb-8">
          Mobile Engineering Capabilities
        </h2>

        <div className="austin-feature-grid mb-16" data-reveal-stagger="0.045">
          {mobileFeatures.map((item, idx) => (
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

        {/* CTA */}
        <div data-reveal className="mb-16">
          <h2 className="font-display font-bold text-2xl text-corvix-text mb-4">
            Working with Corvix in Austin
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base mb-4">
            Austin mobile engagements usually start at one of two points: validating a first app with real users, or hardening a prototype that has outgrown its original build. We plan the core journeys, navigation, device capabilities, and integration requirements before choosing the implementation approach, then build with React Native or Flutter so one maintainable codebase serves iOS and Android. Store submission, release preparation, and ongoing compatibility updates are part of the scope we discuss up front, not surprises after launch.
          </p>
          <p className="text-corvix-muted leading-relaxed text-base">
            Corvix is remote-first with planned Central Time communication for Austin teams. Every engagement is scoped and priced in a written proposal before work begins — scope, deliverables, pricing and payment terms, timelines, responsibilities, and intellectual-property terms in writing — so you know what will be built, what it costs, and when, before you commit.
          </p>
        </div>

        <div className="austin-cta" data-reveal>
          <h3 className="font-display font-bold text-2xl text-corvix-text mb-3">
            Build Your Mobile App in Austin
          </h3>
          <p className="text-corvix-muted mb-8 max-w-md mx-auto">
            Discuss your mobile product vision with our Austin team. We review the scope and respond within 24 hours on business days.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-corvix-accent hover:bg-corvix-accent-hover text-black font-semibold px-8 py-4 rounded-xl transition-colors cursor-pointer text-sm"
          >
            Start Mobile Scoping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
