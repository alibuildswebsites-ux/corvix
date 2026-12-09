# Reference and destination interaction contract

## Shared Corvix shell

- Sticky header stays 68px high on desktop and mobile.
- Desktop Explore disclosure and mobile navigation retain their existing semantic controls and keyboard support.
- Theme toggle persists the selected theme under `corvix-theme`; light and dark palettes use semantic CSS variables.
- Footer remains a full-width surface with destination-owned navigation.

## Destination interactions that must remain functional

- Home Project Console: Overview, Services, Selected Work, How We Work; service selection changes the real service-detail view.
- Blog Featured: Previous/Next changes the selected real post and updates the item counter and metadata panel.
- Blog archive: topic links navigate to populated categories; pagination navigates to existing post records only.
- Portfolio: search, technology filter, sorting, reset and empty state use real portfolio metadata.
- Contact: required name/email/message validation, optional service select, Formspree pending/success/error/retry flow and honeypot remain intact. QA must not submit a real contact message.
- Mobile/desktop nav: open/close, Escape, focus handling, `aria-expanded`, and body scroll locking remain in place.

## Accessibility/performance constraints

- Maintain visible keyboard focus, descriptive labels for icon-only controls, and correct landmark/heading hierarchy.
- 44px minimum touch target for core controls where practical; no hover-only navigation.
- `prefers-reduced-motion` remains respected.
- Screenshots must be captured after theme transitions settle; the body currently uses a theme transition, and mid-transition screenshots are not valid theme evidence.
