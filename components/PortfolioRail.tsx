"use client";

import { useRef } from "react";
import type { PortfolioItem } from "@/data/portfolio";
import { usePinnedHorizontalRail } from "@/hooks/usePinnedHorizontalRail";
import PortfolioCard from "@/components/PortfolioCard";

const PORTFOLIO_RAIL_TRIGGER_ID = "portfolio-work-rail";

/** Scroll-scrubbed project rail. Heading and cards pin together as one section;
 *  navigation is scroll-driven only (no manual prev/next or dot controls). */
export default function PortfolioRail({ items }: { items: PortfolioItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ids = items.map((item) => item.id).join("|");

  usePinnedHorizontalRail({
    sectionRef,
    pinRef: sectionRef,
    viewportRef,
    trackRef,
    itemKey: ids,
    slideSelector: ".portfolio-card-slide",
    triggerId: PORTFOLIO_RAIL_TRIGGER_ID,
  });

  return (
    <section ref={sectionRef} className="portfolio-rail-section" aria-label="Selected Corvix projects" data-motion-mode="static">
      <div className="portfolio-rail-heading">
        <div className="portfolio-rail-heading-copy">
          <p className="eyebrow">Selected work / {String(items.length).padStart(2, "0")} projects</p>
          <h2>Digital work, <span>made tangible.</span></h2>
          <p>Explore the products, platforms and experiences we&apos;ve delivered.</p>
        </div>
      </div>

      <div className="portfolio-rail-viewport" ref={viewportRef}>
        <div className="portfolio-rail-track" ref={trackRef}>
          {items.map((item, index) => (
            <div className="portfolio-card-slide" key={item.id}>
              <PortfolioCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
