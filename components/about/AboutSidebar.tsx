"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, ListTree } from "lucide-react";
import {
  ABOUT_NAV_ITEMS,
  resolveAboutPageMeta,
} from "@/lib/content/about-navigation";
import { cn } from "@/lib/utils";

const ALL_ITEMS = ABOUT_NAV_ITEMS;

function AboutSidebarLink({
  label,
  href,
  active,
  onNavigate,
}: {
  label: string;
  href: string;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm transition-colors duration-150",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
        active
          ? "border-[var(--primary)]/20 bg-[var(--surface-accent)] font-semibold text-[var(--primary)]"
          : "border-transparent font-medium text-[var(--foreground)]/85 hover:bg-[var(--surface)] hover:text-[var(--primary)]"
      )}
    >
      <span className="leading-snug break-words">{label}</span>
      <ChevronRight
        className={cn(
          "h-3.5 w-3.5 shrink-0 transition-opacity",
          active
            ? "text-[var(--primary)] opacity-100"
            : "text-[var(--muted-foreground)] opacity-0 group-hover:opacity-60"
        )}
        aria-hidden="true"
      />
    </Link>
  );
}

export function AboutSidebar() {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  return (
    <aside
      aria-label="About section navigation"
      className="hidden lg:block lg:sticky lg:top-[164px] lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-1"
    >
      <nav className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
        <div className="border-b border-[var(--border)] pb-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
            About Index
          </p>
        </div>

        <ul className="space-y-1">
          {ALL_ITEMS.map((item) => (
            <li key={item.href}>
              <AboutSidebarLink
                label={item.label}
                href={item.href}
                active={normalizedPath === item.href}
              />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export function AboutMobileNavigation() {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const meta = resolveAboutPageMeta(pathname);
  const [open, setOpen] = React.useState(false);

  return (
    <div className="mb-8 lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-about-nav"
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)]/30 cursor-pointer"
      >
        <span className="inline-flex min-w-0 items-center gap-2.5">
          <ListTree className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <span className="truncate">
            <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--brand-accent-text)]">
              About
            </span>
            <span className="font-semibold">{meta.title}</span>
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <nav
          id="mobile-about-nav"
          aria-label="About mobile navigation"
          className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
        >
          <ul className="space-y-1">
            {ALL_ITEMS.map((item) => (
              <li key={item.href}>
                <AboutSidebarLink
                  label={item.label}
                  href={item.href}
                  active={normalizedPath === item.href}
                  onNavigate={() => setOpen(false)}
                />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
