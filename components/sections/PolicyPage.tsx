import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { POLICY_PAGES } from "@/lib/content/pages";

interface PolicyPageProps {
  title: string;
  slug: string;
  body: string;
}

export function PolicyPage({ title, slug, body }: PolicyPageProps) {
  return (
    <section className="site-section bg-[var(--background)]">
      <div className="site-container max-w-[720px] space-y-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: title, href: slug },
          ]}
        />
        <div className="space-y-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Legal &amp; Support
          </p>
          <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px]">
            {title}
          </h1>
        </div>

        <div
          role="note"
          className="rounded-xl border border-[var(--warning)]/30 bg-[#fffbeb] p-4 text-sm text-[var(--warning)]"
        >
          {POLICY_PAGES.draftNotice}
        </div>

        <div className="prose max-w-none text-base leading-relaxed text-[var(--muted-foreground)]">
          <p>{body}</p>
        </div>
      </div>
    </section>
  );
}
