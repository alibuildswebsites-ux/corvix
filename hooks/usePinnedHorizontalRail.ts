"use client";

import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type UsePinnedHorizontalRailOptions = {
  sectionRef: RefObject<HTMLElement | null>;
  pinRef: RefObject<HTMLElement | null>;
  viewportRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLElement | null>;
  itemKey: string;
  slideSelector: string;
  triggerId: string;
  onActiveIndexChange?: (index: number) => void;
};

/**
 * Shared scroll-scrubbed rail. The section (heading + rail) pins as one unit;
 * the horizontal transform is driven directly by vertical scroll and naturally
 * reverses on upward scrolling. Only transform is animated (compositor-only),
 * and will-change is applied just while the pin is active.
 */
export function usePinnedHorizontalRail({
  sectionRef,
  pinRef,
  viewportRef,
  trackRef,
  itemKey,
  slideSelector,
  triggerId,
  onActiveIndexChange,
}: UsePinnedHorizontalRailOptions) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(() => {
    const section = sectionRef.current;
    const pinTarget = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pinTarget || !viewport || !track) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>(slideSelector));
    let activeIndex = -1;

    const setActiveIndex = (progress: number) => {
      const nextIndex = Math.min(
        slides.length - 1,
        Math.max(0, Math.round(progress * Math.max(slides.length - 1, 0))),
      );
      if (nextIndex === activeIndex) return;
      activeIndex = nextIndex;
      section.dataset.activeIndex = String(nextIndex);
      slides.forEach((slide, index) => {
        if (index === nextIndex) slide.setAttribute("data-active", "");
        else slide.removeAttribute("data-active");
      });
      onActiveIndexChange?.(nextIndex);
    };

    if (slides.length < 2) {
      section.dataset.motionMode = "static";
      setActiveIndex(0);
      return () => {
        delete section.dataset.motionMode;
        delete section.dataset.activeIndex;
      };
    }

    const reduced = prefersReducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      section.dataset.motionMode = "reduced";
      gsap.set(track, { clearProps: "transform,willChange" });
      setActiveIndex(0);
      return () => {
        delete section.dataset.motionMode;
        delete section.dataset.activeIndex;
      };
    }

    section.dataset.motionMode = "pinned";
    viewport.scrollLeft = 0;
    // Every slide is exactly one viewport wide. Calculating travel from the
    // slide count avoids transformed scale previews changing scrollWidth.
    const getTravelDistance = () => Math.max(0, (slides.length - 1) * viewport.clientWidth);

    gsap.set(track, { x: 0, force3D: true });

    const tween = gsap.to(track, {
      x: () => -getTravelDistance(),
      ease: "none",
      force3D: true,
      scrollTrigger: {
        id: triggerId,
        trigger: pinTarget,
        pin: pinTarget,
        pinSpacing: true,
        start: "top top",
        end: () => `+=${getTravelDistance()}`,
        scrub: true,
        anticipatePin: 1,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => setActiveIndex(self.progress),
        onRefresh: (self) => setActiveIndex(self.progress),
        onToggle: (self) => gsap.set(track, { willChange: self.isActive ? "transform" : "" }),
      },
    });

    setActiveIndex(0);
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform,willChange" });
      delete section.dataset.motionMode;
      delete section.dataset.activeIndex;
      slides.forEach((slide) => slide.removeAttribute("data-active"));
    };
  }, {
    scope: sectionRef,
    dependencies: [itemKey, slideSelector, triggerId, prefersReducedMotion, onActiveIndexChange],
    revertOnUpdate: true,
  });
}
