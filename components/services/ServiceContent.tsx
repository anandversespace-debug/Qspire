import * as React from "react";
import { cn } from "@/lib/utils";

export function ServiceContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-w-0 space-y-10 leading-[1.7] text-[var(--foreground)]",
        className
      )}
    >
      {children}
    </div>
  );
}
