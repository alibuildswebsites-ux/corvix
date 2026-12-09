# Interaction patterns — work rail

The source is a **scroll-driven horizontal rail**, not a standard auto-advancing carousel. Use GSAP ScrollTrigger `pin: true`, `scrub: true`, `ease: "none"`, and a dynamic end equal to the measured track travel distance. Do not add timed autoplay, button-only state changes, or independent card transforms. The same progress value runs backward naturally on upward scroll. Card links remain normal navigation links.
