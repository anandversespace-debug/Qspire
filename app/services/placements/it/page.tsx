import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "IT Jobs",
  description:
    "Explore IT Jobs in software development, testing, data and technical support at Qspire.",
  path: "/services/placements/it",
});

export default function PlacementsItPage() {
  const category = PLACEMENTS_CONTENT.categories[0];

  return (
    <ServiceDetailView
      title={category.title}
      description={category.description}
      extendedDescription={category.extendedDescription}
      imageSrc="/services/placements/it-jobs.png"
      imageAlt="QSpire Techno IT Jobs"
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
