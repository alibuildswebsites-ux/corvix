import { ArrowUpRight, CheckCircle2, ClipboardCheck, Code2, MessagesSquare } from "lucide-react";
import Link from "next/link";

const deliveryStandards = [
  { number: "01", title: "Scope before build", description: "Agree the audience, requirements, constraints, priorities and success measures before implementation begins.", icon: ClipboardCheck },
  { number: "02", title: "Visible progress", description: "Review work in focused increments, keep decisions documented and make trade-offs clear as the product takes shape.", icon: MessagesSquare },
  { number: "03", title: "Test the real journeys", description: "Validate the important user flows, responsive states and failure cases before preparing a release.", icon: CheckCircle2 },
  { number: "04", title: "A maintainable handover", description: "Leave the team with understandable implementation choices and a practical path for ongoing ownership.", icon: Code2 },
];

export default function Testimonials() {
  return (
    <section id="delivery-standards" className="border-t border-corvix-border" aria-labelledby="delivery-standards-heading">
      <div className="site-container py-16 md:py-24 flex flex-col gap-12">
        <div data-reveal className="flex items-end justify-between mb-2 gap-6">
          <div className="flex flex-col gap-4">
            <p className="text-corvix-accent text-xs font-medium tracking-[0.25em] uppercase mb-3">How we deliver</p>
            <h2 id="delivery-standards-heading" className="font-display font-bold text-5xl text-corvix-text">Good work holds up after launch.</h2>
          </div>
          <p className="hidden md:block text-corvix-muted text-sm text-right max-w-xs leading-relaxed">A clear process keeps the work reviewable from the first brief through release.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10" data-reveal-stagger="0.07">
          {deliveryStandards.map(({ number, title, description, icon: Icon }) => (
            <article data-reveal key={number} className="flex gap-5 border-t border-corvix-border py-7">
              <span className="font-mono text-xs text-corvix-muted pt-1">{number}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 mb-3"><Icon size={18} className="text-corvix-accent" aria-hidden="true" /><h3 className="font-display font-semibold text-xl text-corvix-text">{title}</h3></div>
                <p className="text-sm leading-relaxed text-corvix-muted">{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div data-reveal><Link href="/contact" className="section-link">Discuss a project <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
