import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FaqAccordion } from "@/components/shared/FaqAccordion";

export const metadata: Metadata = buildPageMetadata({
  title: "Placement Process & FAQs",
  description:
    "Learn how Qspire's placement workflow operates from registration to employer selection, plus answers to common questions.",
  path: "/services/placements/process",
});

export default function PlacementsProcessPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {PLACEMENTS_CONTENT.process.heading}
          </h2>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
            {PLACEMENTS_CONTENT.process.description}
          </p>
        </div>
        <ProcessTimeline steps={PLACEMENTS_CONTENT.process.steps} />
      </section>

      <section className="space-y-6 border-t border-[var(--border)] pt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={PLACEMENTS_CONTENT.faqs} />
      </section>
    </div>
  );
}
