import type { Metadata } from "next";
import { HR_SERVICES_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Staffing",
  description:
    "Permanent, temporary or project-based workforce staffing solutions aligned with your organization's needs.",
  path: "/services/hr-services/staffing",
});

export default function HrStaffingPage() {
  const item = HR_SERVICES_CONTENT.offerings[1];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/hr-services/staffing.png"
      imageAlt="QSpire Techno Staffing Services"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        { label: "Submit Staffing Enquiry", href: "/services/hr-services/enquiry" },
        { label: "View HR Process", href: "/services/hr-services/process", variant: "secondary" },
      ]}
    />
  );
}
