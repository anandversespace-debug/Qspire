import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PLACEMENTS_CONTENT } from "@/lib/content/services";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ResumeApplicationForm } from "@/components/forms/ResumeApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Candidate Registration",
  description:
    "Register as a candidate (employee registration) with Qspire Techno Solutions by submitting your profile and resume.",
  path: "/register/candidate",
});

export default function CandidateRegistrationPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Candidate (Employee Registration)", href: "/register/candidate" },
            ]}
          />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              Register · Candidate
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              Candidate (Employee Registration)
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {PLACEMENTS_CONTENT.candidateRegistration.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section bg-[var(--background)]">
        <div className="site-container max-w-[820px]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8">
            <ResumeApplicationForm
              applicationType="candidate"
              submitLabel={PLACEMENTS_CONTENT.candidateRegistration.buttonLabel}
            />
          </div>
        </div>
      </section>
    </>
  );
}
