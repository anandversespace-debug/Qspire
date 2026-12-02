import { cn } from "@/lib/utils";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: readonly ProcessStep[];
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const gridCols =
    steps.length === 3
      ? "md:grid-cols-3"
      : steps.length === 5
      ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <ol className={cn("grid gap-6", gridCols)}>
      {steps.map((item) => (
        <li
          key={item.step}
          className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-6"
        >
          <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--brand-accent-text)]">
            STEP {item.step}
          </span>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">{item.title}</h3>
          <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
