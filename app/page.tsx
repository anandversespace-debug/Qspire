import Link from "next/link";
import { ArrowRight, Code2, GraduationCap, Briefcase, Users, CheckCircle2 } from "lucide-react";
import { HOME_CONTENT } from "@/lib/content/home";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { Reveal } from "@/components/shared/Reveal";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

const SERVICE_ICONS = {
  "Product Development": Code2,
  Trainings: GraduationCap,
  Placements: Briefcase,
  "HR Services": Users,
} as const;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container site-section">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal immediate className="space-y-6 lg:col-span-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                {HOME_CONTENT.hero.eyebrow}
              </p>
              <h1 className="display-heading text-[var(--foreground)]">
                {HOME_CONTENT.hero.heading}
              </h1>
              <p className="max-w-[720px] text-base text-[var(--muted-foreground)] sm:text-lg">
                {HOME_CONTENT.hero.description}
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

            <Reveal immediate delay={0.12} className="lg:col-span-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
                  Four Core Verticals
                </span>
                <ul className="space-y-3.5 text-sm">
                  {HOME_CONTENT.servicesSection.items.map((svc) => (
                    <li key={svc.title} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--secondary)]"
                        aria-hidden="true"
                      />
                      <div>
                        <Link
                          href={svc.href}
                          className="font-semibold text-[var(--foreground)] hover:text-[var(--primary)] hover:underline"
                        >
                          {svc.title}
                        </Link>
                        <p className="text-xs text-[var(--muted-foreground)]">
                          {svc.offerings.join(" · ")}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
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

          <div className="grid gap-6 md:grid-cols-2">
            {HOME_CONTENT.servicesSection.items.map((service, idx) => {
              const Icon =
                SERVICE_ICONS[service.title as keyof typeof SERVICE_ICONS] ?? Code2;
              return (
                <Reveal key={service.title} delay={idx * 0.05}>
                  <Card interactive className="flex h-full flex-col justify-between">
                    <CardHeader>
                      <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--surface-accent)] text-[var(--primary)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex flex-wrap gap-2">
                        {service.offerings.map((offering) => (
                          <Badge key={offering} variant="default">
                            {offering}
                          </Badge>
                        ))}
                      </div>
                      <div>
                        <Button asChild variant="link">
                          <Link href={service.href} className="inline-flex items-center gap-1.5">
                            <span>{service.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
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
          <Reveal className="flex flex-col justify-between gap-8 rounded-xl border border-[var(--border)] bg-[var(--background)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <SectionHeading
              index={HOME_CONTENT.leadership.index}
              heading={HOME_CONTENT.leadership.heading}
              description={HOME_CONTENT.leadership.description}
            />
            <Button asChild variant="primary" className="shrink-0 self-start lg:self-auto">
              <Link href={HOME_CONTENT.leadership.href}>
                {HOME_CONTENT.leadership.ctaLabel}
              </Link>
            </Button>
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
