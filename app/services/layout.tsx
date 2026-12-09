import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Product, AI & Business Services",
  description: "Explore Corvix services across web and mobile development, AI agents, business automation, website growth and infrastructure, and business formation.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Digital Product, AI & Business Services", description: "Explore Corvix services across web and mobile development, AI agents, business automation, website growth and infrastructure, and business formation.", type: "website", url: "/services", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
