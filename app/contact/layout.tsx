import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Austin Software & AI Development",
  description: "Talk to Corvix about your software, AI, mobile, or business setup project. Our remote-first team serving Austin responds within 24 hours on business days.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Austin Software & AI Development", description: "Talk to Corvix about your software, AI, mobile, or business setup project. Our remote-first team serving Austin responds within 24 hours on business days.", type: "website", url: "/contact", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
