import type { Metadata } from "next";
import Image from "next/image";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { ServiceOverviewGrid } from "@/components/services/ServiceOverviewGrid";

export const metadata: Metadata = buildPageMetadata({
  title: "Placements",
  description:
    "Explore IT and Non-IT career preparation, career guidance, placement abroad, candidate registration and employer enquiry at Qspire.",
  path: "/services/placements",
});

export default function PlacementsOverviewPage() {
  const serviceSchema = buildServiceJsonLd({
    name: "IT & Non-IT Placements and Career Guidance",
    description: PLACEMENTS_CONTENT.hero.description,
    path: "/services/placements",
    serviceType: "Career Guidance and Placement Support",
  });

  return (
    <div className="space-y-10">
      <JsonLd data={serviceSchema} />
      <section className="space-y-4">
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/services/placements.jpg"
            alt="Qspire Placements support"
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
            priority
          />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {PLACEMENTS_CONTENT.hero.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {PLACEMENTS_CONTENT.hero.description}
        </p>
      </section>

      <ServiceOverviewGrid category="placements" />
    </div>
  );
}
