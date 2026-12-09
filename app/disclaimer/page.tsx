import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SITE_URL } from "@/lib/site";

const LAST_UPDATED = "August 24, 2026";

export const metadata: Metadata = {
  title: "Disclaimer: Website Information & Business Setup",
  description: "Corvix disclaimers covering website content, business setup assistance, and why general information is not legal or tax advice.",
  alternates: { canonical: "/disclaimer" },
  openGraph: { title: "Disclaimer: Website Information & Business Setup | Corvix", description: "Corvix disclaimers covering website content, business setup assistance, and why general information is not legal or tax advice.", url: `${SITE_URL}/disclaimer`, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] },
};

export default function DisclaimerPage() {
  return (
    <article className="page-shell longform legal-page">
      <PageHeader eyebrow="Legal" title="Disclaimer" description={`Last updated: ${LAST_UPDATED}`} breadcrumbs={[{ label: "Disclaimer" }]} />
      <div className="legal-content">
        <section data-reveal><h2>1. General information</h2><p className="mt-3">Information on the Corvix website is provided for general informational and business-development purposes. It does not constitute professional advice tailored to your circumstances.</p></section>
        <section data-reveal><h2>2. Software and AI</h2><p className="mt-3">Software, AI agents, chatbots, integrations, and automations can fail, produce unexpected outputs, or depend on third-party systems. Any examples, capabilities, performance claims, or technical descriptions should not be interpreted as a guarantee of a particular result in every environment.</p></section>
        <section data-reveal><h2>3. Business formation assistance</h2><p className="mt-3">Corvix may assist with administrative steps related to U.S. business setup. This assistance is not a substitute for independent legal, tax, accounting, immigration, banking, or financial advice. Business formation, tax treatment, eligibility, filing requirements, and banking decisions depend on the facts and jurisdiction involved.</p></section>
        <section data-reveal><h2>4. Third-party information</h2><p className="mt-3">Links, references, client examples, statistics, or third-party services may be included for context or convenience. Corvix does not guarantee the accuracy, availability, security, or continued operation of third-party websites or services.</p></section>
        <section data-reveal><h2>5. Results</h2><p className="mt-3">Past project outcomes, testimonials, performance improvements, or other examples do not guarantee future results. Actual outcomes depend on the client&apos;s technology, data, budget, implementation, market conditions, internal processes, and other factors.</p></section>
        <section data-reveal><h2>6. No client relationship</h2><p className="mt-3">Viewing this website, sending a contact form, or communicating with Corvix through ordinary website channels does not by itself create a legal, fiduciary, attorney-client, tax-advisor, or other professional relationship.</p></section>
        <section data-reveal><h2>7. Contact</h2><p className="mt-3">For questions about this Disclaimer, contact <a className="text-corvix-text underline underline-offset-4" href="mailto:alibuildswebsites@gmail.com">alibuildswebsites@gmail.com</a>.</p></section>
      </div>
      <div className="mt-16 border-t border-corvix-border pt-8 text-sm text-corvix-muted"><Link href="/privacy" className="mr-6 underline underline-offset-4 hover:text-corvix-text">Privacy Policy</Link><Link href="/terms" className="underline underline-offset-4 hover:text-corvix-text">Terms & Conditions</Link></div>
    </article>
  );
}
