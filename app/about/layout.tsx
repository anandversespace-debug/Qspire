import * as React from "react";
import { getPageContent } from "@/lib/cms/store";
import { AboutLayout } from "@/components/about/AboutLayout";

export const dynamic = "force-dynamic";

export default async function AboutRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cmsContent = await getPageContent();

  return (
    <AboutLayout
      heroOverrides={{
        eyebrow: cmsContent.aboutHeroEyebrow,
        heading: cmsContent.aboutHeroHeading,
        description: cmsContent.aboutHeroDescription,
      }}
    >
      {children}
    </AboutLayout>
  );
}
