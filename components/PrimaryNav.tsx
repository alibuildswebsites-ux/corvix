"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  Layers3,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { services } from "@/data/services";

const links: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/services", label: "Services", icon: Layers3 },
  { href: "/portfolio", label: "Portfolio", icon: BriefcaseBusiness },
  { href: "/blog", label: "Blog", icon: BookOpenText },
  { href: "/about", label: "About", icon: Building2 },
];

export default function PrimaryNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(pathname.startsWith("/services/"));
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);
  const resourcesMenuRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileServicesTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuTrigger = triggerRef.current;
    const inertTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main, .site-footer, .site-wordmark, .primary-nav, .header-actions",
      ),
    ).map((element) => ({ element, wasInert: element.inert }));

    document.body.style.overflow = "hidden";
    inertTargets.forEach(({ element }) => { element.inert = true; });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        mobilePanelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => !element.hasAttribute("hidden") && element.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        triggerRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !mobilePanelRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !mobilePanelRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      inertTargets.forEach(({ element, wasInert }) => { element.inert = wasInert; });
      window.removeEventListener("keydown", onKeyDown);
      menuTrigger?.focus();
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!resourcesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setResourcesOpen(false);
        resourcesTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!resourcesMenuRef.current?.contains(event.target as Node)) setResourcesOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [resourcesOpen]);


  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/portfolio" && pathname.startsWith("/case-studies/"));

  // Highlight only the route that is actually open. Scrolling through homepage
  // sections must not make a different page look like the current route.
  const activeClass = (href: string) => (isActive(href) ? "active" : "");

  return (
    <>
      <nav className="primary-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={activeClass(link.href)}
          >
            {link.label}
            {isActive(link.href) && (
              prefersReducedMotion
                ? <span className="primary-nav-active-indicator" aria-hidden="true" />
                : <motion.span layoutId="primary-nav-active" className="primary-nav-active-indicator" aria-hidden="true" initial={false} transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.8 }} />
            )}
          </Link>
        ))}
        <div
          className="resources-menu"
          ref={resourcesMenuRef}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setResourcesOpen(false);
          }}
        >
          <button
            ref={resourcesTriggerRef}
            type="button"
            aria-expanded={resourcesOpen}
            aria-controls={resourcesOpen ? "resources-links" : undefined}
            className={pathname.startsWith("/services/") ? "active" : ""}
            onClick={() => setResourcesOpen((open) => !open)}
          >
            Explore <ChevronDown size={14} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {resourcesOpen && (
              <motion.div
                id="resources-links"
                className="resources-popover"
                initial={prefersReducedMotion ? false : "hidden"}
                animate="show"
                exit="hidden"
                style={{ transformOrigin: "top right" }}
                variants={{
                  hidden: { opacity: 0, scale: 0.96, y: -4, transition: { duration: prefersReducedMotion ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] } },
                  show: { opacity: 1, scale: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1], staggerChildren: prefersReducedMotion ? 0 : 0.03 } },
                }}
              >
                <p className="resources-popover-label">Service details</p>
                {services.map((service) => (
                  <motion.span key={service.slug} className="resources-popover-item" variants={prefersReducedMotion ? undefined : { hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } } }}>
                    <Link href={`/services/${service.slug}`} onClick={() => setResourcesOpen(false)}>
                      {service.title}
                    </Link>
                  </motion.span>
                ))}
                <p className="resources-popover-label">More</p>
                <motion.span className="resources-popover-item" variants={prefersReducedMotion ? undefined : { hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } } }}>
                  <Link href="/contact" onClick={() => setResourcesOpen(false)}>Contact Corvix</Link>
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <button
        ref={triggerRef}
        type="button"
        className="mobile-menu-trigger"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls={mobileOpen ? "mobile-primary-menu" : undefined}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.span
            key={mobileOpen ? "close" : "open"}
            className="mobile-menu-trigger-icon"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, rotate: mobileOpen ? -70 : 70, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: mobileOpen ? 70 : -70, scale: 0.8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {mobileOpen
              ? <X size={20} strokeWidth={1.7} />
              : <Menu size={20} strokeWidth={1.7} />}
          </motion.span>
        </AnimatePresence>
      </button>

      {typeof document !== "undefined" && createPortal(
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              tabIndex={-1}
              aria-label="Dismiss navigation menu"
              className="mobile-nav-backdrop"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            />
            <motion.div
              ref={mobilePanelRef}
              id="mobile-primary-menu"
              className="mobile-nav-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-nav-title"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34, mass: 0.9 }}
            >
              <div className="mobile-nav-inner">
                <div className="mobile-nav-heading">
                  <div>
                    <p className="mobile-nav-eyebrow">CORVIX / MENU</p>
                    <h2 id="mobile-nav-title">Explore Corvix</h2>
                  </div>
                  <span className="mobile-nav-index">05 LINKS</span>
                </div>

                <nav className="mobile-nav-primary-links" aria-label="Mobile navigation">
                  {links.map(({ href, label, icon: Icon }, index) => (
                    <Link
                      key={href}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={href}
                      aria-current={isActive(href) ? "page" : undefined}
                      className={`mobile-nav-link ${activeClass(href)}`}
                      style={{ "--menu-index": index } as CSSProperties}
                      onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}
                    >
                      <span className="mobile-nav-link-icon"><Icon size={18} strokeWidth={1.65} aria-hidden="true" /></span>
                      <span>{label}</span>
                      <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                  ))}
                </nav>

                <section className="mobile-nav-services-group" aria-labelledby="mobile-services-heading">
                  <button
                    id="mobile-services-heading"
                    ref={mobileServicesTriggerRef}
                    type="button"
                    className="mobile-nav-services-trigger"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-links"
                    onClick={() => {
                      if (mobileServicesOpen && mobilePanelRef.current?.contains(document.activeElement)) {
                        setMobileServicesOpen(false);
                        requestAnimationFrame(() => mobileServicesTriggerRef.current?.focus());
                      } else {
                        setMobileServicesOpen((open) => !open);
                      }
                    }}
                  >
                    <span>Service details</span>
                    <span className="mobile-nav-services-count">{String(services.length).padStart(2, "0")}</span>
                    <span className={`mobile-nav-services-chevron${mobileServicesOpen ? " is-open" : ""}`} aria-hidden="true">
                      <ChevronDown size={15} strokeWidth={1.7} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        id="mobile-services-links"
                        className="mobile-nav-services"
                        role="region"
                        aria-labelledby="mobile-services-heading"
                        initial={prefersReducedMotion ? false : "closed"}
                        animate="open"
                        exit="closed"
                        variants={{
                          open: { height: "auto", opacity: 1, transition: { duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1], staggerChildren: prefersReducedMotion ? 0 : 0.035 } },
                          closed: { height: 0, opacity: 0, transition: { duration: prefersReducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] } },
                        }}
                      >
                        {services.map((service, index) => (
                          <motion.span
                            key={service.slug}
                            className="mobile-nav-service-item"
                            variants={{
                              open: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] } },
                              closed: { opacity: 0, transition: { duration: prefersReducedMotion ? 0 : 0.1 } },
                            }}
                          >
                            <Link
                              href={`/services/${service.slug}`}
                              aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                              onClick={() => { setMobileOpen(false); setMobileServicesOpen(true); }}
                            >
                              <span className="mobile-nav-service-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                              <span className="mobile-nav-service-text">
                                <span className="mobile-nav-service-title">{service.title}</span>
                                <span className="mobile-nav-service-tagline">{service.tagline}</span>
                              </span>
                              <span className="mobile-nav-service-arrow" aria-hidden="true"><ArrowUpRight size={14} strokeWidth={1.6} /></span>
                            </Link>
                          </motion.span>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>

                <div className="mobile-nav-bottom" style={{ "--menu-index": links.length + 1 } as CSSProperties}>
                  <p>Building useful digital products, with care.</p>
                  <div className="mobile-nav-meta">
                    <span className="mobile-nav-meta-label">Austin, Texas · Remote-first</span>
                    <a href="mailto:alibuildswebsites@gmail.com" className="mobile-nav-meta-link">
                      <span>alibuildswebsites@gmail.com</span>
                      <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mobile-nav-bottom-actions">
                    <Link href="/contact" className="mobile-nav-cta" onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}>
                      Start a project<span className="header-cta-icon" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.7} /></span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </>
  );
}
