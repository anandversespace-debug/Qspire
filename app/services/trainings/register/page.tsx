import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { TrainingInterestForm } from "@/components/forms/TrainingInterestForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Register Training Interest",
  description:
    "Register your interest in Qspire Engineering, Sciences, On Job Training, Skill Based Courses or Apprenticeship programs.",
  path: "/services/trainings/register",
});

export default async function TrainingsRegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {TRAININGS_CONTENT.enquiry.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {TRAININGS_CONTENT.enquiry.description}
        </p>
      </div>

      <div className="max-w-[760px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <TrainingInterestForm
          submitLabel={TRAININGS_CONTENT.enquiry.buttonLabel}
          selectedCourse={course}
        />
      </div>
    </div>
  );
}
