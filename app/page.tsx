import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/lib/content/home";
import { getLeadershipMembers, getPageContent } from "@/lib/cms/store";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Reveal } from "@/components/shared/Reveal";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [cmsContent, leadershipMembers] = await Promise.all([
    getPageContent(),
    getLeadershipMembers(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container site-section">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal immediate className="space-y-6 lg:col-span-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                {cmsContent.homeHeroEyebrow}
              </p>
              <h1 className="display-heading text-[var(--foreground)]">
                {cmsContent.homeHeroHeading}
              </h1>
              <p className="max-w-[720px] text-base text-[var(--muted-foreground)] sm:text-lg">
                {cmsContent.homeHeroDescription}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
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

      {/* Featured Courses */}
      <section className="site-section bg-[var(--background)] border-b border-[var(--border)]">
        <div className="site-container space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index={HOME_CONTENT.featuredCourses.index}
              heading={HOME_CONTENT.featuredCourses.heading}
              description={HOME_CONTENT.featuredCourses.description}
            />
            <Button asChild variant="secondary" className="shrink-0 self-start lg:self-auto">
              <Link href={HOME_CONTENT.featuredCourses.href}>
                {HOME_CONTENT.featuredCourses.ctaLabel}
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_CONTENT.featuredCourses.courses.map((course) => (
              <Reveal key={course}>
                <Link
                  href="/services/trainings#courses"
                  className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--primary)]/30 hover:shadow-[0_8px_24px_rgb(25_0_108_/_8%)]"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                      3–4 Months Listed
                    </span>
                    <h3 className="text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)]">
                      {course}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Leadership */}
      <section className="site-section bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="site-container">
          <Reveal className="grid items-center gap-8 rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                index={HOME_CONTENT.leadership.index}
                heading={HOME_CONTENT.leadership.heading}
                description={HOME_CONTENT.leadership.description}
              />
              <Button asChild variant="primary">
                <Link href={HOME_CONTENT.leadership.href}>
                  {HOME_CONTENT.leadership.ctaLabel}
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-6">
              {leadershipMembers
                .filter((m) => !m.category || m.category === "director")
                .map((director) => {
                  const portraitSrc = director.imageKey
                    ? `/api/media/${encodeURIComponent(director.imageKey)}`
                    : director.imageUrl;
                  return (
                    <div key={director.id} className="space-y-2.5">
                      {portraitSrc ? (
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={portraitSrc}
                            alt={director.name}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <ImagePlaceholder
                          label={director.name}
                          hint="4:5 Portrait"
                          aspectRatio="4/5"
                          variant="portrait"
                        />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-[var(--foreground)]">
                          {director.name}
                        </p>
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--brand-accent-text)]">
                          {director.role}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="site-section bg-[var(--background)] border-b border-[var(--border)]">
        <div className="site-container space-y-10">
          <SectionHeading
            index={HOME_CONTENT.howToGetStarted.index}
            heading={HOME_CONTENT.howToGetStarted.heading}
            description={HOME_CONTENT.howToGetStarted.description}
          />
          <ProcessTimeline steps={HOME_CONTENT.howToGetStarted.steps} />
        </div>
      </section>

      {/* Request a Consultation */}
      <section className="site-section bg-[var(--surface)]">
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
