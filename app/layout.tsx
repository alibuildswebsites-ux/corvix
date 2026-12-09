import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteFocusManager from "@/components/RouteFocusManager";
import ScrollRevealRoot from "@/components/ScrollRevealRoot";
import { SITE_URL } from "@/lib/site";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#111311",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Corvix | Software Development & AI Engineering Agency",
    template: "%s | Corvix",
  },
  description: "Remote-first software development, mobile apps, AI agents and business setup support for Austin teams and businesses beyond.",
  keywords: [
    "software development agency",
    "AI engineering agency",
    "custom software development",
    "AI agent development",
    "web application development",
    "mobile app development",
    "software development Austin",
    "AI development Austin"
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Corvix Blog" }],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Corvix",
    title: "Corvix | Software Development & AI Engineering Agency",
    description: "Custom software, web and mobile development, AI agent engineering, and business setup support from a remote-first team serving Austin.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corvix logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corvix | Software Development & AI Engineering Agency",
    description: "Custom software engineering, AI agent workflows, and US business formation.",
    images: ["/og-image.png"],
  },
  verification: { google: "ERq6avX3oinIrgvwQwQGesI9r5EMvHMJk_3z02BYVIE" },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Corvix",
      url: SITE_URL,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      image: `${SITE_URL}/og-image.png`,
      email: "alibuildswebsites@gmail.com",
      areaServed: [
        { "@type": "City", name: "Austin" },
        { "@type": "State", name: "Texas" },
        { "@type": "Country", name: "United States" },
      ],
      description: "Corvix is a remote-first software development, AI engineering, and business setup agency serving Austin, Texas and teams beyond.",
      sameAs: ["https://github.com/alibuildswebsites-ux", "https://www.linkedin.com/company/crovixlabs"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Corvix",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${schibsted.variable} ${jetBrains.variable}`}>
      <head>
        <Script
          id="corvix-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: 'try{const saved=window.localStorage.getItem("corvix-theme");const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.motion=reduced?"reduced":"enabled";const theme=saved==="dark"||saved==="light"?saved:"dark";document.documentElement.dataset.theme=theme;const meta=document.querySelector("meta[name=theme-color]");if(meta)meta.content=theme==="dark"?"#111311":"#ffffff"}catch(e){document.documentElement.dataset.theme="dark"}',
          }}
        />
      </head>
      <body>
        <RouteFocusManager />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <ScrollRevealRoot>
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </ScrollRevealRoot>
      </body>
    </html>
  );
}
