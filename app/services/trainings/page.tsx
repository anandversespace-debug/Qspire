import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrainingsCoursesAndForm } from "@/components/services/TrainingsClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Trainings",
  description:
    "Explore Engineering and Sciences training programs, 3–4 month courses, internships and guided projects at Qspire.",
  path: "/services/trainings",
});

export default function TrainingsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb items={TRAININGS_CONTENT.breadcrumb} />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {TRAININGS_CONTENT.hero.eyebrow}
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              {TRAININGS_CONTENT.hero.heading}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {TRAININGS_CONTENT.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-10">
          <SectionHeading index="01" heading="Learning Tracks" />
          <div className="grid gap-6 md:grid-cols-2">
            {TRAININGS_CONTENT.tracks.map((track) => (
              <Card key={track.id} id={track.id} className="scroll-mt-24">
                <CardHeader>
                  <CardTitle>{track.title}</CardTitle>
                  <CardDescription className="pt-1">{track.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-10">
          <SectionHeading index="03" heading="Internships & Projects" />
          <div className="grid gap-6 md:grid-cols-2">
            {TRAININGS_CONTENT.practical.map((item) => (
              <Card key={item.id} id={item.id} className="bg-[var(--surface)] scroll-mt-24">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription className="pt-1">{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-10">
          <SectionHeading
            index="04"
            heading={TRAININGS_CONTENT.process.heading}
            description={TRAININGS_CONTENT.process.description}
          />
          <ProcessTimeline steps={TRAININGS_CONTENT.process.steps} />
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container max-w-[820px] space-y-8">
          <SectionHeading index="05" heading="Frequently Asked Questions" />
          <FaqAccordion items={TRAININGS_CONTENT.faqs} />
        </div>
      </section>

      <TrainingsCoursesAndForm />
    </>
  );
}
