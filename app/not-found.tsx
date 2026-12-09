import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", description: "The page you requested could not be found. Return to Corvix or explore our services." };

export default function NotFound() {
  return (
    <section className="page-shell not-found-page" aria-labelledby="not-found-title">
      <p className="eyebrow">404 / Page not found</p>
      <h1 id="not-found-title">This page isn&apos;t here.</h1>
      <p className="page-lede">The link may be outdated, or the page may have moved. Head back to Corvix and find the right place to continue.</p>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link href="/" className="primary-button"><ArrowLeft size={15} aria-hidden="true" /> Back to home</Link>
        <Link href="/services" className="secondary-button">Explore services <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
