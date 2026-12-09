"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { RefObject } from "react";

/**
 * Scroll-to-focus reveal used throughout Corvix. Blocks wait in a soft,
 * slightly raised state until they enter the reading area, then resolve once.
 * IntersectionObserver keeps the same behavior for client-filtered content.
 */
export function useReveal(
  containerRef: RefObject<HTMLElement | null>,
  routeKey = "",
) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(() => {
    const container = containerRef.current;
    if (!container) return;

    const root = document.documentElement;
    const initialized = new WeakSet<HTMLElement>();
    const pending = new Set<HTMLElement>();

    root.dataset.motion = prefersReducedMotion ? "reduced" : "enabled";

    const revealObserver = prefersReducedMotion
      ? null
      : new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const element = entry.target as HTMLElement;
            revealObserver?.unobserve(element);
            pending.delete(element);

            const duration = Math.min(1.4, Math.max(0.25, Number(element.dataset.revealDuration ?? 0.78)));
            const explicitDelay = Number(element.dataset.revealDelay);
            const staggerRoot = element.closest<HTMLElement>("[data-reveal-stagger]");
            const siblings = staggerRoot
              ? Array.from(staggerRoot.querySelectorAll<HTMLElement>("[data-reveal]"))
              : [];
            const siblingIndex = siblings.indexOf(element);
            const stagger = Number(staggerRoot?.dataset.revealStagger ?? 0);
            const inferredDelay = stagger > 0 ? Math.min(0.36, siblingIndex * stagger) : 0;
            const delay = Number.isFinite(explicitDelay) ? explicitDelay : inferredDelay;

            gsap.to(element, {
              autoAlpha: 1,
              filter: "blur(0px)",
              y: 0,
              duration,
              delay: Math.max(0, delay),
              ease: "power3.out",
              clearProps: "filter,opacity,transform,willChange,visibility",
              onComplete: () => {
                element.dataset.revealed = "true";
              },
            });
          });
        }, {
          // Start when the top edge reaches 86% of the viewport, matching the
          // reading-area threshold used in the reference recording.
          rootMargin: "0px 0px -14% 0px",
          threshold: 0,
        });

    const setupElement = (element: HTMLElement) => {
      if (initialized.has(element)) return;
      initialized.add(element);

      if (prefersReducedMotion) {
        element.dataset.revealed = "true";
        gsap.set(element, { clearProps: "filter,opacity,transform,willChange,visibility" });
        return;
      }

      const blur = Math.min(14, Math.max(0, Number(element.dataset.revealBlur ?? 10)));
      const y = Math.min(28, Math.max(0, Number(element.dataset.revealY ?? 12)));
      gsap.set(element, {
        autoAlpha: 0.28,
        filter: `blur(${blur}px)`,
        y,
        force3D: true,
        willChange: "transform, filter, opacity",
      });
      pending.add(element);
      revealObserver?.observe(element);
    };

    const collectTargets = (node: Node): HTMLElement[] => {
      if (!(node instanceof HTMLElement)) return [];
      const targets: HTMLElement[] = [];
      if (node.matches("[data-reveal]")) targets.push(node);
      targets.push(...node.querySelectorAll<HTMLElement>("[data-reveal]"));
      return targets;
    };

    container.querySelectorAll<HTMLElement>("[data-reveal]").forEach(setupElement);

    // Filtered/sorted lists and other client-rendered content receive the same
    // animation when React inserts new nodes after initial page setup.
    const mutationObserver = new MutationObserver((records) => {
      const removed = new Set<HTMLElement>();
      const added = new Set<HTMLElement>();
      records.forEach((record) => {
        record.removedNodes.forEach((node) => collectTargets(node).forEach((el) => removed.add(el)));
        record.addedNodes.forEach((node) => collectTargets(node).forEach((el) => added.add(el)));
      });

      removed.forEach((element) => {
        revealObserver?.unobserve(element);
        pending.delete(element);
        initialized.delete(element);
        gsap.killTweensOf(element);
      });
      added.forEach(setupElement);
    });
    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      revealObserver?.disconnect();
      pending.forEach((element) => gsap.killTweensOf(element));
      pending.clear();
    };
  }, {
    scope: containerRef,
    dependencies: [prefersReducedMotion, routeKey],
    revertOnUpdate: true,
  });
}
