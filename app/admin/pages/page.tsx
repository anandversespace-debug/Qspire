import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { getLeadershipMembers, getPageContent } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { PagesForm } from "@/components/admin/PagesForm";
import { LeadershipManager } from "@/components/admin/LeadershipManager";

export const dynamic = "force-dynamic";

export default async function AdminPagesEditorPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/blog");
  }

  const [content, leadershipMembers] = await Promise.all([
    getPageContent(),
    getLeadershipMembers(),
  ]);

  return (
    <AdminShell session={session}>
      <div className="space-y-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Pages
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Page Content Management
          </h1>
        </div>
        <PagesForm initial={content} />

        <section id="about-leadership" className="space-y-4 border-t border-[var(--border)] pt-8 scroll-mt-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              About Us (/about) · Leadership Section
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Our Leadership
            </h2>
          </div>
          <LeadershipManager initialMembers={leadershipMembers} />
        </section>
      </div>
    </AdminShell>
  );
}
