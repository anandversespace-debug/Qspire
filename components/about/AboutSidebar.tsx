"use client";

import * as React from "react";
import { ChevronDown, ChevronRight, ListTree } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AboutIndexItem {
  id: string;
  label: string;
  href: string;
}

export const ABOUT_INDEX_ITEMS: AboutIndexItem[] = [
  { id: "who-we-are", label: "Who We Are", href: "#who-we-are" },
  { id: "directors", label: "Directors", href: "#directors" },
  { id: "our-team", label: "Our Team", href: "#our-team" },
  { id: "vision-mission", label: "Vision and Mission", href: "#vision-mission" },
  { id: "work-with-us", label: "Work With Us", href: "#work-with-us" },
];

function useActiveAboutSection() {
  const [activeId, setActiveId] = React.useState<string>("who-we-are");

  React.useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && ABOUT_INDEX_ITEMS.some((item) => item.id === hash)) {
        setActiveId(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-180px 0px -55% 0px", threshold: 0.05 }
    );

    for (const item of ABOUT_INDEX_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("hashchange", syncHash);
      observer.disconnect();
    };
  }, []);

  return [activeId, setActiveId] as const;
}

export function AboutSidebar() {
  const [activeId, setActiveId] = useActiveAboutSection();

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
          {ABOUT_INDEX_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "group flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm transition-colors duration-150",
                    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
                    active
                      ? "border-[var(--primary)]/20 bg-[var(--surface-accent)] font-semibold text-[var(--primary)]"
                      : "border-transparent font-medium text-[var(--foreground)]/85 hover:bg-[var(--surface)] hover:text-[var(--primary)]"
                  )}
                >
                  <span className="leading-snug break-words">{item.label}</span>
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 transition-opacity",
                      active
                        ? "text-[var(--primary)] opacity-100"
                        : "text-[var(--muted-foreground)] opacity-0 group-hover:opacity-60"
                    )}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

export function AboutMobileNavigation() {
  const [activeId, setActiveId] = useActiveAboutSection();
  const [open, setOpen] = React.useState(false);

  const activeItem =
    ABOUT_INDEX_ITEMS.find((item) => item.id === activeId) ?? ABOUT_INDEX_ITEMS[0];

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
            <span className="font-semibold">{activeItem.label}</span>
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
            {ABOUT_INDEX_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
                      active
                        ? "border-[var(--primary)]/20 bg-[var(--surface-accent)] font-semibold text-[var(--primary)]"
                        : "border-transparent font-medium text-[var(--foreground)]/85 hover:bg-[var(--surface)] hover:text-[var(--primary)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
