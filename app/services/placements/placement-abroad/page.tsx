import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Placement Abroad",
  description:
    "Explore international career opportunities and employer-aligned placement support for candidates seeking roles outside India.",
  path: "/services/placements/placement-abroad",
});

export default function PlacementsAbroadPage() {
  const category = PLACEMENTS_CONTENT.categories[3];

  return (
    <ServiceDetailView
      title={category.title}
      description={category.description}
      extendedDescription={category.extendedDescription}
      imageSrc="/services/placements/placement-abroad.png"
      imageAlt="QSpire Techno Placement Abroad"
      highlights={category.highlights}
      whoItIsFor={category.whoItIsFor}
      engagementNote={category.engagementNote}
      ctas={[
        {
          label: "Submit Candidate Profile",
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
