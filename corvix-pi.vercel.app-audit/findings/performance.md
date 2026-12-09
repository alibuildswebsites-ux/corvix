# Performance (Core Web Vitals) — findings

Score 68/100 (weight 10, lab/proxy evidence only — field data unavailable).

- **High — Field Core Web Vitals are unmeasured — no pass can be claimed.** No CrUX/GSC/PageSpeed credentials are configured (google_auth.py --check: Tier -1, all missing), and the local Lighthouse run in this environment failed (Chrome debugging port error in lighthouse_agentic.py). All performance evidence here is lab/proxy only.
- **Medium — Shared JS/CSS payload is heavy for a marketing site.** Largest built chunks gzip to ≈68.9 KB, 67.8 KB, 64.2 KB, 59.7 KB and 40.5 KB before page chunks; app/globals.css is 2,848 lines / 129 KB raw (≈21.6 KB gz for the main stylesheet). GSAP + framer-motion are both dependencies, and components/HeroCanvas.tsx (three) and components/ProjectConsole.tsx are unreferenced in current source but the animation stack is loaded sitewide via layout/scroll-reveal.
- **Medium — Fill images ship without width/height attributes.** page_checks.py: homepage 2/2 and case-study template 1/1 images missing dimensions (next/image fill). Containers appear aspect-constrained in layout, which mitigates shift, but the attribute-level signal is absent.
- **Low — Motion-heavy hero interactions have no INP measurement.** Kinetic headline rotation, GSAP scroll reveals (data-reveal) and the agent-builder widget run on the homepage; reduced-motion handling exists ('Pause headline motion', prefers-reduced-motion in theme init) but interaction latency is unmeasured.
