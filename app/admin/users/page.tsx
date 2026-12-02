import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import { listUsers } from "@/lib/cms/users";
import { getRecentAuditLogs } from "@/lib/cms/security";
import { AdminShell } from "@/components/admin/AdminShell";
import { UsersManager } from "@/components/admin/UsersManager";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/blog");
  }

  const [users, auditLogs] = await Promise.all([
    listUsers(),
    getRecentAuditLogs(25),
  ]);

  return (
    <AdminShell session={session}>
      <div className="space-y-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Access Control
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Admin User Management
          </h1>
        </div>

        <UsersManager initialUsers={users} currentUserId={session.userId} />

        <Card>
          <CardHeader>
            <CardTitle>Authentication &amp; Admin Audit Logs</CardTitle>
            <CardDescription>
              Recent login attempts, session revocations, and user management events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {auditLogs.length === 0 ? (
              <p className="text-sm text-[var(--muted-foreground)]">
                No audit events recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-col justify-between gap-2 py-3 text-sm sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            log.action.includes("failed") || log.action.includes("rate")
                              ? "accent"
                              : "default"
                          }
                        >
                          {log.action}
                        </Badge>
                        <span className="truncate font-medium text-[var(--foreground)]">
                          {log.actorEmail}
                        </span>
                      </div>
                      {log.details && (
                        <p className="text-xs text-[var(--muted-foreground)]">{log.details}</p>
                      )}
                    </div>
                    <div className="shrink-0 font-mono text-xs text-[var(--muted-foreground)]">
                      {new Date(log.createdAt).toLocaleString()} · {log.ip}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}
