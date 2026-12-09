"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Corvix route error", error);
  }, [error]);

  return (
    <section className="page-shell not-found-page" aria-labelledby="error-title">
      <p className="eyebrow">Something went wrong</p>
      <h1 id="error-title">We couldn&apos;t load this page.</h1>
      <p className="page-lede">The issue may be temporary. Try loading the page again, or return to the homepage.</p>
      <div className="flex flex-wrap gap-3 mt-8">
        <button type="button" className="primary-button" onClick={() => reset()}><RefreshCw size={15} aria-hidden="true" /> Try again</button>
        <Link href="/" className="secondary-button">Back to home</Link>
      </div>
    </section>
  );
}
