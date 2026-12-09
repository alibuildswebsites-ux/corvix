import type { ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  size?: "default" | "compact";
};

export default function PageHeader({ eyebrow, title, description, breadcrumbs = [], actions, size = "default" }: Props) {
  return (
    <header className={`page-header ${size === "compact" ? "page-header-compact" : ""}`} data-reveal>
      <Breadcrumbs items={breadcrumbs} />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p className="page-lede">{description}</p>}
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}
