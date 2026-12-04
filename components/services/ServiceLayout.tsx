import * as React from "react";
import type { ServiceCategorySlug } from "@/lib/content/service-navigation";
import { ServicePageHeader } from "@/components/services/ServicePageHeader";
import { ServiceSidebar } from "@/components/services/ServiceSidebar";
import { ServiceMobileNavigation } from "@/components/services/ServiceMobileNavigation";
import { ServiceContent } from "@/components/services/ServiceContent";
import { ServicePager } from "@/components/services/ServicePager";

export function ServiceLayout({
  category,
  children,
}: {
  category: ServiceCategorySlug;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[var(--background)]">
      <ServicePageHeader category={category} />

      <div className="site-container py-8 sm:py-10 lg:py-12">
        <ServiceMobileNavigation category={category} />

        <div className="lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16">
          <ServiceSidebar category={category} />
          <ServiceContent>
            {children}
            <ServicePager category={category} />
          </ServiceContent>
        </div>
      </div>
    </div>
  );
}
