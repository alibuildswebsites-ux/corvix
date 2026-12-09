"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useReveal } from "@/hooks/useReveal";

export default function ScrollRevealRoot({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useReveal(rootRef, pathname);
  return <div ref={rootRef} className="scroll-reveal-scope">{children}</div>;
}
