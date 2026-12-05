"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/shared/WhatsAppFloatingButton";
import type { SiteSettingsData } from "@/lib/cms/store";

export function PublicShell({
  settings,
  children,
}: {
  settings: SiteSettingsData;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStandaloneRoute = pathname.startsWith("/admin") || pathname.startsWith("/setup");

  if (isStandaloneRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:outline-3 focus:outline-offset-2 focus:outline-[var(--secondary)]"
      >
        Skip to main content
      </a>
      <Header settings={settings} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
      <WhatsAppFloatingButton />
    </div>
  );
}
