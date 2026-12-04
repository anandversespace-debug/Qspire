import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Non-IT Jobs",
  description:
    "Explore Non-IT Jobs in operations, administration, sales, customer service and business functions at Qspire.",
  path: "/services/placements/non-it",
});

export default function PlacementsNonItPage() {
  const category = PLACEMENTS_CONTENT.categories[1];

  return (
    <ServiceDetailView
      title={category.title}
      description={category.description}
      extendedDescription={category.extendedDescription}
      imageSrc="/services/placements/non-it-jobs.png"
      imageAlt="QSpire Techno Non-IT Jobs"
      highlights={category.highlights}
      whoItIsFor={category.whoItIsFor}
      engagementNote={category.engagementNote}
      ctas={[
        {
          label: "Register as a Candidate",
          href: "/services/placements/candidate-registration",
        },
        {
          label: "Employer Enquiry",
          href: "/services/placements/employer-enquiry",
          variant: "secondary",
        },
      ]}
    />
  );
}
