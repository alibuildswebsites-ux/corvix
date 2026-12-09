import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroKineticHeadline from "@/components/HeroKineticHeadline";
import AgentWebsiteBuilder from "@/components/AgentWebsiteBuilder";

export default function HomeHero() {
  return (
    <section className="home-hero">
      <div className="site-container home-hero-grid">
        <div className="home-hero-copy" data-reveal data-reveal-duration="0.9">
          <p className="eyebrow">Corvix 2.0 is live</p>
          <HeroKineticHeadline />
        </div>
        <div className="home-hero-side" data-reveal data-reveal-delay="0.1">
          <p>
            Corvix is a remote-first software development and AI engineering agency for Austin
            teams and clients beyond — web and mobile products, applied AI, and the integrations
            behind them. Business formation and EIN setup support available when you need it.
          </p>
          <div className="home-hero-actions">
            <Link href="/contact" className="primary-button">Start a project <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link href="/services" className="secondary-button">Explore services</Link>
          </div>
        </div>
      </div>
      <div className="site-container home-hero-builder">
        <AgentWebsiteBuilder />
      </div>
    </section>
  );
}
