import Link from "next/link";
import PrimaryNav from "@/components/PrimaryNav";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <Link href="/" className="site-wordmark" aria-label="Corvix home"><span className="site-brand-name">CORVIX</span></Link>
        <PrimaryNav />
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact" className="header-cta">Start a project</Link>
        </div>
      </div>
    </header>
  );
}
