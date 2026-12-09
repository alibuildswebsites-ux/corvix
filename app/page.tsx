import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import Testimonials from "@/components/Testimonials";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import { portfolioItems } from "@/data/portfolio";
import ServiceCard from "@/components/ServiceCard";
import HomeWorkRail from "@/components/sites/hugeinc-com-50360814/root-8a5edab2/HomeWorkRail";

const deliverySteps = [
  { number: "01", title: "Plan the work", description: "Define the requirements, priorities, architecture and delivery milestones before development begins." },
  { number: "02", title: "Build in the open", description: "Work in focused iterations, review progress together and keep decisions visible as the product takes shape." },
  { number: "03", title: "Validate and launch", description: "Test core journeys, refine the experience and prepare the product for a confident release." },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <HomeWorkRail items={portfolioItems.map(({ id, title, client, description, imageUrl }) => ({ id, title, client, description, imageUrl }))} />

      <section className="home-services-section" id="services">
        <div className="site-container">
          <div className="home-section-intro" data-reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Six ways to move your business forward."
              description="From the first customer-facing experience to the systems behind it, explore the services Corvix can bring together around your goals."
            />
            <Link href="/services" className="section-link">Explore all services <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          <div className="home-services-grid" data-reveal-stagger="0.08">
            {services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}
          </div>
        </div>
      </section>

      <section className="home-quality-section">
        <div className="site-container home-quality-layout">
          <div className="home-quality-heading" data-reveal>
            <p className="eyebrow">Engineering priorities</p>
            <h2>Good work holds up after launch.</h2>
          </div>
          <div className="home-quality-grid" data-reveal-stagger="0.075">
            <article data-reveal><span>01 / Architecture</span><h3>Made to evolve</h3><p>Clear boundaries and maintainable foundations that support the next release as requirements grow.</p></article>
            <article data-reveal><span>02 / Performance</span><h3>Built for real use</h3><p>Responsive layouts, considered loading states and performance checks throughout the delivery cycle.</p></article>
            <article data-reveal><span>03 / Reliability</span><h3>Ready for production</h3><p>Critical user journeys are validated before release, with attention to failure cases and operational needs.</p></article>
          </div>
        </div>
      </section>

      <section className="home-process-section">
        <div className="site-container home-process-layout">
          <div className="home-process-heading" data-reveal>
            <p className="eyebrow">How we work</p>
            <h2>Clear decisions. Visible progress. Better launches.</h2>
            <p>Good engineering is more than code. The process should make the work understandable at every stage.</p>
          </div>
          <div className="home-process-steps" data-reveal-stagger="0.08">
            {deliverySteps.map((step) => (
              <article data-reveal key={step.number}>
                <span>{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
                <Check size={16} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="home-cta" id="austin">
        <div className="site-container">
          <div className="home-cta-panel" data-reveal>
            <div>
              <p className="eyebrow">Austin, Texas</p>
              <h2>Software, AI, and business setup in Austin.</h2>
              <p>Corvix is remote-first and serves Austin founders, startups, and growing businesses across web development, AI agent development, mobile apps, and Texas business setup.</p>
            </div>
            <div>
              <Link href="/locations/austin-tx/web-development" className="section-link">Web development in Austin <ArrowUpRight size={14} aria-hidden="true" /></Link>
              <Link href="/locations/austin-tx/ai-development" className="section-link">AI development in Austin <ArrowUpRight size={14} aria-hidden="true" /></Link>
              <Link href="/locations/austin-tx/mobile-app-development" className="section-link">Mobile app development in Austin <ArrowUpRight size={14} aria-hidden="true" /></Link>
              <Link href="/locations/austin-tx/business-setup" className="section-link">Texas business setup in Austin <ArrowUpRight size={14} aria-hidden="true" /></Link>
              <Link href="/locations/austin-tx" className="section-link">All Austin services <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta" id="cta">
        <div className="site-container">
          <div className="home-cta-panel" data-reveal>
            <div>
              <p className="eyebrow">Start a project</p>
              <h2>Have something worth building?</h2>
              <p>Tell us what you&apos;re working on. We&apos;ll help turn the brief into a practical plan.</p>
            </div>
            <Link href="/contact" className="primary-button">Talk to Corvix <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
