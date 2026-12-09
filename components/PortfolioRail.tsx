"use client";

import { useCallback, useMemo, useRef } from "react";
import type { PortfolioItem } from "@/data/portfolio";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { ScrollTrigger } from "@/lib/gsap";
import { usePinnedHorizontalRail } from "@/hooks/usePinnedHorizontalRail";
import PortfolioCard from "@/components/PortfolioCard";

const PORTFOLIO_RAIL_TRIGGER_ID = "portfolio-work-rail";

export default function PortfolioRail({ items }: { items: PortfolioItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ids = items.map((item) => item.id).join("|");
  const ambientImages = useMemo(() => items.map((item) => item.ambientImageUrl || item.imageUrl), [items]);

  const updateActiveCard = useCallback((activeIndex: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const navLinks = Array.from(section.querySelectorAll<HTMLAnchorElement>(".portfolio-rail-nav a"));
    navLinks.forEach((link, index) => {
      link.setAttribute("aria-current", index === activeIndex ? "step" : "false");
    });

    const count = section.querySelector<HTMLElement>(".portfolio-rail-count");
    if (count) count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;

    const controls = Array.from(section.querySelectorAll<HTMLButtonElement>(".portfolio-rail-footer-controls button"));
    if (controls[0]) controls[0].disabled = activeIndex === 0;
    if (controls[1]) controls[1].disabled = activeIndex === items.length - 1;
  }, [items.length]);

  usePinnedHorizontalRail({
    sectionRef,
    pinRef: stageRef,
    viewportRef,
    trackRef,
    itemKey: ids,
    slideSelector: ".portfolio-card-slide",
    triggerId: PORTFOLIO_RAIL_TRIGGER_ID,
    ambientImages,
    onActiveIndexChange: updateActiveCard,
  });

  const scrollToCard = (index: number) => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const target = trackRef.current?.querySelectorAll<HTMLElement>(".portfolio-card-slide")[index];
    if (!section || !viewport || !target) return;

    if (section.dataset.motionMode === "pinned") {
      const trigger = ScrollTrigger.getById(PORTFOLIO_RAIL_TRIGGER_ID);
      if (trigger) {
        const progress = index / Math.max(items.length - 1, 1);
        window.scrollTo({
          top: trigger.start + (trigger.end - trigger.start) * progress,
          behavior: "smooth",
        });
      }
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section ref={sectionRef} className="portfolio-rail-section" aria-label="Selected Corvix projects" data-motion-mode="initial">
      <div className="portfolio-rail-heading">
        <div className="portfolio-rail-heading-copy">
          <p className="eyebrow">Selected work / {String(items.length).padStart(2, "0")} projects</p>
          <h2>Digital work, <span>made tangible.</span></h2>
          <p>Explore the products, platforms and experiences we&apos;ve delivered.</p>
        </div>
      </div>

      <div className="portfolio-rail-stage" ref={stageRef}>
        <div className="work-rail-ambient" aria-hidden="true">
          <span className="work-rail-ambient-layer" data-rail-ambient />
          <span className="work-rail-ambient-layer" data-rail-ambient />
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
        <div className="portfolio-rail-footer">
          <p><span>SCROLL TO EXPLORE</span><ArrowDown size={13} aria-hidden="true" /> <span>SWIPE THROUGH PROJECTS</span></p>
          <div className="portfolio-rail-footer-controls" aria-label="Project navigation">
            <button type="button" aria-label="Previous project" disabled onClick={() => scrollToCard(Math.max(0, Number(sectionRef.current?.dataset.activeIndex ?? 0) - 1))}>
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next project" onClick={() => scrollToCard(Math.min(items.length - 1, Number(sectionRef.current?.dataset.activeIndex ?? 0) + 1))}>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <nav className="portfolio-rail-nav" aria-label="Jump to project">
            {items.map((item, index) => (
              <a key={item.id} href={`#portfolio-project-${item.id}`} aria-label={`Go to project ${index + 1}: ${item.title}`} onClick={(event) => { event.preventDefault(); scrollToCard(index); }} aria-current={index === 0 ? "step" : "false"}>
                <span />
              </a>
            ))}
          </nav>
          <span className="portfolio-rail-count">01 / {String(items.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
