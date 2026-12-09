import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blogs";
import { portfolioItems } from "@/data/portfolio";
import { blogCategories } from "@/lib/blog-taxonomy";
import { SITE_URL } from "@/lib/site";

// Content last-modified dates. Update a route's date when its content
// materially changes; never emit today's date automatically. Blog posts
// use their published date (data/blogs.ts), except posts edited after
// publication, which are listed in BLOG_EDIT_OVERRIDES.
const LAST_MODIFIED = "2026-12-09";
const BLOG_EDIT_OVERRIDES: Record<string, string> = {
  "miami-fintech-performance-engineering": LAST_MODIFIED,
  "nextjs-15-production-enterprise-scale": LAST_MODIFIED,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/contact",
    "/blog",
    "/privacy",
    "/terms",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const austinRoutes = [
    "/locations/austin-tx",
    "/locations/austin-tx/web-development",
    "/locations/austin-tx/ai-development",
    "/locations/austin-tx/mobile-app-development",
    "/locations/austin-tx/business-setup",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(BLOG_EDIT_OVERRIDES[post.slug] ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const categoryRoutes = blogCategories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.55,
  }));


  const caseStudyRoutes = portfolioItems.map((item) => ({
    url: `${baseUrl}/case-studies/${item.id}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...austinRoutes, ...serviceRoutes, ...blogRoutes, ...categoryRoutes, ...caseStudyRoutes];
}
