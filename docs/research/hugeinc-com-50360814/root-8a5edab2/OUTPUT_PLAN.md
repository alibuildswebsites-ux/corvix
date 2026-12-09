# Output plan — Huge homepage work rail

- **Source URL:** https://www.hugeinc.com/
- **Source site key:** `hugeinc-com-50360814` (SHA-256 of normalized origin, first 8 hex characters)
- **Source page key:** `root-8a5edab2` (SHA-256 of `/`, first 8 hex characters)
- **Destination application root:** `/root/Desktop/corvix`
- **Destination route:** `/` (existing homepage; update only the work section)
- **Requested scope:** Reproduce the scroll-down / scroll-up card-rail animation in Huge's homepage “Our work.” section. Keep Corvix content, identity, assets, case-study destinations, navigation, footer and all other homepage sections.
- **Implementation component:** `components/sites/hugeinc-com-50360814/root-8a5edab2/HomeWorkRail.tsx`
- **Reference spec:** `docs/research/hugeinc-com-50360814/root-8a5edab2/components/HomeWorkRail.md`
- **Reference screenshots:** `docs/design-references/hugeinc-com-50360814/root-8a5edab2/`
- **Shared foundation changes:** None. Reuse the existing GSAP / ScrollTrigger setup and Corvix theme tokens; all new styles are scoped to the new homepage rail.
- **Preservation check:** The existing homepage and all non-homepage routes/components remain in place. The source site's copy, logos and imagery are not copied.
