import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Apprenticeship",
  description:
    "Structured apprenticeship pathways combining mentored practice and workplace readiness at Qspire.",
  path: "/services/trainings/apprenticeship",
});

export default function ApprenticeshipPage() {
  const item = TRAININGS_CONTENT.practical[2];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/trainings/apprenticeship.png"
      imageAlt="QSpire Techno Apprenticeship"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        {
          label: "Enquire About Apprenticeship",
          href: "/services/trainings/register?course=Apprenticeship",
        },
        {
          label: "View Learning Process",
          href: "/services/trainings/process",
          variant: "secondary",
        },
      ]}
    />
  );
}
