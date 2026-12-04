import type { Metadata } from "next";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Mobile Apps",
  description:
    "Mobile solutions for customers, employees or everyday business activities built around target devices and user experience.",
  path: "/services/product-development/mobile-apps",
});

export default function ProductMobileAppsPage() {
  const item = PRODUCT_DEVELOPMENT_CONTENT.offerings[2];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/product-development/mobile-apps.png"
      imageAlt="QSpire Techno Mobile Apps"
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
