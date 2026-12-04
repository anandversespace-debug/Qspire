import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "On Job Training",
  description:
    "Gain hands-on workplace exposure by applying technical and operational skills directly in real-world workflows at Qspire.",
  path: "/services/trainings/on-job-training",
});

export default function OnJobTrainingPage() {
  const item = TRAININGS_CONTENT.practical[0];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/trainings/on-job-training.png"
      imageAlt="QSpire Techno On Job Training"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        {
          label: "Enquire About On Job Training",
          href: "/services/trainings/register?course=On%20Job%20Training",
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
