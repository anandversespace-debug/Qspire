import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Newspaper, Settings, FileText, Inbox } from "lucide-react";
import { getAdminSession } from "@/lib/cms/auth";
import { FORM_DEFINITIONS, getBlogPosts, getSubmissions } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/events");
  }

  const [posts, submissions] = await Promise.all([
    getBlogPosts(false),
    getSubmissions(),
  ]);

  const publishedCount = posts.filter((p) => p.published).length;
  const newSubmissions = submissions.filter((s) => s.status === "new").length;

  return (
    <AdminShell session={session}>
      <div className="space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            Qspire CMS
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Manage site settings, contact &amp; address details, page copy, directors &amp; team, events, and form submissions.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Form Submissions</CardDescription>
              <CardTitle className="text-3xl">{submissions.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="accent">{newSubmissions} new</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Events &amp; Updates</CardDescription>
              <CardTitle className="text-3xl">{posts.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge>{publishedCount} published</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Managed Form Queues</CardDescription>
              <CardTitle className="text-3xl">{FORM_DEFINITIONS.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">All active</Badge>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/admin/settings" className="group block">
            <Card interactive className="h-full">
              <CardHeader>
                <Settings className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <CardTitle className="text-lg group-hover:text-[var(--primary)]">
                  Site Settings &amp; Contact
                </CardTitle>
                <CardDescription>
                  Update company tagline, email, phone, and Tirupati office address.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/pages" className="group block">
            <Card interactive className="h-full">
              <CardHeader>
                <FileText className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <CardTitle className="text-lg group-hover:text-[var(--primary)]">
                  Page Content &amp; Leadership
                </CardTitle>
                <CardDescription>
                  Edit Home hero copy, About vision, mission, leadership, and Careers notices.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/events" className="group block">
            <Card interactive className="h-full">
              <CardHeader>
                <Newspaper className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <CardTitle className="text-lg group-hover:text-[var(--primary)]">
                  Events Management
                </CardTitle>
                <CardDescription>
                  Create, edit, publish or unpublish events on /events.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Form Submission Pages
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FORM_DEFINITIONS.map((form) => {
              const count = submissions.filter((s) => s.formType === form.slug).length;
              const newCount = submissions.filter(
                (s) => s.formType === form.slug && s.status === "new"
              ).length;
              return (
                <Link key={form.slug} href={`/admin/forms/${form.slug}`} className="group block">
                  <Card interactive className="flex h-full flex-col justify-between">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <Inbox className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                        <div className="flex gap-1.5">
                          {newCount > 0 && <Badge variant="accent">{newCount} new</Badge>}
                          <Badge variant="outline">{count} total</Badge>
                        </div>
                      </div>
                      <CardTitle className="text-base group-hover:text-[var(--primary)]">
                        {form.title}
                      </CardTitle>
                      <CardDescription className="text-xs">{form.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between text-xs font-medium text-[var(--primary)]">
                      <span>Source: {form.sourcePage}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
