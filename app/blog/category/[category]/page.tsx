import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getBlogReadingTime, getBlogFormattedDate } from "@/data/blogs";
import PageHeader from "@/components/PageHeader";
import { blogCategories, blogCategoryDescriptions, blogCategoryIntros, getCategoryBySlug } from "@/lib/blog-taxonomy";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return blogCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const item = getCategoryBySlug(category);
  if (!item) return { title: "Category not found" };
  const description = blogCategoryDescriptions[item.label] ?? `Practical articles and guidance about ${item.label.toLowerCase()} from Corvix.`;
  const categoryTitles: Record<string, string> = {
    AI: "AI Articles: Agents, RAG & LLM Workflows",
    Business: "Business Formation & Startup Operations",
    Engineering: "Engineering Articles: Web, Mobile & AI Systems",
  };
  const title = categoryTitles[item.label] ?? `${item.label} articles`;
  return { title, description, alternates: { canonical: `/blog/category/${item.slug}` }, openGraph: { title: `${title} | Corvix`, description, type: "website", url: `/blog/category/${item.slug}`, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] } };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { category } = await params;
  const selected = getCategoryBySlug(category);
  if (!selected) notFound();
  const posts = blogPosts.filter((post) => post.category === selected.label);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Engineering & AI Insights" title={selected.label} description={blogCategoryDescriptions[selected.label] ?? `Practical articles and guidance about ${selected.label.toLowerCase()} from Corvix.`} breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: selected.label }]} />
      {blogCategoryIntros[selected.label] && (
        <p data-reveal className="page-lede">{blogCategoryIntros[selected.label]}</p>
      )}
      <nav data-reveal aria-label="Blog categories">
        <ul className="category-list">
          <li><Link href="/blog">All articles</Link></li>
          {blogCategories.map((item) => <li key={item.slug}><Link href={`/blog/category/${item.slug}`} aria-current={item.slug === selected.slug ? "page" : undefined}>{item.label} ({item.count})</Link></li>)}
        </ul>
      </nav>
      <h2 className="sr-only">Articles</h2>
      <div className="blog-grid" data-reveal-stagger="0.07">
        {posts.map((post) => (
          <Link data-reveal key={post.slug} href={`/blog/${post.slug}`} className="blog-card group">
            <p className="card-kicker">{post.category}{post.targetLocation ? ` · ${post.targetLocation}` : ""}</p>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <div className="blog-card-footer">
              <span className="inline-flex items-center gap-2"><Calendar size={12} aria-hidden="true" /><time dateTime={post.date}>{getBlogFormattedDate(post.date)}</time></span>
              <span className="inline-flex items-center gap-2"><Clock size={12} aria-hidden="true" />{getBlogReadingTime(post)}</span>
              <span className="inline-flex items-center gap-1 text-[var(--site-accent)]">Read <ArrowRight size={13} aria-hidden="true" /></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
