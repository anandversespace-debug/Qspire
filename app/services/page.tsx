import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/lib/content/home";
import { buildPageMetadata, seoConfig } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore Qspire Techno Solutions services across Product Development, Trainings, Placements and HR Services.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  const baseUrl = seoConfig.url.replace(/\/+$/, "");
  const servicesListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Qspire Techno Solutions Service Verticals",
    description: HOME_CONTENT.servicesSection.subtitle,
    itemListElement: HOME_CONTENT.servicesSection.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: item.title,
        description: item.description,
        url: `${baseUrl}${item.href}`,
        provider: { "@id": `${baseUrl}/#organization` },
      },
    })),
  };

  return (
    <>
      <JsonLd data={servicesListSchema} />
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
            ]}
          />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              Services
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              Four integrated service verticals
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {HOME_CONTENT.servicesSection.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section bg-[var(--background)]">
        <div className="site-container grid gap-6 md:grid-cols-2">
          {HOME_CONTENT.servicesSection.items.map((service) => (
            <Card key={service.title} interactive className="flex flex-col justify-between overflow-hidden">
              <div>
                <div className="px-5 pt-5 sm:px-6 sm:pt-6">
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
              </div>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {service.offerings.map((offering) => (
                    <Badge key={offering}>{offering}</Badge>
                  ))}
                </div>
                <Button asChild variant="secondary">
                  <Link href={service.href} className="inline-flex items-center gap-2">
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
