# Agentic readiness — findings

Source: agentic_check.py https://corvix-pi.vercel.app/ --json (2026-12-09).

- P0: server-rendered pass (644 words without JS), robots reachable pass, robots AI groups info (no named groups — policy decision pending, fixes/03).
- P1: llms.txt pass, robots user-agents pass, Content-Signal info, markdown delivery info (optional).
- P2/P3: WebMCP entry point N/A, well-known discovery endpoints 404/N/A — expected for a brochure site with no API, OAuth or commerce surface.
- Lighthouse Agentic Browsing fraction: **not measured** — local Lighthouse failed in this environment (Chrome debugging port error); no PSI API key configured. Recorded as unavailable, not estimated.

Agentic fraction is unavailable data; agent-readiness strengths today are server rendering, llms.txt/llms-full.txt and permissive robots.
