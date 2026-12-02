import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, hasError, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex min-h-12 w-full rounded-lg border bg-[var(--background)] px-3.5 py-2.5 text-base text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150",
          "border-[var(--input)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--surface)]",
          "file:mr-3 file:rounded-md file:border-0 file:bg-[var(--surface-accent)] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-[var(--primary)]",
          hasError && "border-[var(--destructive)]",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
