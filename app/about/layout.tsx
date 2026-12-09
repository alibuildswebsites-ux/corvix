import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Austin Software & AI Engineering Agency",
  description: "Learn about Corvix, a remote-first software development and AI engineering agency serving Austin startups, founders, and growing businesses.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Austin Software & AI Engineering Agency", description: "Learn about Corvix, a remote-first software development and AI engineering agency serving Austin startups, founders, and growing businesses.", type: "website", url: "/about", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
