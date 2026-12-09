import type { PortfolioItem } from "@/data/portfolio";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projectThemes: Record<string, { background: string; foreground: string; muted: string; accent: string }> = {
  "lutz-roofing": { background: "#153f32", foreground: "#f4f7f3", muted: "#c0d0c7", accent: "#9bd7a9" },
  "maham-ali": { background: "#e7eee5", foreground: "#17231b", muted: "#526052", accent: "#176f43" },
  "tabs-manager": { background: "#202521", foreground: "#f4f6f3", muted: "#b3bdb4", accent: "#8bd69f" },
  "lofton-platform": { background: "#dce7e3", foreground: "#14231d", muted: "#50655b", accent: "#167a4b" },
  "jailbreak-detection": { background: "#20252b", foreground: "#f3f5f7", muted: "#aeb8c2", accent: "#9cc5e8" },
};

export default function PortfolioCard({ item, index = 0 }: { item: PortfolioItem; index?: number }) {
  const theme = projectThemes[item.id] ?? projectThemes["tabs-manager"];
  return (
    <article
      id={`portfolio-project-${item.id}`}
      className="portfolio-card"
      data-project-index={index}
      style={{
        "--project-bg": theme.background,
        "--project-fg": theme.foreground,
        "--project-muted": theme.muted,
        "--project-accent": theme.accent,
      } as React.CSSProperties}
    >
      <div className="portfolio-card-visual">
        <Link href={`/case-studies/${item.id}`} className="portfolio-card-image" aria-label={`View ${item.title} case study`}>
          <Image src={item.imageUrl} alt={`${item.title} project preview`} fill sizes="(max-width: 600px) calc(100vw - 74px), min(1200px, calc(100vw - 72px))" priority={index === 0} loading={index === 0 ? undefined : "lazy"} decoding="async" fetchPriority={index === 0 ? "high" : "low"} />
        </Link>
        <div className="portfolio-card-overlay">
          <span className="portfolio-card-kicker">{item.client}</span>
          <Link href={`/case-studies/${item.id}`} className="portfolio-card-open" aria-label={`Open ${item.title} case study`}>
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <div className="portfolio-card-title-block">
            <p>PROJECT / {String(index + 1).padStart(2, "0")}</p>
            <h3>{item.title}</h3>
          </div>
        </div>
      </div>
      <div className="portfolio-card-body">
        <div className="portfolio-card-summary">
          <p>{item.description}</p>
          <div className="portfolio-card-tags" aria-label="Project capabilities">
            {item.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <div className="portfolio-card-actions">
          <Link href={`/case-studies/${item.id}`}>Explore project <ArrowUpRight size={14} aria-hidden="true" /></Link>
          {item.liveUrl && <a href={item.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} aria-hidden="true" /> Live site</a>}
          {item.githubUrl && <a href={item.githubUrl} target="_blank" rel="noopener noreferrer"><Code2 size={13} aria-hidden="true" /> GitHub</a>}
        </div>
      </div>
    </article>
  );
}
