import type { Metadata } from "next";
import { HR_SERVICES_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { HrEnquiryForm } from "@/components/forms/HrEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "HR Business Enquiry",
  description:
    "Submit your recruitment, staffing or payroll requirements to the Qspire HR Services team.",
  path: "/services/hr-services/enquiry",
});

export default function HrEnquiryPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {HR_SERVICES_CONTENT.enquiry.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {HR_SERVICES_CONTENT.enquiry.description}
        </p>
      </div>

      <div className="max-w-[760px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <HrEnquiryForm submitLabel={HR_SERVICES_CONTENT.enquiry.buttonLabel} />
      </div>
    </div>
  );
}
