import * as React from "react";
import { AboutPageHeader } from "@/components/about/AboutPageHeader";
import { AboutMobileNavigation, AboutSidebar } from "@/components/about/AboutSidebar";
import { AboutPager } from "@/components/about/AboutPager";

export function AboutLayout({
  heroOverrides,
  children,
}: {
  heroOverrides?: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[var(--background)]">
      <AboutPageHeader heroOverrides={heroOverrides} />

      <div className="site-container py-8 sm:py-10 lg:py-12">
        <AboutMobileNavigation />

        <div className="lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16">
          <AboutSidebar />
          <div className="min-w-0 space-y-10 leading-[1.7] text-[var(--foreground)]">
            {children}
            <AboutPager />
          </div>
        </div>
      </div>
    </div>
  );
}
