import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { blogPosts, getBlogFormattedDate, type BlogPost } from "@/data/blogs";
import ReadingProgress from "@/components/ReadingProgress";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

type ContentBlock = { heading?: string; number?: string; paragraphs: string[]; id?: string };

function toId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function parseContent(post: BlogPost): ContentBlock[] {
  const rawBlocks = post.content.trim().split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  const output: ContentBlock[] = [];

  rawBlocks.forEach((raw, index) => {
    const lines = raw.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length || (index === 0 && lines[0] === post.title)) return;

    const numbered = /^(\d+)\.\s+(.+)$/.exec(lines[0]);
    if (numbered) {
      output.push({
        heading: numbered[2],
        number: String(numbered[1]).padStart(2, "0"),
        id: toId(numbered[2]),
        paragraphs: lines.slice(1),
      });
      return;
    }

    if (/^(Conclusion|Summary|Final thoughts)$/i.test(lines[0])) {
      output.push({ heading: lines[0], id: toId(lines[0]), paragraphs: lines.slice(1) });
      return;
    }

    const paragraph = lines.join(" ");
    const current = output[output.length - 1];
    if (current?.heading) current.paragraphs.push(paragraph);
    else output.push({ paragraphs: [paragraph] });
  });

  return output;
}

const CATEGORY_SERVICES: Record<string, { href: string; label: string }> = {
  AI: { href: "/services/ai-integrations", label: "AI agents and intelligent support" },
  Business: { href: "/services/business-setup", label: "business formation and setup" },
  Engineering: { href: "/services/web-development", label: "web design and development" },
  "Local SEO": { href: "/services/growth-infrastructure", label: "website growth and infrastructure" },
};

function getReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min`;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const blocks = parseContent(post);
  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Corvix",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/android-chrome-512x512.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  };

  return (
    <article className="page-shell article-shell">
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <header className="article-page-header" data-reveal>
        <p className="article-kicker">{post.category}{post.targetLocation ? ` · ${post.targetLocation}` : ""}</p>
        <h1>{post.title}</h1>
        <p className="article-excerpt">{post.excerpt}</p>
        <div className="article-meta">
          <time dateTime={post.date}>{getBlogFormattedDate(post.date)}</time>
          {post.updated && <span>Updated {getBlogFormattedDate(post.updated)}</span>}
          <span>{post.author}</span>
          <span>{getReadingTime(post.content)} read</span>
        </div>
      </header>

      <figure className="article-cover" data-reveal>
        <Image src={`/blog/${post.slug}/opengraph-image`} alt={`${post.title} — Corvix article cover`} width={1200} height={630} priority sizes="(max-width: 900px) 100vw, 960px" />
      </figure>

      <div className="article-content">
        {blocks.map((block, index) => (
          block.heading ? (
            <section data-reveal className="article-section" key={`${block.id}-${index}`} id={block.id}>
              {block.number && <span className="article-section-number">{block.number}</span>}
              <h2>{block.heading}</h2>
              <div className="article-section-copy">
                {block.paragraphs.map((paragraph, paragraphIndex) => <p key={`${block.id}-${paragraphIndex}`}>{paragraph}</p>)}
              </div>
            </section>
          ) : (
            <p data-reveal className="article-intro-copy" key={`intro-${index}`}>
              {block.paragraphs.join(" ")}
            </p>
          )
        ))}
      </div>

      {post.targetLocation === "Austin" && (
        <section className="article-sources" aria-labelledby="article-austin-heading" data-reveal>
          <h2 id="article-austin-heading">Corvix in Austin</h2>
          <p>Corvix is a remote-first software development and AI engineering agency serving Austin, Texas. Explore our <Link href="/locations/austin-tx">Austin services hub</Link>, <Link href="/locations/austin-tx/ai-development">AI development in Austin</Link>, and <Link href="/locations/austin-tx/web-development">web development in Austin</Link>.</p>
        </section>
      )}

      {post.sources && post.sources.length > 0 && (
        <section className="article-sources" aria-labelledby="article-sources-heading" data-reveal>
          <h2 id="article-sources-heading">Sources and further reading</h2>
          <ul>{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
        </section>
      )}

      <section className="article-author-box" aria-labelledby="article-author-heading" data-reveal>
        <h2 id="article-author-heading">About the author</h2>
        <p>{post.author} publishes practical guides on {post.category.toLowerCase()} for founders and growing teams. Articles are researched against the primary sources listed above and revisited when the underlying platforms or rules change. Related service: <Link href={(CATEGORY_SERVICES[post.category] ?? CATEGORY_SERVICES.Engineering).href}>{(CATEGORY_SERVICES[post.category] ?? CATEGORY_SERVICES.Engineering).label}</Link>. Learn more <Link href="/about">about Corvix</Link> or browse <Link href={`/blog/category/${post.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}>more {post.category.toLowerCase()} articles</Link>.</p>
      </section>

      <div className="article-back-row" data-reveal>
        <Link href="/blog" className="back-link"><ArrowLeft size={14} aria-hidden="true" /> Back to all articles</Link>
      </div>

      {relatedPosts.length > 0 && (
        <section className="article-related">
          <header data-reveal>
            <div>
              <p className="article-kicker">Further reading</p>
              <h2>More from {post.category}</h2>
            </div>
            <Link href={`/blog/category/${post.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}>
              All {post.category} articles <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </header>
          <div className="article-related-list" data-reveal-stagger="0.07">
            {relatedPosts.map((item) => (
              <Link data-reveal key={item.slug} href={`/blog/${item.slug}`}>
                <time dateTime={item.date}>{getBlogFormattedDate(item.date)}</time>
                <strong>{item.title}</strong>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
