import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/data/portfolio";

const serviceLinks = [
  { href: "/services/web-development", title: "Web development", description: "Marketing sites, web applications and product interfaces." },
  { href: "/services/mobile-development", title: "Mobile applications", description: "iOS and Android products built around real device use." },
  { href: "/services/ai-integrations", title: "AI agents and chatbots", description: "Knowledge systems, integrations and tested workflow automation." },
  { href: "/services/business-automation", title: "Business automation and integrations", description: "Connected workflows, system integrations and practical automation." },
  { href: "/services/growth-infrastructure", title: "Website growth and infrastructure", description: "Conversion-focused improvements, analytics foundations and reliable hosting." },
  { href: "/services/business-setup", title: "U.S. business setup", description: "Administrative coordination for formation, EIN and governance steps." },
];

const deliveryStages = [
  { title: "Understand the work", description: "Clarify the audience, requirements, constraints, success measures and the systems the product must connect to." },
  { title: "Design and build", description: "Agree the architecture and scope, then deliver in reviewable steps with decisions and trade-offs kept visible." },
  { title: "Validate and hand over", description: "Test the important user journeys, address edge cases and prepare the product for launch and ongoing ownership." },
];

export default function AboutPage() {
  const selectedProjects = portfolioItems.slice(0, 3);

  return (
    <article className="about-page">
      <header data-reveal className="about-intro-reveal">
      <p className="about-kicker">About</p>
      <h1>About Corvix</h1>
      </header>

      <div className="about-copy" data-reveal>
        <p>
          Corvix is a remote-first software development and AI engineering agency serving Austin
          working with founders, startups and growing businesses across the
          United States and internationally. We help teams turn complex
          requirements into software they can put to work.
        </p>
        <p>
          Our work spans web platforms, mobile applications, AI agents and
          chatbots, and administrative support for U.S. business setup. These
          services can be engaged independently or brought together when a
          product needs connected technical and operational work.
        </p>
        <p>
          We keep delivery understandable from the first conversation through
          release. Requirements, scope and trade-offs are made visible; the build
          is reviewed in focused steps; and testing is centered on the journeys
          the product needs to support.
        </p>
        <p>
          Explore the services and selected projects below, or
          <Link href="/contact"> talk with Corvix about a project</Link>.
          The contact page explains how to send a brief and what to expect next.
        </p>
      </div>

      <section className="about-detail-section" aria-labelledby="about-services-heading">
        <div className="about-section-heading" data-reveal>
          <p className="about-kicker">What we do</p>
          <h2 id="about-services-heading">Six connected service areas.</h2>
        </div>
        <div className="about-service-grid" data-reveal-stagger="0.07">
          {serviceLinks.map((service) => (
            <Link data-reveal href={service.href} className="about-service-card" key={service.href}>
              <strong>{service.title}</strong>
              <span>{service.description}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="about-detail-section" aria-labelledby="about-process-heading">
        <div className="about-section-heading" data-reveal>
          <p className="about-kicker">How we work</p>
          <h2 id="about-process-heading">A clear path from brief to release.</h2>
        </div>
        <div className="about-process-grid" data-reveal-stagger="0.08">
          {deliveryStages.map((stage, index) => (
            <article data-reveal className="about-process-card" key={stage.title}>
              <span>0{index + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-detail-section" aria-labelledby="about-work-heading">
        <div className="about-section-heading about-work-heading">
          <div>
            <p className="about-kicker">Selected work</p>
            <h2 id="about-work-heading">Examples of the work we deliver.</h2>
          </div>
          <Link href="/portfolio">All projects <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
        <div className="about-work-list" data-reveal-stagger="0.07">
          {selectedProjects.map((project) => (
            <Link data-reveal href={`/case-studies/${project.id}`} key={project.id}>
              <span>{project.client}</span>
              <strong>{project.title}</strong>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
