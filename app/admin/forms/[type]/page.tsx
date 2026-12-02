import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";
import {
  FORM_DEFINITIONS,
  getSubmissions,
  type SubmissionFormSlug,
} from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { SubmissionsManager } from "@/components/admin/SubmissionsManager";

export const dynamic = "force-dynamic";

export default async function AdminFormSubmissionsPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/blog");
  }

  const { type } = await params;
  const formDef = FORM_DEFINITIONS.find((f) => f.slug === type);
  if (!formDef) {
    notFound();
  }

  const submissions = await getSubmissions(type as SubmissionFormSlug);

  return (
    <AdminShell session={session}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Form Queue · {formDef.sourcePage}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            {formDef.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {formDef.description}
          </p>
        </div>

        <SubmissionsManager initialSubmissions={submissions} />
      </div>
    </AdminShell>
  );
}
