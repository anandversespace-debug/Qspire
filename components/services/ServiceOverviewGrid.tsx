import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceCategorySlug } from "@/lib/content/service-navigation";
import { SERVICE_NAVIGATION_CONFIG } from "@/lib/content/service-navigation";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ServiceOverviewGrid({ category }: { category: ServiceCategorySlug }) {
  const config = SERVICE_NAVIGATION_CONFIG[category];

  return (
    <div className="space-y-8">
      {config.groups.map((group, idx) => (
        <section key={group.groupLabel || idx} className="space-y-4">
          {group.groupLabel && (
            <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
              {group.groupLabel}
            </h2>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group block h-full rounded-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
              >
                <Card interactive className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-lg group-hover:text-[var(--primary)]">
                        {item.label}
                      </CardTitle>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <CardDescription className="pt-1 leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
