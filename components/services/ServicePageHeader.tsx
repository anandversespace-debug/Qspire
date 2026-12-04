"use client";

import { usePathname } from "next/navigation";
import {
  resolveServicePageMeta,
  type ServiceCategorySlug,
} from "@/lib/content/service-navigation";
import { ServiceBreadcrumbs } from "@/components/services/ServiceBreadcrumbs";

export function ServicePageHeader({
  category,
}: {
  category: ServiceCategorySlug;
}) {
  const pathname = usePathname();
  const meta = resolveServicePageMeta(category, pathname);

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="site-container py-10 sm:py-12 lg:py-14">
        <ServiceBreadcrumbs items={meta.breadcrumbs} />
        <div className="max-w-[820px] space-y-3">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            {meta.eyebrow}
          </p>
          <h1 className="text-[32px] font-semibold leading-[1.14] tracking-[-0.04em] text-[var(--foreground)] sm:text-[42px] lg:text-[48px]">
            {meta.title}
          </h1>
          <p className="text-base leading-[1.7] text-[var(--muted-foreground)] sm:text-lg">
            {meta.description}
          </p>
        </div>
      </div>
    </header>
  );
}
