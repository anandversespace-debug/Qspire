import Link from "next/link";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { POLICY_PAGES, type PolicyDocument } from "@/lib/content/pages";

export function PolicyPage({ doc }: { doc: PolicyDocument }) {
  const relatedPolicies = [
    POLICY_PAGES.privacy,
    POLICY_PAGES.terms,
    POLICY_PAGES.refund,
    POLICY_PAGES.cookie,
  ].filter((p) => p.slug !== doc.slug);

  return (
    <article className="site-section bg-[var(--background)]">
      <div className="site-container max-w-[760px] space-y-10">
        <div>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: doc.title, href: doc.slug },
            ]}
          />
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              Legal &amp; Support
            </p>
            <h1 className="text-[32px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[44px] lg:text-[48px]">
              {doc.title}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {doc.subtitle}
            </p>
          </div>
        </div>

        <div
          role="note"
          className="rounded-xl border border-[var(--warning)]/30 bg-[#fffbeb] p-4 text-sm text-[var(--warning)]"
        >
          {POLICY_PAGES.draftNotice}
        </div>

        <div className="space-y-8 border-t border-[var(--border)] pt-8">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--muted-foreground)]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--muted-foreground)]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside
          aria-label="Related Policy Pages"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3"
        >
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Related Policies
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[var(--primary)]">
            {relatedPolicies.map((policy) => (
              <li key={policy.slug}>
                <Link
                  href={policy.slug}
                  className="inline-flex min-h-10 items-center hover:underline"
                >
                  {policy.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
