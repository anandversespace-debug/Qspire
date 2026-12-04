import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getBlogPosts } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { EventsManager } from "@/components/admin/EventsManager";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const events = await getBlogPosts(false);

  return (
    <AdminShell session={session}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Events CMS
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Events &amp; Updates
          </h1>
        </div>
        <EventsManager initialEvents={events} />
      </div>
    </AdminShell>
  );
}
