import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getSiteSettings } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/blog");
  }

  const settings = await getSiteSettings();

  return (
    <AdminShell session={session}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Configuration
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Site Settings &amp; Contact Details
          </h1>
        </div>
        <SettingsForm initial={settings} />
      </div>
    </AdminShell>
  );
}
