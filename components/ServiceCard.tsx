import Link from "next/link";
import { ArrowUpRight, Bot, Building2, Globe, Smartphone, Workflow, Gauge, Zap, type LucideIcon } from "lucide-react";
import type { Service } from "@/data/services";

const ICONS: Record<string, LucideIcon> = { Globe, Smartphone, Bot, Building2, Workflow, Gauge };

export default function ServiceCard({ service, index }: { service: Service; index?: number }) {
  const Icon = ICONS[service.iconName] ?? Zap;
  return (
    <Link href={`/services/${service.slug}`} data-reveal className="service-card group">
      <p className="card-kicker"><span className="service-card-icon"><Icon size={17} strokeWidth={1.65} aria-hidden="true" /></span><span>{service.category}</span>{typeof index === "number" && <span className="service-card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}</p>
      <h3>{service.title}</h3>
      <p>{service.tagline}</p>
      <span className="card-link">Learn more <ArrowUpRight size={14} aria-hidden="true" /></span>
    </Link>
  );
}
