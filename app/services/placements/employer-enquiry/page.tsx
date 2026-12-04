import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { EmployerEnquiryForm } from "@/components/forms/EmployerEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Employer Enquiry",
  description:
    "Tell Qspire Placements about your open roles, required skills and hiring timeline.",
  path: "/services/placements/employer-enquiry",
});

export default function PlacementsEmployerEnquiryPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {PLACEMENTS_CONTENT.employerEnquiry.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {PLACEMENTS_CONTENT.employerEnquiry.description}
        </p>
      </div>

      <div className="max-w-[760px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <EmployerEnquiryForm
          submitLabel={PLACEMENTS_CONTENT.employerEnquiry.buttonLabel}
        />
      </div>
    </div>
  );
}
