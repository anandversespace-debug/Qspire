import type { Metadata } from "next";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ResumeApplicationForm } from "@/components/forms/ResumeApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Candidate Registration",
  description:
    "Share your name, contact details, education, skills, experience, preferred location and resume with Qspire Placements.",
  path: "/services/placements/candidate-registration",
});

export default function PlacementsCandidateRegistrationPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {PLACEMENTS_CONTENT.candidateRegistration.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {PLACEMENTS_CONTENT.candidateRegistration.description}
        </p>
      </div>

      <div className="max-w-[760px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <ResumeApplicationForm
          applicationType="candidate"
          submitLabel={PLACEMENTS_CONTENT.candidateRegistration.buttonLabel}
        />
      </div>
    </div>
  );
}
