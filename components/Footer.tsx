import Link from "next/link";
import { services } from "@/data/services";
import { portfolioItems } from "@/data/portfolio";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/locations/austin-tx", label: "Austin, TX" },
  { href: "/locations/austin-tx/web-development", label: "Web development in Austin" },
  { href: "/locations/austin-tx/ai-development", label: "AI development in Austin" },
  { href: "/locations/austin-tx/mobile-app-development", label: "Mobile app development in Austin" },
  { href: "/locations/austin-tx/business-setup", label: "Business setup in Austin" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main-grid">
          <div className="footer-brand-column" data-reveal>
            <Link href="/" className="footer-wordmark" aria-label="Corvix home"><span>CORVIX</span></Link>
            <p className="footer-brand-copy">Software development and AI engineering for startups and growing companies, with U.S. business setup support.</p>
            <a href="mailto:alibuildswebsites@gmail.com">alibuildswebsites@gmail.com</a>
            <span>Austin, Texas · Remote-first</span>
            <Link href="/contact" className="footer-brand-cta">Start a project</Link>
          </div>
          <div className="footer-columns" data-reveal-stagger="0.06">
            <nav data-reveal aria-label="Services">
              <h2>Services</h2>
              <ul>{services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul>
            </nav>
            <nav data-reveal aria-label="Portfolio projects">
              <h2>Portfolio</h2>
              <ul>{portfolioItems.map((project) => <li key={project.id}><Link href={`/case-studies/${project.id}`}>{project.title}</Link></li>)}</ul>
            </nav>
            <nav data-reveal aria-label="Company">
              <h2>Company</h2>
              <ul>{companyLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
            </nav>
            <nav data-reveal aria-label="Legal">
              <h2>Legal</h2>
              <ul>{legalLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
            </nav>
          </div>
        </div>
        <div className="footer-bottom" data-reveal>
          <p>© {new Date().getFullYear()} Corvix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
