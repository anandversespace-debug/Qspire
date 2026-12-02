import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResumeApplicationForm } from "@/components/forms/ResumeApplicationForm";
import { EmployerEnquiryForm } from "@/components/forms/EmployerEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Placements",
  description:
    "Explore IT and Non-IT career preparation, placement support, candidate registration and employer enquiry at Qspire.",
  path: "/services/placements",
});

export default function PlacementsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb items={PLACEMENTS_CONTENT.breadcrumb} />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {PLACEMENTS_CONTENT.hero.eyebrow}
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              {PLACEMENTS_CONTENT.hero.heading}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {PLACEMENTS_CONTENT.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-10">
          <SectionHeading index="01" heading="Career Categories" />
          <div className="grid gap-6 md:grid-cols-2">
            {PLACEMENTS_CONTENT.categories.map((cat) => (
              <Card key={cat.id} id={cat.id} className="scroll-mt-24">
                <CardHeader>
                  <CardTitle>{cat.title}</CardTitle>
                  <CardDescription className="pt-1">{cat.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-[var(--surface)]">
              <CardHeader>
                <CardTitle>{PLACEMENTS_CONTENT.preparation.heading}</CardTitle>
                <CardDescription className="pt-1">
                  {PLACEMENTS_CONTENT.preparation.description}
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-[var(--surface-accent)]">
              <CardHeader>
                <CardTitle>{PLACEMENTS_CONTENT.opportunities.heading}</CardTitle>
                <CardDescription className="pt-1 text-[var(--foreground)]">
                  {PLACEMENTS_CONTENT.opportunities.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container space-y-10">
          <SectionHeading
            index="02"
            heading={PLACEMENTS_CONTENT.process.heading}
            description={PLACEMENTS_CONTENT.process.description}
          />
          <ProcessTimeline steps={PLACEMENTS_CONTENT.process.steps} />
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container max-w-[820px] space-y-8">
          <SectionHeading index="03" heading="Frequently Asked Questions" />
          <FaqAccordion items={PLACEMENTS_CONTENT.faqs} />
        </div>
      </section>

      <section
        id={PLACEMENTS_CONTENT.candidateRegistration.id}
        className="site-section border-b border-[var(--border)] bg-[var(--surface)] scroll-mt-20"
      >
        <div className="site-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeading
              index="04"
              heading={PLACEMENTS_CONTENT.candidateRegistration.heading}
              description={PLACEMENTS_CONTENT.candidateRegistration.description}
            />
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:col-span-7">
            <ResumeApplicationForm
              applicationType="candidate"
              submitLabel={PLACEMENTS_CONTENT.candidateRegistration.buttonLabel}
            />
          </div>
        </div>
      </section>

      <section
        id={PLACEMENTS_CONTENT.employerEnquiry.id}
        className="site-section bg-[var(--background)] scroll-mt-20"
      >
        <div className="site-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeading
              index="05"
              heading={PLACEMENTS_CONTENT.employerEnquiry.heading}
              description={PLACEMENTS_CONTENT.employerEnquiry.description}
            />
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
            <EmployerEnquiryForm
              submitLabel={PLACEMENTS_CONTENT.employerEnquiry.buttonLabel}
            />
          </div>
        </div>
      </section>
    </>
  );
}
