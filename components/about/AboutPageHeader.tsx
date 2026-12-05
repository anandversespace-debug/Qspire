"use client";

import { usePathname } from "next/navigation";
import { resolveAboutPageMeta } from "@/lib/content/about-navigation";
import { Breadcrumb } from "@/components/shared/Breadcrumb";

interface AboutHeroOverrides {
  eyebrow: string;
  heading: string;
  description: string;
}

export function AboutPageHeader({
  heroOverrides,
}: {
  heroOverrides?: AboutHeroOverrides;
}) {
  const pathname = usePathname();
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const meta = resolveAboutPageMeta(pathname);
  const isOverview = normalized === "/about";

  const eyebrow = isOverview && heroOverrides ? heroOverrides.eyebrow : meta.eyebrow;
  const heading = isOverview && heroOverrides ? heroOverrides.heading : meta.title;
  const description =
    isOverview && heroOverrides ? heroOverrides.description : meta.description;

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="site-container py-10 sm:py-12 lg:py-14">
        <Breadcrumb items={meta.breadcrumbs} />
        <div className="max-w-[820px] space-y-3">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            {eyebrow}
          </p>
          <h1 className="text-[32px] font-semibold leading-[1.14] tracking-[-0.04em] text-[var(--foreground)] sm:text-[42px] lg:text-[48px]">
            {heading}
          </h1>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)] sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </header>
  );
}
