import { ImageResponse } from "next/og";
import { blogPosts } from "@/data/blogs";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  const title = post?.title ?? "Engineering, AI & Business Insights";
  const eyebrow = post ? `${post.category} · Corvix` : "Corvix";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111311",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#4ade80", fontSize: 26, letterSpacing: 6, marginBottom: 28 }}>{eyebrow.toUpperCase()}</div>
          <div style={{ color: "#f4f6f4", fontSize: 60, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#f4f6f4", fontSize: 30, fontWeight: 700, letterSpacing: 8 }}>CORVIX</div>
          <div style={{ width: 120, height: 8, backgroundColor: "#22c55e" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
