import { ImageIcon, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label: string;
  hint: string;
  aspectRatio?: "16/9" | "4/3" | "4/5";
  variant?: "service" | "portrait";
  className?: string;
}

/**
 * Editorial image placeholder matching Qspire's 12px radius and aspect ratio rules.
 * Swap with approved photography via next/image when assets are supplied.
 */
export function ImagePlaceholder({
  label,
  hint,
  aspectRatio = "16/9",
  variant = "service",
  className,
}: ImagePlaceholderProps) {
  const aspectClass =
    aspectRatio === "4/5"
      ? "aspect-[4/5]"
      : aspectRatio === "4/3"
      ? "aspect-[4/3]"
      : "aspect-video";

  const Icon = variant === "portrait" ? User : ImageIcon;

  return (
    <div
      role="img"
      aria-label={`${label} — ${hint} placeholder`}
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--primary)]/25 bg-gradient-to-br from-[var(--surface)] to-[var(--surface-accent)] p-4 text-center",
        aspectClass,
        className
      )}
    >
      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--primary)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-sm font-medium text-[var(--foreground)]">{label}</p>
      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
        {hint}
      </p>
    </div>
  );
}
