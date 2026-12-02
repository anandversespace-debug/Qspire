import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex min-h-28 w-full rounded-lg border bg-[var(--background)] px-3.5 py-2.5 text-base text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150",
          "border-[var(--input)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--surface)]",
          hasError && "border-[var(--destructive)]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
