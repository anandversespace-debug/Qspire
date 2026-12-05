"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  FileText,
  Newspaper,
  Inbox,
  Users,
  UserCheck,
  Briefcase,
  ImageIcon,
  LogOut,
  ExternalLink,
  Menu,
  ChevronRight,
} from "lucide-react";
import { FORM_DEFINITIONS, type AdminSession, type SubmissionFormSlug } from "@/lib/cms/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const ADMIN_MAIN_LINKS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
  { label: "Hero Section", href: "/admin/hero", icon: ImageIcon },
  { label: "Page Content", href: "/admin/pages", icon: FileText },
  { label: "Directors & Team", href: "/admin/leadership", icon: UserCheck },
  { label: "Openings Management", href: "/admin/openings", icon: Briefcase },
  { label: "Events", href: "/admin/events", icon: Newspaper },
  { label: "User Management", href: "/admin/users", icon: Users },
];

const EDITOR_MAIN_LINKS = [
  { label: "Events", href: "/admin/events", icon: Newspaper },
];

const SHORT_FORM_LABELS: Record<SubmissionFormSlug, string> = {
  consultation: "Consultation & Contact",
  project: "Product Development",
  training: "Trainings",
  candidate: "Candidate Registrations",
  employer: "Employer Enquiries",
  hr: "HR Services",
  career: "Careers Applications",
};

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isAdmin = session.role === "admin";
  const mainLinks = isAdmin ? ADMIN_MAIN_LINKS : EDITOR_MAIN_LINKS;

  const currentSectionTitle = React.useMemo(() => {
    const mainMatch = ADMIN_MAIN_LINKS.find((item) =>
      item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
    );
    if (mainMatch) return mainMatch.label;
    const formMatch = FORM_DEFINITIONS.find((f) => pathname === `/admin/forms/${f.slug}`);
    if (formMatch) return formMatch.title;
    return "Dashboard";
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand Bar aligned to h-16 header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-[var(--border)] pl-5 pr-14 lg:pr-5">
        <Link
          href={isAdmin ? "/admin" : "/admin/events"}
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/qspire-logo.svg"
            alt="Qspire logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-md object-contain"
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-[var(--primary)]">
              Qspire
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              CMS Console
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-5 px-3 py-5">
        <div className="space-y-1">
          <p className="px-3 pb-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Workspace
          </p>
          <nav aria-label="CMS Main Navigation" className="space-y-0.5">
            {mainLinks.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-[var(--primary)] text-white"
                      : "text-[var(--foreground)] hover:bg-[var(--surface-accent)] hover:text-[var(--primary)]"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {isAdmin && (
          <div className="space-y-1 border-t border-[var(--border)] pt-4">
            <p className="px-3 pb-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Form Submissions
            </p>
            <nav aria-label="CMS Form Pages" className="space-y-0.5">
              {FORM_DEFINITIONS.map((form) => {
                const href = `/admin/forms/${form.slug}`;
                const active = pathname === href;
                return (
                  <Link
                    key={form.slug}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors",
                      active
                        ? "bg-[var(--primary)] text-white"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--surface-accent)] hover:text-[var(--primary)]"
                    )}
                  >
                    <Inbox className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{SHORT_FORM_LABELS[form.slug]}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      {/* Subtle mobile-only footer actions inside drawer */}
      <div className="border-t border-[var(--border)] p-3 lg:hidden">
        <div className="mb-3 flex items-center justify-between px-2">
          <span className="truncate text-xs font-medium text-[var(--foreground)]">
            {session.name}
          </span>
          <Badge variant={isAdmin ? "default" : "accent"} className="uppercase text-[10px]">
            {session.role}
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link href="/">Public Site</Link>
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={handleLogout}>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--surface)] lg:flex">
      {/* Desktop LeftNav — sticky, full height, independently scrollable */}
      <aside className="hidden w-64 shrink-0 border-r border-[var(--border)] bg-[var(--background)] lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Right Admin Pane */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--background)]/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="lg:hidden">
              <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Open CMS menu">
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </Button>
                </DialogTrigger>
                <DialogContent position="right" className="p-0 pt-10">
                  <DialogTitle className="sr-only">CMS Navigation</DialogTitle>
                  <DialogDescription className="sr-only">
                    Navigate CMS sections based on your role.
                  </DialogDescription>
                  {sidebarContent}
                </DialogContent>
              </Dialog>
            </div>

            <nav aria-label="CMS Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
              <Link
                href={isAdmin ? "/admin" : "/admin/events"}
                className="hidden font-mono text-xs uppercase tracking-[0.06em] text-[var(--muted-foreground)] hover:text-[var(--primary)] sm:inline"
              >
                CMS
              </Link>
              <ChevronRight
                className="hidden h-3.5 w-3.5 text-[var(--muted-foreground)] sm:inline"
                aria-hidden="true"
              />
              <span className="truncate font-semibold text-[var(--foreground)]">
                {currentSectionTitle}
              </span>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] transition-colors hover:bg-[var(--surface-accent)] sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Site</span>
            </Link>

            <div className="hidden items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 md:flex">
              <span className="max-w-36 truncate text-xs font-medium text-[var(--foreground)]">
                {session.name}
              </span>
              <Badge variant={isAdmin ? "default" : "accent"} className="uppercase text-[10px]">
                {session.role}
              </Badge>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleLogout}
              aria-label="Sign Out"
              className="min-h-11 min-w-11 px-3 text-xs sm:min-h-9 sm:min-w-0"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
