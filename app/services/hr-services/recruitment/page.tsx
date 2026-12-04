import type { Metadata } from "next";
import { HR_SERVICES_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Recruitment",
  description:
    "Structured recruitment processes to help employers identify suitable candidates and coordinate interviews.",
  path: "/services/hr-services/recruitment",
});

export default function HrRecruitmentPage() {
  const item = HR_SERVICES_CONTENT.offerings[0];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/hr-services/recruitment.png"
      imageAlt="QSpire Techno Recruitment Services"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        { label: "Submit Recruitment Enquiry", href: "/services/hr-services/enquiry" },
        { label: "View HR Process", href: "/services/hr-services/process", variant: "secondary" },
      ]}
    />
  );
}
