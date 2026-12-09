"use client";
import { useEffect, useMemo, useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import PortfolioRail from "@/components/PortfolioRail";
import { portfolioItems } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

type SortMode = "featured" | "title-asc" | "title-desc";

export default function PortfolioPage() {
  const [query, setQuery] = useState("");
  const [projectFocus, setProjectFocus] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [urlReady, setUrlReady] = useState(false);
  const technologies = useMemo(
    () => [...new Set(portfolioItems.flatMap((item) => item.tags))].sort((a, b) => a.localeCompare(b)),
    [],
  );


  useEffect(() => {
    const readFilters = () => {
      const params = new URLSearchParams(window.location.search);
      const focus = params.get("focus") ?? "all";
      const sort = params.get("sort") ?? "featured";
      setQuery(params.get("q") ?? "");
      setProjectFocus(technologies.includes(focus) ? focus : "all");
      setSortMode(sort === "title-asc" || sort === "title-desc" ? sort : "featured");
      setUrlReady(true);
    };
    queueMicrotask(readFilters);
    window.addEventListener("popstate", readFilters);
    return () => window.removeEventListener("popstate", readFilters);
  }, [technologies]);

  useEffect(() => {
    if (!urlReady) return;
    const params = new URLSearchParams(window.location.search);
    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");
    if (projectFocus !== "all") params.set("focus", projectFocus);
    else params.delete("focus");
    if (sortMode !== "featured") params.set("sort", sortMode);
    else params.delete("sort");
    const search = params.toString();
    const nextUrl = window.location.pathname + (search ? "?" + search : "") + window.location.hash;
    window.history.replaceState(window.history.state, "", nextUrl);
  }, [query, projectFocus, sortMode, urlReady]);
  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = portfolioItems.filter((item) => {
      const searchText = [item.title, item.client, item.description, item.projectType, ...item.capabilities, ...item.tags].join(" ").toLowerCase();
      const matchesQuery = !normalizedQuery || searchText.includes(normalizedQuery);
      const matchesProjectFocus = projectFocus === "all" || item.tags.includes(projectFocus);
      return matchesQuery && matchesProjectFocus;
    });
    if (sortMode === "title-asc") return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    if (sortMode === "title-desc") return [...matches].sort((a, b) => b.title.localeCompare(a.title));
    return matches;
  }, [query, projectFocus, sortMode]);


  function clearFilters() {
    setQuery("");
    setProjectFocus("all");
    setSortMode("featured");
  }

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Corvix Portfolio",
    itemListElement: portfolioItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: `${SITE_URL}/case-studies/${item.id}`,
    })),
  };

  return (
    <PageWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <div className="page-shell portfolio-page-shell">

        <PageHeader
          eyebrow="Our work & ecosystem"
          title="Portfolio"
          description="Explore selected digital products and client work, from portfolio and real-estate experiences to financial services and applied machine-learning interfaces."
          breadcrumbs={[]}
        />
        <div data-reveal>
          <p className="page-lede">Each project below links to a case study covering the challenge, our approach, the capabilities delivered, and what you can verify on the live project. We document confirmed scope only — work you can check at the links provided — rather than publishing outcome claims we cannot evidence. Filter by project focus or search by service, technology, or industry to find relevant work.</p>
        </div>
        <form data-reveal className="portfolio-toolbar" role="search" aria-label="Search and filter portfolio projects" onSubmit={(event) => event.preventDefault()}>
          <div className="portfolio-control portfolio-search-control">
            <label htmlFor="portfolio-search">Search projects</label>
            <input
              id="portfolio-search"
              name="q"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g., roofing, Next.js…"
              autoComplete="off"
            />
          </div>
          <div className="portfolio-control">
            <label htmlFor="portfolio-project-focus">Project focus</label>
            <select id="portfolio-project-focus" name="projectFocus" value={projectFocus} onChange={(event) => setProjectFocus(event.target.value)}>
              <option value="all">All project areas</option>
              {technologies.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
            </select>
          </div>
          <div className="portfolio-control">
            <label htmlFor="portfolio-sort">Sort projects</label>
            <select id="portfolio-sort" name="sort" value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)}>
              <option value="featured">Featured order</option>
              <option value="title-asc">Project name: A–Z</option>
              <option value="title-desc">Project name: Z–A</option>
            </select>
          </div>
        </form>
        <div data-reveal className="portfolio-results-row">
          <p role="status" aria-live="polite">Showing {visibleProjects.length} of {portfolioItems.length} projects</p>
          <button type="button" onClick={clearFilters} disabled={!query && projectFocus === "all" && sortMode === "featured"}>Clear filters</button>
        </div>
        <h2 className="sr-only">Our Work</h2>
        {visibleProjects.length > 0 ? (
          <PortfolioRail items={visibleProjects} />
        ) : (
          <div className="portfolio-empty-state" role="status">
            <h2>No matching projects</h2>
            <p>Try a different project name or focus area, or clear the filters to see every Corvix project.</p>
            <button type="button" onClick={clearFilters}>Show all projects</button>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
