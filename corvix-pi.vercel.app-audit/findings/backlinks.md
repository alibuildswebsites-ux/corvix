# Backlinks — findings (free tier only)

Source: backlinks_auth.py --check -> Tier 0 (Common Crawl Web Graph cached domains: 0; Moz/Bing/Keywords Everywhere keys missing). commoncrawl_graph.py run returned no usable graph data for this *.vercel.app subdomain host.

Result: referral profile is **unavailable/unmeasured** in this audit — no referring-domain, anchor-text or toxicity claims are made. Internal linking is strong (footer sitewide mesh; 0 orphans; homepage inlinks=40), which is the only link evidence available here.

To measure: add a free Moz API key or Bing Webmaster key (backlinks_auth.py guides) and re-run seo-backlinks on the owned domain after migration.
