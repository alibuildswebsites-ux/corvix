import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getBlogReadingTime, getBlogFormattedDate } from "@/data/blogs";
import PageHeader from "@/components/PageHeader";
import { blogCategories } from "@/lib/blog-taxonomy";

const PAGE_SIZE = 6;
const ARCHIVE_DESCRIPTION = "Browse more Corvix articles on software engineering, applied AI, founder operations, and U.S. business setup from the Corvix blog archive.";
type Props = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  const totalPages = Math.ceil(blogPosts.length / PAGE_SIZE);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return { title: `Blog archive — Page ${page}`, description: ARCHIVE_DESCRIPTION, robots: { index: false, follow: true }, alternates: { canonical: `/blog/page/${page}` }, openGraph: { title: `Blog archive — Page ${page} | Corvix`, description: ARCHIVE_DESCRIPTION, type: "website", url: `/blog/page/${page}`, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] }, twitter: { card: "summary_large_image", title: `Blog archive — Page ${page} | Corvix`, description: ARCHIVE_DESCRIPTION, images: ["/og-image.png"] } };
}

export default async function BlogArchivePage({ params }: Props) {
  const { page } = await params;
  const pageNumber = Number(page);
  const totalPages = Math.ceil(blogPosts.length / PAGE_SIZE);
  if (!Number.isInteger(pageNumber) || pageNumber < 2 || pageNumber > totalPages) notFound();
  const posts = blogPosts.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Engineering & AI insights" title="Blog" description={ARCHIVE_DESCRIPTION} breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: `Page ${pageNumber}` }]} />
      <nav data-reveal aria-label="Blog categories">
        <ul className="category-list">
          <li><Link href="/blog">All articles</Link></li>
          {blogCategories.map((category) => <li key={category.slug}><Link href={`/blog/category/${category.slug}`}>{category.label} ({category.count})</Link></li>)}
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
      <nav data-reveal aria-label="Blog pagination" className="pagination">
        <Link href={pageNumber === 2 ? "/blog" : `/blog/page/${pageNumber - 1}`} rel="prev"><ArrowLeft size={13} className="inline" aria-hidden="true" /> Newer articles</Link>
        <span className="text-xs text-[var(--site-muted)]">Page {pageNumber} of {totalPages}</span>
        {pageNumber < totalPages ? <Link href={`/blog/page/${pageNumber + 1}`} rel="next">Older articles <ArrowRight size={13} className="inline" aria-hidden="true" /></Link> : <span aria-hidden="true" />}
      </nav>
    </div>
  );
}
