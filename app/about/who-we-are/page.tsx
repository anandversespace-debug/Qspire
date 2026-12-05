import type { Metadata } from "next";
import { ABOUT_CONTENT } from "@/lib/content/about";
import { getPageContent } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Who We Are",
  description:
    "Learn how QSpire Techno connects technical education, professional development, and business technology solutions.",
  path: "/about/who-we-are",
});

export const dynamic = "force-dynamic";

export default async function AboutWhoWeArePage() {
  const cmsContent = await getPageContent();

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {ABOUT_CONTENT.whoWeAre.heading}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {cmsContent.aboutWhoWeAre}
        </p>
      </section>

      <section className="space-y-6 border-t border-[var(--border)] pt-8">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
            {ABOUT_CONTENT.values.heading}
          </h3>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
            {ABOUT_CONTENT.values.description}
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {ABOUT_CONTENT.values.items.map((value, idx) => (
            <li
              key={value}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <span className="font-mono text-xs text-[var(--brand-accent-text)]">
                0{idx + 1}
              </span>
              <p className="mt-2 font-semibold text-[var(--foreground)]">{value}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
