"use client";

import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectFieldProps {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[] | readonly string[];
  placeholder?: string;
  hasError?: boolean;
  disabled?: boolean;
  "aria-describedby"?: string;
}

export function SelectField({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Select an option",
  hasError,
  disabled,
  "aria-describedby": ariaDescribedBy,
}: SelectFieldProps) {
  const normalized: SelectOption[] = options.map((opt) =>
    typeof opt === "string" ? { label: opt, value: opt } : opt
  );

  return (
    <BaseSelect.Root
      value={value || null}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
      disabled={disabled}
    >
      <BaseSelect.Trigger
        id={id}
        aria-invalid={hasError || undefined}
        aria-describedby={ariaDescribedBy}
        className={cn(
          "flex min-h-12 w-full items-center justify-between gap-2 rounded-lg border bg-[var(--background)] px-3.5 py-2.5 text-left text-base text-[var(--foreground)] transition-colors duration-150 cursor-pointer",
          "border-[var(--input)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--surface)]",
          hasError && "border-[var(--destructive)]"
        )}
      >
        <BaseSelect.Value>
          {(selectedValue) => {
            if (!selectedValue) {
              return <span className="text-[var(--muted-foreground)]">{placeholder}</span>;
            }
            const match = normalized.find((o) => o.value === selectedValue);
            return match ? match.label : String(selectedValue);
          }}
        </BaseSelect.Value>
        <BaseSelect.Icon className="text-[var(--muted-foreground)]">
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} className="z-50">
          <BaseSelect.Popup className="max-h-64 min-w-[var(--anchor-width)] overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--popover)] p-1.5 shadow-[0_8px_24px_rgb(25_0_108_/_8%)] focus:outline-none">
            <BaseSelect.List>
              {normalized.map((opt) => (
                <BaseSelect.Item
                  key={opt.value}
                  value={opt.value}
                  className="flex cursor-pointer select-none items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-[var(--foreground)] outline-none transition-colors data-[highlighted]:bg-[var(--surface-accent)] data-[highlighted]:text-[var(--primary)]"
                >
                  <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator>
                    <Check className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
