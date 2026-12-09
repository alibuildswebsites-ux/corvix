import { ImageResponse } from "next/og";
import { services } from "@/data/services";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const title = service?.title ?? "Digital Product, AI & Business Services";
  const eyebrow = service ? `Corvix · ${service.category}` : "Corvix";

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
          <div style={{ color: "#f4f6f4", fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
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
