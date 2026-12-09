"use client";
import ContactForm from "@/components/ContactForm";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import { Mail, Clock, Globe } from "lucide-react";

const FORMSPREE_ID = "xvzdawkj";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "alibuildswebsites@gmail.com",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours on business days",
  },
  {
    icon: Globe,
    label: "Locations",
    value: "USA & International, fully remote",
  },
];

export default function ContactPage() {

  return (
    <PageWrapper>
      <div className="page-shell contact-page-shell">

        <PageHeader
          eyebrow="Contact"
          title="Get in Touch"
          description="Tell us about your project. We respond within 24 hours on business days."
          breadcrumbs={[]}
        />

        <div data-reveal className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <ContactForm formId={FORMSPREE_ID} />

          {/* Contact info */}
          <div className="space-y-8 lg:pt-2">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-corvix-surface shrink-0">
                  <Icon size={18} className="text-corvix-accent" />
                </div>
                <div>
                  <p className="text-corvix-muted text-xs font-medium tracking-wide uppercase mb-1">
                    {label}
                  </p>
                  <p className="text-corvix-text font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
