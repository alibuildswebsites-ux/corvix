"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import type { PortfolioItem } from "@/data/portfolio";
import { usePinnedHorizontalRail } from "@/hooks/usePinnedHorizontalRail";

type HomeWorkRailProps = {
  items: PortfolioItem[];
};

/** Corvix-branded, scroll-scrubbed work rail with a centered floating card stage. */
export default function HomeWorkRail({ items }: HomeWorkRailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemKey = items.map((item) => item.id).join("|");
  const ambientImages = useMemo(() => items.map((item) => item.ambientImageUrl || item.imageUrl), [items]);

  usePinnedHorizontalRail({
    sectionRef,
    pinRef: stageRef,
    viewportRef,
    trackRef,
    itemKey,
    slideSelector: ".home-work-slide",
    triggerId: "home-work-rail",
    ambientImages,
  });

  return (
    <section
      ref={sectionRef}
      className="home-work-section"
      id="portfolio"
      aria-labelledby="home-work-title"
      data-motion-mode="static"
    >
      <div className="home-work-intro">
        <SectionHeading
          id="home-work-title"
          eyebrow="Selected work"
          title="Products built to do real work."
          description="A look at the digital products and platforms delivered by the Corvix team."
        />
        <Link href="/portfolio" className="section-link">
          View all work <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="home-work-stage" ref={stageRef}>
        <div className="work-rail-ambient" aria-hidden="true">
          <span className="work-rail-ambient-layer" data-rail-ambient />
          <span className="work-rail-ambient-layer" data-rail-ambient />
        </div>
        <div className="home-work-rail-viewport" ref={viewportRef}>
          <div className="home-work-rail-track" ref={trackRef}>
            {items.map((item, index) => (
              <article className="home-work-slide" key={item.id}>
                <Link
                  href={`/case-studies/${item.id}`}
                  className="home-work-card"
                  aria-label={`View ${item.title} case study`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={`${item.client} project preview`}
                    fill
                    sizes="(max-width: 700px) 88vw, min(90vw, 1120px)"
                    loading="eager"
                    fetchPriority="low"
                    className="home-work-card-image"
                  />
                  <span className="home-work-card-shade" aria-hidden="true" />
                  <div className="home-work-card-content">
                    <p className="home-work-card-client">{item.client}</p>
                    <h3>{item.title}</h3>
                    <p className="home-work-card-description">{item.description}</p>
                    <span className="home-work-card-cta">
                      Explore case study <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                  <span className="home-work-card-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
