import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Career Guidance",
  description:
    "Receive structured guidance on career pathways, role alignment, resume presentation and interview readiness at Qspire.",
  path: "/services/placements/career-guidance",
});

export default function PlacementsCareerGuidancePage() {
  const category = PLACEMENTS_CONTENT.categories[2];

  return (
    <ServiceDetailView
      title={category.title}
      description={category.description}
      extendedDescription={category.extendedDescription}
      imageSrc="/services/placements/career-guidance.png"
      imageAlt="QSpire Techno Career Guidance"
      highlights={category.highlights}
      whoItIsFor={category.whoItIsFor}
      engagementNote={category.engagementNote}
      ctas={[
        {
          label: "Register for Career Guidance",
          href: "/services/placements/candidate-registration",
        },
        {
          label: "View Placement Process",
          href: "/services/placements/process",
          variant: "secondary",
        },
      ]}
    />
  );
}
