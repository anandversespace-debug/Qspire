import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/lib/content/home";
import { getHeroSlides, getPageContent } from "@/lib/cms/store";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [cmsContent, heroSlides] = await Promise.all([
    getPageContent(),
    getHeroSlides(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container site-section">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal immediate className="space-y-6 text-left lg:col-span-6">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                {cmsContent.homeHeroEyebrow}
              </p>
              <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.04em] text-[var(--foreground)] sm:text-[44px] xl:text-[54px]">
                {cmsContent.homeHeroHeading}
              </h1>
              <p className="max-w-[600px] text-base text-[var(--muted-foreground)] sm:text-lg">
                {cmsContent.homeHeroDescription}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button asChild size="lg">
                  <Link href={HOME_CONTENT.hero.primaryCta.href}>
                    {HOME_CONTENT.hero.primaryCta.label}
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href={HOME_CONTENT.hero.secondaryCta.href}>
                    {HOME_CONTENT.hero.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </Reveal>

            <div className="min-w-0 lg:col-span-6">
              <HeroCarousel slides={heroSlides} />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="site-section bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="site-container space-y-12">
          <SectionHeading
            index={HOME_CONTENT.servicesSection.index}
            heading={HOME_CONTENT.servicesSection.heading}
            description={HOME_CONTENT.servicesSection.subtitle}
          />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {HOME_CONTENT.servicesSection.items.map((service, idx) => (
              <Reveal key={service.title} delay={idx * 0.05}>
                <Link
                  href={service.href}
                  className="group block h-full rounded-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--ring)]"
                >
                  <Card interactive className="h-full overflow-hidden">
                    <div className="p-3 pb-0">
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <CardHeader className="flex-row items-center justify-between gap-2 space-y-0 p-4 sm:p-4 lg:p-5">
                      <CardTitle className="text-base font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                        {service.title}
                      </CardTitle>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </CardHeader>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Request a Consultation */}
      <section className="site-section bg-[var(--background)]">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                Get Started
              </p>
              <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--foreground)] sm:text-[40px]">
                {HOME_CONTENT.consultation.heading}
              </h2>
              <p className="text-base text-[var(--muted-foreground)]">
                {HOME_CONTENT.consultation.description}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:col-span-7">
              <ConsultationForm submitLabel={HOME_CONTENT.consultation.ctaLabel} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
