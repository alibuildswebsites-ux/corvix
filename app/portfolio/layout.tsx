import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software, AI & Mobile Development Portfolio",
  description: "Explore Corvix projects across web development, mobile apps, AI systems, and SaaS products in the Corvix portfolio and case studies.",
  alternates: { canonical: "/portfolio" },
  openGraph: { title: "Software, AI & Mobile Development Portfolio", description: "Explore Corvix projects across web development, mobile apps, AI systems, and SaaS products in the Corvix portfolio and case studies.", type: "website", url: "/portfolio", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
