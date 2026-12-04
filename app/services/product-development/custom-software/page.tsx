import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software",
  description:
    "Tailored software applications built to support your specific business operations when off-the-shelf tools fall short.",
  path: "/services/product-development/custom-software",
});

export default function ProductCustomSoftwarePage() {
  const item = PRODUCT_DEVELOPMENT_CONTENT.offerings[3];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/product-development/custom-software.png"
      imageAlt="QSpire Techno Custom Software"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        { label: "Request a Project Consultation", href: "/services/product-development/enquiry" },
        { label: "Development Process", href: "/services/product-development/process", variant: "secondary" },
      ]}
    />
  );
}
