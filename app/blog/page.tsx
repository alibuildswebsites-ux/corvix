import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { blogPosts, getBlogReadingTime, getBlogFormattedDate } from "@/data/blogs";
import { blogCategories, blogCategoryDescriptions } from "@/lib/blog-taxonomy";
import FeaturedPost from "@/components/FeaturedPost";

const PAGE_SIZE = 6;
export const metadata: Metadata = {
  title: "Engineering, AI & Business Insights",
  description: "Practical guides on software engineering, AI agents, web performance, mobile development, and U.S. business setup from the Corvix team.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Engineering, AI & Business Insights | Corvix", description: "Practical guides on software engineering, AI agents, web performance, mobile development, and U.S. business setup from the Corvix team.", type: "website", url: "/blog", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] },
};

export default function BlogPage() {
  const featuredPosts = blogPosts.slice(0, 3);
  const totalPages = Math.ceil(blogPosts.length / PAGE_SIZE);

  return (
    <div className="blog-index-page">
      <header className="blog-index-header" data-reveal>
        <p className="blog-index-kicker">Blog</p>
        <h1>Blog</h1>
        <p className="blog-index-description">
          Engineering, applied AI, and the decisions behind building and
          operating a growing business.
        </p>
        <nav className="blog-topic-nav" aria-label="Blog topics">
          {blogCategories.map((category) => (
            <Link key={category.slug} href={`/blog/category/${category.slug}`}>
              {category.label}
            </Link>
          ))}
        </nav>
      </header>

      <p data-reveal className="article-intro-copy">
        Articles are written by the Corvix team and researched against primary sources — framework documentation, official filing guidance, and standards bodies — which are linked at the end of each guide. When platforms or rules change, guides are updated and dated rather than left to age silently.
      </p>

      <div className="blog-index-flow">
        <FeaturedPost posts={featuredPosts} />

        {blogCategories.map((category) => {
          const categoryPosts = blogPosts
            .filter((post) => post.category === category.label && !featuredPosts.some((featured) => featured.slug === post.slug))
            .slice(0, 2);
          if (!categoryPosts.length) return null;

          return (
            <section className="blog-category-section" key={category.slug}>
              <header className="blog-category-heading" data-reveal>
                <div>
                  <h2>{category.label}</h2>
                  <p>{blogCategoryDescriptions[category.label] ?? "Practical articles and guidance from the Corvix team."}</p>
                </div>
                <Link href={`/blog/category/${category.slug}`}>
                  View all ({category.count}) <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </header>
              <div className="blog-category-grid" data-reveal-stagger="0.07">
                {categoryPosts.map((post) => (
                  <article data-reveal className="blog-category-card" key={post.slug}>
                    <p className="blog-story-meta">{post.category}{post.targetLocation ? ` · ${post.targetLocation}` : ""}</p>
                    <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-category-card-meta-footer">
                      <time dateTime={post.date}>{getBlogFormattedDate(post.date)}</time>
                      <span>{getBlogReadingTime(post)}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <section className="blog-archive" data-reveal>
          <header className="blog-archive-heading">
            <div>
              <h2>Browse the archive</h2>
              <p>{blogPosts.length} articles across engineering, AI and business</p>
            </div>
            <Link href="/blog/page/2" rel="next">Older articles <ArrowRight size={14} aria-hidden="true" /></Link>
          </header>
          {totalPages > 1 && (
            <nav className="blog-pagination" aria-label="Blog pagination">
              <span>Page 1 of {totalPages}</span>
              <Link href="/blog/page/2" rel="next">Next page <ArrowRight size={14} aria-hidden="true" /></Link>
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
