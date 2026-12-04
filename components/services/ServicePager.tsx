"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getAdjacentServicePages,
  type ServiceCategorySlug,
} from "@/lib/content/service-navigation";

export function ServicePager({ category }: { category: ServiceCategorySlug }) {
  const pathname = usePathname();
  const { prev, next } = getAdjacentServicePages(category, pathname);

  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Service page pagination"
      className="mt-12 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
    >
      <div>
        {prev && (
          <Link
            href={prev.href}
            className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--primary)]/30 hover:bg-[var(--surface-accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] group-hover:text-[var(--primary)]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>Previous</span>
            </span>
            <span className="mt-1.5 text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)]">
              {prev.label}
            </span>
          </Link>
        )}
      </div>

      <div>
        {next && (
          <Link
            href={next.href}
            className="group flex h-full flex-col items-end justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition-colors hover:border-[var(--primary)]/30 hover:bg-[var(--surface-accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] group-hover:text-[var(--primary)]">
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-1.5 text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)]">
              {next.label}
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
