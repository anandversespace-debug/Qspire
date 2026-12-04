import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FaqAccordion } from "@/components/shared/FaqAccordion";

export const metadata: Metadata = buildPageMetadata({
  title: "Development Process & FAQs",
  description:
    "Explore Qspire's five-stage software development process and answers to common project questions.",
  path: "/services/product-development/process",
});

export default function ProductProcessPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {PRODUCT_DEVELOPMENT_CONTENT.process.heading}
          </h2>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
            {PRODUCT_DEVELOPMENT_CONTENT.process.description}
          </p>
        </div>
        <ProcessTimeline steps={PRODUCT_DEVELOPMENT_CONTENT.process.steps} />
      </section>

      <section className="space-y-6 border-t border-[var(--border)] pt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={PRODUCT_DEVELOPMENT_CONTENT.faqs} />
      </section>
    </div>
  );
}
