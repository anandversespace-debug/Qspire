import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getHeroSlides, getPageContent } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { HeroManager } from "@/components/admin/HeroManager";

export const dynamic = "force-dynamic";

export default async function AdminHeroPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/events");
  }

  const [pageContent, slides] = await Promise.all([
    getPageContent(),
    getHeroSlides(),
  ]);

  return (
    <AdminShell session={session}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Home Hero CMS
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Hero Section Management
          </h1>
        </div>
        <HeroManager
          initialContent={{
            homeHeroEyebrow: pageContent.homeHeroEyebrow,
            homeHeroHeading: pageContent.homeHeroHeading,
            homeHeroDescription: pageContent.homeHeroDescription,
          }}
          initialSlides={slides}
        />
      </div>
    </AdminShell>
  );
}
