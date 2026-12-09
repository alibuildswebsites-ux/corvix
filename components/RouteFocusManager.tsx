"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Move keyboard/screen-reader focus to new route content. Forward client
 * navigations start at the top so the incoming page's scroll reveals begin in
 * the expected sequence; browser back/forward keeps the browser's saved scroll.
 */
export default function RouteFocusManager() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const isHistoryNavigation = useRef(false);

  useEffect(() => {
    const markHistoryNavigation = () => {
      isHistoryNavigation.current = true;
    };
    window.addEventListener("popstate", markHistoryNavigation);
    return () => window.removeEventListener("popstate", markHistoryNavigation);
  }, []);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const restoreHistoryPosition = isHistoryNavigation.current;
    isHistoryNavigation.current = false;

    const frame = window.requestAnimationFrame(() => {
      if (!restoreHistoryPosition) {
        // Override the document's smooth-scroll preference for route changes;
        // this is navigation, not an in-page scrolling animation.
        const previousBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        document.documentElement.style.scrollBehavior = previousBehavior;
      }
      document.getElementById("main")?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
