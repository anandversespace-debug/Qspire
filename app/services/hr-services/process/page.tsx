import type { Metadata } from "next";
import { HR_SERVICES_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FaqAccordion } from "@/components/shared/FaqAccordion";

export const metadata: Metadata = buildPageMetadata({
  title: "HR Process & FAQs",
  description:
    "How Qspire scopes and delivers recruitment, staffing and payroll engagements, plus frequently asked questions.",
  path: "/services/hr-services/process",
});

export default function HrProcessPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {HR_SERVICES_CONTENT.process.heading}
          </h2>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
            {HR_SERVICES_CONTENT.process.description}
          </p>
        </div>
        <ProcessTimeline steps={HR_SERVICES_CONTENT.process.steps} />
      </section>

      <section className="space-y-6 border-t border-[var(--border)] pt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={HR_SERVICES_CONTENT.faqs} />
      </section>
    </div>
  );
}
