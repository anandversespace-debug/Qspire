"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ListTree } from "lucide-react";
import {
  resolveServicePageMeta,
  SERVICE_NAVIGATION_CONFIG,
  type ServiceCategorySlug,
} from "@/lib/content/service-navigation";
import { ServiceSidebarItem } from "@/components/services/ServiceSidebarItem";
import { cn } from "@/lib/utils";

export function ServiceMobileNavigation({
  category,
}: {
  category: ServiceCategorySlug;
}) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const config = SERVICE_NAVIGATION_CONFIG[category];
  const meta = resolveServicePageMeta(category, pathname);
  const [open, setOpen] = React.useState(false);

  return (
    <div className="mb-8 lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={`mobile-service-nav-${category}`}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)]/30 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2.5 min-w-0">
          <ListTree className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <span className="truncate">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--brand-accent-text)] mr-2">
              {config.title}
            </span>
            <span className="font-semibold">{meta.title}</span>
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <nav
          id={`mobile-service-nav-${category}`}
          aria-label={`${config.title} mobile navigation`}
          className="mt-2 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
        >
          <ServiceSidebarItem
            label={config.overview.label}
            href={config.overview.href}
            active={normalizedPath === config.overview.href}
            onNavigate={() => setOpen(false)}
          />

          {config.groups.map((group, idx) => (
            <div key={group.groupLabel || idx} className="space-y-1.5 border-t border-[var(--border)] pt-3">
              {group.groupLabel && (
                <p className="px-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  {group.groupLabel}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <ServiceSidebarItem
                      label={item.label}
                      href={item.href}
                      active={normalizedPath === item.href}
                      onNavigate={() => setOpen(false)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      )}
    </div>
  );
}
