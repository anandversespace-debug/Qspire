import type { Metadata } from "next";
import Image from "next/image";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { ServiceOverviewGrid } from "@/components/services/ServiceOverviewGrid";

export const metadata: Metadata = buildPageMetadata({
  title: "Trainings",
  description:
    "Explore Engineering and Sciences training programs, 3–4 month courses, on-job training, skill-based courses and apprenticeships at Qspire.",
  path: "/services/trainings",
});

export default function TrainingsOverviewPage() {
  const serviceSchema = buildServiceJsonLd({
    name: "Technical & Skill-Based Trainings",
    description: TRAININGS_CONTENT.hero.description,
    path: "/services/trainings",
    serviceType: "Educational & Technical Training",
  });

  return (
    <div className="space-y-10">
      <JsonLd data={serviceSchema} />
      <section className="space-y-4">
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/services/training.png"
            alt="Qspire Trainings programs"
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
            priority
          />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {TRAININGS_CONTENT.hero.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {TRAININGS_CONTENT.hero.description}
        </p>
      </section>

      <ServiceOverviewGrid category="trainings" />
    </div>
  );
}
