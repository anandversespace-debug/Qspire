import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FaqAccordion } from "@/components/shared/FaqAccordion";

export const metadata: Metadata = buildPageMetadata({
  title: "Learning Process & FAQs",
  description:
    "Understand the Qspire training enrollment process and find answers to frequently asked questions.",
  path: "/services/trainings/process",
});

export default function TrainingsProcessPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {TRAININGS_CONTENT.process.heading}
          </h2>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
            {TRAININGS_CONTENT.process.description}
          </p>
        </div>
        <ProcessTimeline steps={TRAININGS_CONTENT.process.steps} />
      </section>

      <section className="space-y-6 border-t border-[var(--border)] pt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={TRAININGS_CONTENT.faqs} />
      </section>
    </div>
  );
}
