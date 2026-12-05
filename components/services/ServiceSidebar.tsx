"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  SERVICE_NAVIGATION_CONFIG,
  type ServiceCategorySlug,
} from "@/lib/content/service-navigation";
import { ServiceSidebarItem } from "@/components/services/ServiceSidebarItem";
import { cn } from "@/lib/utils";

export function ServiceSidebar({ category }: { category: ServiceCategorySlug }) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const config = SERVICE_NAVIGATION_CONFIG[category];

  const [collapsedGroups, setCollapsedGroups] = React.useState<Record<string, boolean>>({});

  function toggleGroup(label: string) {
    setCollapsedGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  return (
    <aside
      aria-label={`${config.title} navigation`}
      className="hidden lg:block lg:sticky lg:top-[164px] lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-1"
    >
      <nav className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
        <div className="border-b border-[var(--border)] pb-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            {config.sidebarHeading}
          </p>
        </div>

        <div className="space-y-1">
          <ServiceSidebarItem
            label={config.overview.label}
            href={config.overview.href}
            active={normalizedPath === config.overview.href}
          />
        </div>

        {config.groups.map((group, idx) => {
          const groupKey = group.groupLabel || `group-${idx}`;
          const hasActiveChild = group.items.some((item) => item.href === normalizedPath);
          const isCollapsed = Boolean(collapsedGroups[groupKey]) && !hasActiveChild;

          return (
            <div key={groupKey} className="space-y-1.5 border-t border-[var(--border)] pt-4">
              {group.groupLabel && (
                <button
                  type="button"
                  onClick={() => toggleGroup(groupKey)}
                  aria-expanded={!isCollapsed}
                  className="flex w-full items-center justify-between px-2 py-1 text-left font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] cursor-pointer"
                >
                  <span>{group.groupLabel}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-150",
                      isCollapsed && "-rotate-90"
                    )}
                    aria-hidden="true"
                  />
                </button>
              )}
              {!isCollapsed && (
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <ServiceSidebarItem
                        label={item.label}
                        href={item.href}
                        active={normalizedPath === item.href}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
