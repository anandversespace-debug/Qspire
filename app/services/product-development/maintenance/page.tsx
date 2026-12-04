import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Maintenance",
  description:
    "Keep your website and digital products useful through content updates, issue resolution and agreed maintenance activities.",
  path: "/services/product-development/maintenance",
});

export default function ProductMaintenancePage() {
  const item = PRODUCT_DEVELOPMENT_CONTENT.offerings[4];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/product-development/maintenance.png"
      imageAlt="QSpire Techno Software Maintenance"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        { label: "Discuss Maintenance Support", href: "/services/product-development/enquiry" },
        { label: "Development Process", href: "/services/product-development/process", variant: "secondary" },
      ]}
    />
  );
}
