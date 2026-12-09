# AI Search / GEO — findings

Score contribution: AI Search Readiness 62/100 (weight 10).

- **High — Brand entity is ambiguous across the web — 'Corvix' is a crowded name.** WebSearch (2026-12-09) for the brand returns corvix.co (Colombia SaaS), corvix.tech, corvix.ca (Canadian web studio), corvix.com (domain sale), a ThemeForest 'Corvix' theme, plus LinkedIn 'Crovix Labs' and 'Corvx/Cvorix' firms. This site appears, but always inside a crowd of same-name entities, and no sameAs graph on the site disambiguates it.
- **Medium — Absent from top WebSearch results for category queries.** Search & Entity Grounding Check (WebSearch Proxy), 2026-12-09: site absent from returned top results for 'AI agent development agency Austin TX', 'hire web development agency Austin Texas Next.js', and 'Texas LLC formation service Austin' — dedicated local competitors dominate those SERPs. Brand queries do surface the site and its LinkedIn presence.
- **Low — No deliberate AI-crawler policy or Content-Signal.** agentic_check.py: robots-ai-groups = info (no named groups), content-signal = info (none declared). Everything falls through to *.
- **Low — Markdown delivery absent; llms.txt structure can be tightened.** agentic_check.py markdown-delivery: /index.md 404, no Accept negotiation. llms.txt passes Lighthouse rules with two info notes (plain-text list items inside the 'Core Capabilities & Services' H2 section).
- **Info — WebMCP / agent discovery files are N/A for this brochure site.** agentic_check.py: webmcp-entry-point N/A, well-known api-catalog/agent-card/UCP/ARD all 404 (expected — no API/OAuth/commerce surface), contact form unannotated (0/1 forms).
