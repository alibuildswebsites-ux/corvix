# Visual / Mobile — findings

Source: capture_screenshot.py (desktop/laptop/tablet/mobile, screenshots/), analyze_visual.py, homepage screenshots read directly.

- Mobile: viewport meta present, no horizontal scroll, touch targets OK, base font 16px readable (analyze_visual.py).
- Desktop above the fold: H1 + primary CTAs visible; the AgentWebsiteBuilder form sits at/below the fold edge, competing with two hero CTAs ('Start a project' ×2 paths + 'Build my website').
- Mobile above the fold: H1, subcopy and both CTAs fit; menu button is a large touch target; form stacks cleanly below.
- 'Pause headline motion' control is small low-contrast text on desktop — verify its target size and keyboard operability (Performance finding).
- Note: screenshots were rendered with Chromium sandbox disabled because this audit ran as root on the audit host (tool warning: 'running as root, where Chromium's sandbox cannot start'). This is an audit-environment caveat, not a site defect.

No blocking visual/mobile defects. Priority is CTA hierarchy (SXO finding), not layout repair.
