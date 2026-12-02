import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { listUsers } from "@/lib/cms/users";
import { AdminShell } from "@/components/admin/AdminShell";
import { UsersManager } from "@/components/admin/UsersManager";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/blog");
  }

  const users = await listUsers();

  return (
    <AdminShell session={session}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Access Control
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Admin User Management
          </h1>
        </div>
        <UsersManager initialUsers={users} currentUserId={session.userId} />
      </div>
    </AdminShell>
  );
}
