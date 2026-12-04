import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getOpenings } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { OpeningsManager } from "@/components/admin/OpeningsManager";

export const dynamic = "force-dynamic";

export default async function AdminOpeningsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/events");
  }

  const openings = await getOpenings(false);

  return (
    <AdminShell session={session}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Careers CMS
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Openings Management
          </h1>
        </div>
        <OpeningsManager initialOpenings={openings} />
      </div>
    </AdminShell>
  );
}
