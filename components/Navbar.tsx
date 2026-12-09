"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import PrimaryNav from "@/components/PrimaryNav";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Boolean threshold only — re-renders once when the elevation state flips,
  // never per scroll frame.
  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 8);
  });

  return (
    <header className="site-header" data-scrolled={scrolled ? "true" : undefined}>
      <div className="site-container site-header-inner">
        <Link href="/" className="site-wordmark" aria-label="Corvix home"><span className="site-brand-name">CORVIX</span></Link>
        <PrimaryNav />
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact" className="header-cta">Start a project<span className="header-cta-icon" aria-hidden="true"><ArrowUpRight size={14} strokeWidth={1.7} /></span></Link>
        </div>
      </div>
    </header>
  );
}
