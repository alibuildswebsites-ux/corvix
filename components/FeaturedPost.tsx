"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getBlogReadingTime, getBlogFormattedDate, type BlogPost } from "@/data/blogs";

export default function FeaturedPost({ posts }: { posts: BlogPost[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const post = posts[activeIndex];

  if (!post) return null;

  const previous = () => setActiveIndex((current) => (current - 1 + posts.length) % posts.length);
  const next = () => setActiveIndex((current) => (current + 1) % posts.length);

  return (
    <section data-reveal className="blog-featured" aria-label="Featured articles">
      <div className="blog-featured-top">
        <span>Featured</span>
        <div className="blog-featured-controls">
          <span aria-live="polite" aria-atomic="true">
            {String(activeIndex + 1).padStart(2, "0")} / {String(posts.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={previous} aria-label="Previous featured article" disabled={posts.length < 2}>
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button type="button" onClick={next} aria-label="Next featured article" disabled={posts.length < 2}>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      <article className="blog-featured-story" aria-live="polite">
        <div className="blog-featured-story-main">
          <p className="blog-story-meta">{post.category} · {getBlogFormattedDate(post.date)}</p>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.excerpt}</p>
          <Link className="blog-read-link" href={`/blog/${post.slug}`}>
            Read the article <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <aside className="blog-featured-story-aside" aria-label="Featured article details">
          <div className="blog-featured-artifact">
            <div className="blog-featured-artifact-topline">
              <span>Corvix / Field notes</span>
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
            </div>
            <p className="blog-featured-artifact-kicker">{post.category} / {post.targetLocation ?? "Engineering"}</p>
            <strong className="blog-featured-artifact-title">{post.category === "Business" ? "Company systems" : post.category === "AI" ? "Applied intelligence" : "Engineering practice"}</strong>
            <p className="blog-featured-artifact-copy">{post.excerpt}</p>
            <div className="blog-featured-artifact-tags" aria-label="Article topics">
              {post.keywords.slice(0, 3).map((keyword) => <span key={keyword}>{keyword}</span>)}
            </div>
            <div className="blog-featured-artifact-footer">
              <span><time dateTime={post.date}>{getBlogFormattedDate(post.date)}</time></span>
              <span>{getBlogReadingTime(post)}</span>
            </div>
          </div>
        </aside>
      </article>
    </section>
  );
}
