import { blogPosts } from "@/data/blogs";

export function categorySlug(label: string) {
  return label.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const blogCategories = Array.from(new Set(blogPosts.map((post) => post.category)))
  .sort((a, b) => a.localeCompare(b))
  .map((label) => ({ label, slug: categorySlug(label), count: blogPosts.filter((post) => post.category === label).length }));

export function getCategoryBySlug(slug: string) {
  return blogCategories.find((category) => category.slug === slug);
}

export const blogCategoryIntros: Record<string, string> = {
  AI: "Articles in this category cover AI agents, retrieval-augmented generation, model evaluation, and secure knowledge systems — written for teams putting AI into production workflows without handing proprietary data to public models. Start with the secure RAG architecture guide, then the Austin agent-development blueprint for rollout and evaluation patterns.",
  Business: "This category covers U.S. company formation, EIN applications, franchise-tax reporting, and the governance paperwork behind running a business. Guides are researched against Secretary of State, IRS, Comptroller, and FinCEN sources and are general information, not legal or tax advice — formation decisions should be reviewed with qualified professionals.",
  Engineering: "Engineering articles cover web and mobile architecture, Next.js and React production patterns, performance budgets, and layout stability. Each guide is written from production practice and linked to primary documentation, so versions and methods can be checked rather than taken on trust.",
  "Local SEO": "Local SEO articles cover service-area pages, business profiles, and trustworthy local visibility.",
};

export const blogCategoryDescriptions: Record<string, string> = {
  AI: "Practical articles on AI agents, RAG, model evaluation, chatbot integrations and private knowledge systems for business workflows.",
  Business: "Guides for founders on U.S. company formation, EIN processes, governance documents, banking preparation and the practical work of running a business.",
  Engineering: "Software engineering guides on application architecture, React and Next.js, production reliability, web performance and maintainable products.",
  "Local SEO": "Practical local-search guidance on service-area pages, business profiles, local content and building trustworthy visibility in target markets.",
};
