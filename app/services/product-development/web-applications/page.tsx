import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Applications",
  description:
    "Browser-based customer portals, dashboards and internal management systems built around your business workflows.",
  path: "/services/product-development/web-applications",
});

export default function ProductWebApplicationsPage() {
  const item = PRODUCT_DEVELOPMENT_CONTENT.offerings[0];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/product-development/web-applications.png"
      imageAlt="QSpire Techno Web Applications"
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
