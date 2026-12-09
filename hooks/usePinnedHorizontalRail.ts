"use client";

import { useEffect, type RefObject } from "react";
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
  ambientImages?: string[];
  onActiveIndexChange?: (index: number) => void;
};

/**
 * Shared scroll-scrubbed rail. The intro remains in normal document flow while
 * only the full-screen showcase stage pins. The horizontal transform is driven
 * directly by vertical scroll and naturally reverses on upward scrolling.
 */
export function usePinnedHorizontalRail({
  sectionRef,
  pinRef,
  viewportRef,
  trackRef,
  itemKey,
  slideSelector,
  triggerId,
  ambientImages = [],
  onActiveIndexChange,
}: UsePinnedHorizontalRailOptions) {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Warm the compact, pre-blurred ambient artwork before a project becomes active.
  useEffect(() => {
    const preloads = ambientImages.map((source) => {
      const image = new window.Image();
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = source;
      return image;
    });
    return () => {
      preloads.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [ambientImages]);

  useGSAP(() => {
    const section = sectionRef.current;
    const pinTarget = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pinTarget || !viewport || !track) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>(slideSelector));
    const ambientLayers = Array.from(pinTarget.querySelectorAll<HTMLElement>("[data-rail-ambient]"));
    let activeIndex = -1;

    const updateAmbient = (index: number) => {
      const image = ambientImages[index];
      if (!image || ambientLayers.length < 2) return;

      // Keep one compositor-backed ambient layer. Swapping its image only at
      // card boundaries avoids running two full-screen blur opacity tweens
      // while the main track is being scrubbed by scroll.
      const ambientLayer = ambientLayers[0];
      ambientLayer.style.backgroundImage = `url("${image.replaceAll('"', "%22")}")`;
      ambientLayer.classList.add("is-visible");
      ambientLayers[1]?.classList.remove("is-visible");
    };

    const setActiveIndex = (progress: number) => {
      const nextIndex = Math.min(
        slides.length - 1,
        Math.max(0, Math.round(progress * Math.max(slides.length - 1, 0))),
      );
      if (nextIndex === activeIndex) return;
      activeIndex = nextIndex;
      section.dataset.activeIndex = String(nextIndex);
      updateAmbient(nextIndex);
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
        ambientLayers.forEach((layer) => {
          layer.classList.remove("is-visible");
          layer.style.backgroundImage = "none";
        });
      };
    }

    section.dataset.motionMode = "pinned";
    viewport.scrollLeft = 0;
    // Every slide is exactly one viewport wide. Calculating travel from the
    // slide count avoids transformed scale previews changing scrollWidth.
    const getTravelDistance = () => Math.max(0, (slides.length - 1) * viewport.clientWidth);

    gsap.set(track, { x: 0, force3D: true, willChange: "transform" });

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
        invalidateOnRefresh: true,
        onUpdate: (self) => setActiveIndex(self.progress),
        onRefresh: (self) => setActiveIndex(self.progress),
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
      ambientLayers.forEach((layer) => {
        layer.classList.remove("is-visible");
        layer.style.backgroundImage = "none";
      });
    };
  }, {
    scope: sectionRef,
    dependencies: [itemKey, slideSelector, triggerId, prefersReducedMotion, onActiveIndexChange, ambientImages],
    revertOnUpdate: true,
  });
}
