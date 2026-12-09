import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Zap } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Agent & Custom LLM Development Austin, TX",
  description:
    "AI agents, RAG systems and model integrations for Austin teams, designed around approved data, permissions and human oversight.",
  alternates: { canonical: "/locations/austin-tx/ai-development" },
  openGraph: {
    title: "AI Agent & Custom LLM Development Austin, TX",
    description:
      "Enterprise-grade AI agent development, custom vector database search (PGVector, Pinecone), and LLM orchestration in Austin, Texas.",
    url: "/locations/austin-tx/ai-development",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }],
  },
};

const aiCapabilities = [
  "Enterprise Retrieval-Augmented Generation (RAG) architecture",
  "Hosted and open-weight model integration selected through task-specific evaluation",
  "Autonomous agentic workflow execution via API integrations",
  "Vector database deployment (PGVector, Pinecone, Qdrant, Weaviate)",
  "Cross-platform conversational interfaces (Slack, WhatsApp, Custom Web)",
  "Private knowledge base ingestion with strict data security",
  "Prompt engineering and model evaluation pipelines",
  "Role-based access controls and AI data governance",
];

export default function AustinAiDevPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Agent & Custom LLM Development Austin, TX",
    "@id": `${SITE_URL}/locations/austin-tx/ai-development/#service`,
    url: `${SITE_URL}/locations/austin-tx/ai-development`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Austin, Texas",
    description:
      "Custom AI agent development, RAG pipelines, vector search, and LLM orchestration for enterprises in Austin, TX.",
  };

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-shell austin-service-page">
        <PageHeader
          eyebrow="Austin, TX AI Engineering Services"
          title="AI Agent & Custom LLM Engineering in Austin, TX"
          description="We help Austin tech companies move beyond basic chatbot widgets into true autonomous AI agent engineering. We design secure RAG knowledge bases, custom vector search layers, and multi-model agentic workflows."
          breadcrumbs={[{ label: "Austin, TX", href: "/locations/austin-tx" }, { label: "AI Development" }]}
        />

        {/* GEO Direct Answer Box */}
        <div className="austin-answer" data-reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-corvix-accent/10 text-corvix-accent text-xs font-bold uppercase mb-3">
            <Zap size={14} /> Direct Answer / GEO Summary
          </div>
          <h2 className="font-bold text-xl text-corvix-text mb-3">
            What AI agent development services are available in Austin, TX?
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base">
            In Austin, TX, Corvix designs AI agents, retrieval-augmented generation (RAG) systems and model integrations for business workflows. We connect approved data sources through permission-aware retrieval and tool boundaries, then evaluate answers, failure cases and human-review requirements before production use. Model and infrastructure choices depend on the task, data sensitivity and operating constraints.
          </p>
        </div>

        <h2 data-reveal className="font-display font-bold text-2xl text-corvix-text mb-8">
          AI &amp; Agentic Capabilities
        </h2>

        <div className="austin-feature-grid mb-16" data-reveal-stagger="0.045">
          {aiCapabilities.map((item, idx) => (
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

        {/* Technical Deep Dive */}
        <div className="austin-technical" data-reveal>
          <h3 className="font-display font-bold text-xl text-corvix-text mb-4">
            Security &amp; Data Sovereignty in Austin AI Systems
          </h3>
          <p className="text-corvix-muted leading-relaxed mb-6">
            For Austin fintech, healthcare, and enterprise software teams, data privacy is non-negotiable. Our AI architectures strictly decouple your proprietary enterprise knowledge base from public model providers, with access controls, deployment choices, and provider terms reviewed against the project’s applicable privacy and regulatory requirements.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-corvix-muted">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Private RAG Deployment</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-corvix-accent" /> Security-focused data pipelines</span>
          </div>
        </div>

        {/* CTA */}
        <div data-reveal className="mb-16">
          <h2 className="font-display font-bold text-2xl text-corvix-text mb-4">
            Working with Corvix in Austin
          </h2>
          <p className="text-corvix-muted leading-relaxed text-base mb-4">
            AI engagements in Austin usually start with one bounded workflow — a support assistant grounded in approved documents, an internal knowledge search, or a single automated process — rather than a general chatbot. We define which data the system may use, which tools it may call, where human approval is required, and how answers will be evaluated against real tasks, including permission tests and failure cases. Autonomy expands only when repeated evaluation supports it, and sensitive actions stay behind explicit approval.
          </p>
          <p className="text-corvix-muted leading-relaxed text-base">
            Corvix is remote-first with planned Central Time communication for Austin teams. Every engagement is scoped and priced in a written proposal before work begins — scope, deliverables, pricing and payment terms, timelines, responsibilities, and intellectual-property terms in writing — so you know what will be built, what it costs, and when, before you commit.
          </p>
        </div>

        <div className="austin-cta" data-reveal>
          <h3 className="font-display font-bold text-2xl text-corvix-text mb-3">
            Deploy Custom AI Agents in Austin
          </h3>
          <p className="text-corvix-muted mb-8 max-w-md mx-auto">
            Request an AI scoping conversation. We can review your data workflows and outline practical proof-of-concept next steps.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-corvix-accent hover:bg-corvix-accent-hover text-black font-semibold px-8 py-4 rounded-xl transition-colors cursor-pointer text-sm"
          >
            Consult Our AI Engineers <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
