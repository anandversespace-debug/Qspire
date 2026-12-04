import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, Briefcase, Clock, MapPin } from "lucide-react";
import { CAREERS_CONTENT } from "@/lib/content/pages";
import { getOpenings, getPageContent } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResumeApplicationForm } from "@/components/forms/ResumeApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers",
  description:
    "Explore career opportunities at Qspire Techno Solutions across Product Development, Trainings, Placements and HR Services.",
  path: "/careers",
});

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const [cmsContent, openings] = await Promise.all([
    getPageContent(),
    getOpenings(true),
  ]);

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb items={CAREERS_CONTENT.breadcrumb} />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {CAREERS_CONTENT.hero.eyebrow}
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              {CAREERS_CONTENT.hero.heading}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {CAREERS_CONTENT.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-8">
          <SectionHeading index="01" heading={CAREERS_CONTENT.openings.heading} />
          {openings.length === 0 ? (
            <Card className="max-w-[720px] bg-[var(--surface)]">
              <CardHeader>
                <CardTitle className="text-lg">Confirmed Vacancies</CardTitle>
                <CardDescription>{cmsContent.careersOpeningsNotice}</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {openings.map((job) => (
                <Card key={job.id} className="flex flex-col justify-between bg-[var(--surface)]">
                  <CardHeader className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{job.department}</Badge>
                      <Badge variant="outline">{job.employmentType}</Badge>
                    </div>
                    <CardTitle>{job.title}</CardTitle>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted-foreground)]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.experience}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.employmentType}
                      </span>
                    </div>
                    <CardDescription className="pt-1 leading-relaxed text-[var(--foreground)]/85">
                      {job.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <Button asChild size="sm">
                      <Link href="#career-application" className="inline-flex items-center gap-1.5">
                        <span>Apply Now</span>
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="career-application"
        className="site-section bg-[var(--surface)] scroll-mt-20"
      >
        <div className="site-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeading
              index="02"
              heading={CAREERS_CONTENT.application.heading}
              description={CAREERS_CONTENT.application.description}
            />
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:col-span-7">
            <ResumeApplicationForm
              applicationType="career"
              submitLabel={CAREERS_CONTENT.application.buttonLabel}
            />
          </div>
        </div>
      </section>
    </>
  );
}
