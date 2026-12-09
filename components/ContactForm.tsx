"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import Link from "next/link";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({ formId }: { formId: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service") ?? "";
    const allowed = ["web-development", "mobile-development", "ai-integrations", "business-automation", "growth-infrastructure", "business-setup"];
    if (allowed.includes(requested)) queueMicrotask(() => setSelectedService(requested));
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "success") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") || "").trim()) return;

    // Carry a URL submitted by the homepage agent entry panel into the existing enquiry.
    const requestedWebsite = new URLSearchParams(window.location.search).get("website");
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (requestedWebsite) {
      try {
        const parsedWebsite = new URL(requestedWebsite);
        if (parsedWebsite.protocol === "https:" || parsedWebsite.protocol === "http:") {
          data.set("website", parsedWebsite.toString());
          if (["web-development", "ai-integrations"].includes(requestedService ?? "") && !String(data.get("service") || "")) {
            data.set("service", requestedService ?? "");
          }
          const currentMessage = String(data.get("message") || "").trim();
          if (!currentMessage.includes(parsedWebsite.toString())) {
            data.set("message", `${currentMessage}\n\nWebsite to review: ${parsedWebsite.toString()}`.trim());
          }
        }
      } catch {
        // Ignore malformed or unsupported website query values.
      }
    }
    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form action={`https://formspree.io/f/${formId}`} method="POST" onSubmit={handleSubmit} aria-busy={status === "sending"} className="contact-form">
      <div aria-hidden="true" className="honeypot-field">
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="name">Name <span aria-hidden="true">*</span><span className="sr-only"> (required)</span></label>
          <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className="form-control" placeholder="e.g., Alex Morgan…" />
        </div>
        <div className="contact-field">
          <label htmlFor="email">Email <span aria-hidden="true">*</span><span className="sr-only"> (required)</span></label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className="form-control" placeholder="e.g., alex@company.com…" spellCheck={false} />
        </div>
      </div>
      <div className="contact-field">
        <label htmlFor="service">Service</label>
        <select id="service" name="service" autoComplete="off" className="form-control" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
          <option value="">Select a service</option>
          <option value="web-development">Web Development</option>
          <option value="mobile-development">Mobile App Development</option>
          <option value="ai-integrations">AI Agents &amp; Chatbots</option>
          <option value="business-automation">Business Automation &amp; Integrations</option>
          <option value="growth-infrastructure">Website Growth &amp; Infrastructure</option>
          <option value="business-setup">Business Setup</option>
          <option value="other">Other / Multiple</option>
        </select>
      </div>
      <div className="contact-field">
        <label htmlFor="message">Message <span aria-hidden="true">*</span><span className="sr-only"> (required)</span></label>
        <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={5} autoComplete="off" className="form-control" placeholder="Tell us about your project…" />
      </div>
      <p className="contact-consent">By submitting this form, you agree that Corvix may use the information you provide to respond to your inquiry. See our <Link href="/privacy">Privacy Policy</Link>.</p>
      <button type="submit" disabled={status === "sending" || status === "success"} className="contact-submit">
        {status === "sending" ? "Sending…" : status === "success" ? "Message Sent!" : <><Send size={15} aria-hidden="true" /> Send Message</>}
      </button>
      <div aria-live="polite" aria-atomic="true" className="contact-status">
        {status === "sending" && <p>Sending your message…</p>}
        {status === "success" && <p className="status-success">Your message was sent. We&apos;ll get back to you within 24 hours on business days.</p>}
        {status === "error" && (
          <div role="alert">
            <p className="status-error">We couldn&apos;t send your message. Please try again or email <a href="mailto:alibuildswebsites@gmail.com">alibuildswebsites@gmail.com</a>.</p>
            <button type="button" onClick={() => setStatus("idle")} className="retry-button">Try again</button>
          </div>
        )}
      </div>
    </form>
  );
}
