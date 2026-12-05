import type { Metadata } from "next";
import Image from "next/image";
import { HR_SERVICES_CONTENT } from "@/lib/content/services";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { ServiceOverviewGrid } from "@/components/services/ServiceOverviewGrid";

export const metadata: Metadata = buildPageMetadata({
  title: "HR Services",
  description:
    "Recruitment, staffing and payroll solutions tailored to your organization.",
  path: "/services/hr-services",
});

export default function HrServicesOverviewPage() {
  const serviceSchema = buildServiceJsonLd({
    name: "HR Services — Recruitment, Staffing & Payroll",
    description: HR_SERVICES_CONTENT.hero.description,
    path: "/services/hr-services",
    serviceType: "Human Resources Consulting and Staffing",
  });

  return (
    <div className="space-y-10">
      <JsonLd data={serviceSchema} />
      <section className="space-y-4">
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/services/hr.png"
            alt="Qspire HR Services"
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
            priority
          />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {HR_SERVICES_CONTENT.hero.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {HR_SERVICES_CONTENT.hero.description}
        </p>
      </section>

      <ServiceOverviewGrid category="hr-services" />
    </div>
  );
}
