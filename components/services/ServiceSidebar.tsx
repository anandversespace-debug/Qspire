"use client";

import { usePathname } from "next/navigation";
import {
  SERVICE_NAVIGATION_CONFIG,
  type ServiceCategorySlug,
} from "@/lib/content/service-navigation";
import { ServiceSidebarItem } from "@/components/services/ServiceSidebarItem";

export function ServiceSidebar({ category }: { category: ServiceCategorySlug }) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const config = SERVICE_NAVIGATION_CONFIG[category];
  const allItems = config.groups.flatMap((group) => group.items);

  return (
    <aside
      aria-label={`${config.title} navigation`}
      className="hidden lg:block lg:sticky lg:top-[164px] lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-1"
    >
      <nav className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
        <div className="border-b border-[var(--border)] pb-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            {config.sidebarHeading}
          </p>
        </div>

        <ul className="space-y-1">
          <li>
            <ServiceSidebarItem
              label={config.overview.label}
              href={config.overview.href}
              active={normalizedPath === config.overview.href}
            />
          </li>
          {allItems.map((item) => (
            <li key={item.href}>
              <ServiceSidebarItem
                label={item.label}
                href={item.href}
                active={normalizedPath === item.href}
              />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
