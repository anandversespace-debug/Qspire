import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Websites",
  description:
    "Clear, accessible corporate websites that explain your services and make it easy for visitors to connect.",
  path: "/services/product-development/websites",
});

export default function ProductWebsitesPage() {
  const item = PRODUCT_DEVELOPMENT_CONTENT.offerings[1];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/product-development/websites.png"
      imageAlt="QSpire Techno Websites"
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
