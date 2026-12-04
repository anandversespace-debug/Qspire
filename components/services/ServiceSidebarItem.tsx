"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceSidebarItemProps {
  label: string;
  href: string;
  active: boolean;
  onNavigate?: () => void;
}

export function ServiceSidebarItem({
  label,
  href,
  active,
  onNavigate,
}: ServiceSidebarItemProps) {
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
