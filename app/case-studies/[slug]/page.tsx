import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { portfolioItems } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolioItems.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioItems.find((project) => project.id === slug);
  if (!item) return { title: "Project not found" };
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/case-studies/${item.id}` },
    openGraph: { title: `${item.title} | Corvix`, description: item.description, images: [item.imageUrl], type: "article", url: `${SITE_URL}/case-studies/${item.id}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = portfolioItems.find((project) => project.id === slug);
  if (!item && slug === "health-predictor") redirect("/portfolio");
  if (!item) notFound();
  const related = portfolioItems
    .filter((project) => project.id !== item.id)
    .map((project) => ({
      project,
      score: project.tags.filter((tag) => item.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(({ project }) => project);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    description: item.description,
    genre: item.projectType,
    creator: { "@id": `${SITE_URL}/#organization` },
    url: item.liveUrl || undefined,
    image: `${SITE_URL}${item.imageUrl}`,
  };

  return (
    <article className="page-shell case-study-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="case-study-heading" data-reveal>
        <p className="case-study-kicker">{item.client} · Case study</p>
        <h1>{item.title}</h1>
        <p className="case-study-lede">{item.description}</p>
        <div className="case-study-meta">
          <span><small>Client</small><strong>{item.client}</strong></span>
          <span><small>Project type</small><strong>{item.projectType}</strong></span>
          <span><small>Project focus</small><strong>{item.tags.join(" · ")}</strong></span>
        </div>
      </header>

      <figure className="case-study-visual" data-reveal>
        <Image src={item.imageUrl} alt={`${item.title} interface preview`} fill priority sizes="(max-width: 900px) 100vw, 1200px" />
        <figcaption>{item.title} — project interface</figcaption>
      </figure>

      <div className="case-study-content">
        <section data-reveal className="case-study-overview">
          <p className="case-study-section-kicker">Project overview</p>
          <h2>Scope of work</h2>
          <p>This {item.projectType.toLowerCase()} for {item.client} is documented through the capabilities and project materials below. The page focuses on the confirmed scope rather than implying unverified performance or business results.</p>
          <p>{item.challenge}</p>
        </section>

        <section data-reveal className="case-study-overview">
          <p className="case-study-section-kicker">How we approached it</p>
          <h2>Approach</h2>
          <p>{item.approach}</p>
          <p>The work followed the delivery standards Corvix applies to client projects: agree the audience, requirements, constraints, priorities, and success measures before implementation begins; review progress in focused increments with decisions documented; test the important user journeys, responsive states, and failure cases; and leave a maintainable handover the owning team can run after launch.</p>
        </section>

        <section data-reveal className="case-study-technology">
          <p className="case-study-section-kicker">What it includes</p>
          <h2>Key capabilities</h2>
          <p>{item.capabilitiesIntro}</p>
          <ul className="case-study-capabilities">
            {item.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
        </section>

        <section data-reveal className="case-study-tags-section">
          <p className="case-study-section-kicker">Project tags</p>
          <ul className="case-study-tags">
            {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </section>

        <section data-reveal className="case-study-overview">
          <p className="case-study-section-kicker">Outcome &amp; evidence</p>
          <h2>What was delivered</h2>
          <p>{item.outcome}</p>
        </section>

        {item.verificationNote && (
          <aside data-reveal className="case-study-verification-note">
            <strong>Verification note</strong>
            <p>{item.verificationNote}</p>
          </aside>
        )}

        <section data-reveal className="case-study-links">
          <p className="case-study-section-kicker">Explore the project</p>
          <div>
            {item.liveUrl && (
              <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                View live project <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {item.githubUrl && (
              <a href={item.githubUrl} target="_blank" rel="noopener noreferrer">
                Source repository <Code2 size={14} aria-hidden="true" />
              </a>
            )}
            <Link href="/contact">Discuss a project <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>

      <section data-reveal className="case-study-overview">
        <p className="case-study-section-kicker">Similar project?</p>
        <h2>Discuss a project like this one</h2>
        <p>If you are planning a similar {item.projectType.toLowerCase()}, Corvix scopes the work the same way on every engagement: audience, requirements, and constraints agreed first, progress reviewed in focused increments, and scope, pricing, timelines, and deliverables set out in a written proposal before the build begins. Start with our <Link href="/services/web-development">web design and development services</Link>, browse the <Link href="/portfolio">full portfolio</Link>, or <Link href="/contact">tell us what you are working on</Link>.</p>
      </section>

      {related.length > 0 && (
        <section className="case-study-related">
          <header data-reveal>
            <div>
              <p className="case-study-section-kicker">Selected work</p>
              <h2>Related projects</h2>
            </div>
            <Link href="/portfolio">All projects <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </header>
          <div className="case-study-related-list" data-reveal-stagger="0.07">
            {related.map((project) => (
              <Link data-reveal key={project.id} href={`/case-studies/${project.id}`}>
                <span>{project.client}</span>
                <strong>{project.title}</strong>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <Link data-reveal href="/portfolio" className="back-link"><ArrowLeft size={14} aria-hidden="true" /> Back to portfolio</Link>
    </article>
  );
}
