"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function AgentWebsiteBuilder() {
  const router = useRouter();
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = website.trim();

    if (!value) {
      setError("");
      router.push("/contact?service=web-development");
      return;
    }

    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
      if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) {
        throw new Error("Invalid website address");
      }

      setError("");
      router.push(`/contact?service=web-development&website=${encodeURIComponent(url.toString())}`);
    } catch {
      setError("Enter a valid website address, such as yourcompany.com.");
    }
  }

  return (
    <section data-reveal data-reveal-delay="0.16" className="agent-builder-section" aria-label="Build a website">
      <form className="agent-builder-panel" onSubmit={handleSubmit} noValidate>
        <label className="sr-only" htmlFor="agent-builder-website">Your website address</label>
        <input
          id="agent-builder-website"
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={253}
          placeholder="Your current website (optional)"
          value={website}
          onChange={(event) => {
            setWebsite(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "agent-builder-error" : undefined}
        />
        <button type="submit">
          <span>Build my website</span>
          <ArrowRight size={25} strokeWidth={1.8} aria-hidden="true" />
        </button>
        {error && <p className="agent-builder-error" id="agent-builder-error" role="alert">{error}</p>}
        <p className="agent-builder-hint">Starting from scratch? Continue without a website address.</p>
      </form>
    </section>
  );
}
