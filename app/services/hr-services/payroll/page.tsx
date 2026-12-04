import type { Metadata } from "next";
import { HR_SERVICES_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Payroll",
  description:
    "Streamline salary processing, statutory deductions, payslip management and compliance-ready payroll administration.",
  path: "/services/hr-services/payroll",
});

export default function HrPayrollPage() {
  const item = HR_SERVICES_CONTENT.offerings[2];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/hr-services/payroll.png"
      imageAlt="QSpire Techno Payroll Services"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        { label: "Discuss Payroll Support", href: "/services/hr-services/enquiry" },
        { label: "View HR Process", href: "/services/hr-services/process", variant: "secondary" },
      ]}
    />
  );
}
