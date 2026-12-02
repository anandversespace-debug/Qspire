import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  heading,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "mx-auto max-w-[720px] text-center" : "max-w-[720px]",
        className
      )}
    >
      {index && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
          {index}
        </p>
      )}
      <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--foreground)] sm:text-[40px] lg:text-[48px]">
        {heading}
      </h2>
      {description && (
        <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
