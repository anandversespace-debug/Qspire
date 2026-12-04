import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ProjectEnquiryForm } from "@/components/forms/ProjectEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Discuss Your Project",
  description:
    "Share your business name, contact details, project goals, preferred timeline and budget range with Qspire Product Development.",
  path: "/services/product-development/enquiry",
});

export default function ProductEnquiryPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {PRODUCT_DEVELOPMENT_CONTENT.enquiry.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {PRODUCT_DEVELOPMENT_CONTENT.enquiry.description}
        </p>
      </div>

      <div className="max-w-[760px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <ProjectEnquiryForm
          submitLabel={PRODUCT_DEVELOPMENT_CONTENT.enquiry.buttonLabel}
        />
      </div>
    </div>
  );
}
