import type { Metadata } from "next";
import Image from "next/image";
import { PRODUCT_DEVELOPMENT_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceOverviewGrid } from "@/components/services/ServiceOverviewGrid";

export const metadata: Metadata = buildPageMetadata({
  title: "Product Development",
  description:
    "Web applications, websites, mobile apps, custom software and ongoing maintenance built around your business needs.",
  path: "/services/product-development",
});

export default function ProductDevelopmentOverviewPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/services/product-development.jpg"
            alt="Qspire Product Development services"
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
            priority
          />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {PRODUCT_DEVELOPMENT_CONTENT.hero.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {PRODUCT_DEVELOPMENT_CONTENT.hero.description}
        </p>
      </section>

      <ServiceOverviewGrid category="product-development" />
    </div>
  );
}
