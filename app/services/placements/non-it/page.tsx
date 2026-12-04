import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Non-IT Placements",
  description:
    "Explore Non-IT career opportunities in operations, administration, sales, customer service and business functions at Qspire.",
  path: "/services/placements/non-it",
});

export default function PlacementsNonItPage() {
  const category = PLACEMENTS_CONTENT.categories[1];

  return (
    <ServiceDetailView
      title={`${category.title} Opportunities`}
      description={category.description}
      extendedDescription={category.extendedDescription}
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
