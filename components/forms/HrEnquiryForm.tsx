"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { hrEnquirySchema } from "@/lib/validations/forms";
import { FormField } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

type FormValues = z.input<typeof hrEnquirySchema>;

export function HrEnquiryForm({ submitLabel }: { submitLabel: string }) {
  const [serverState, setServerState] = React.useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(hrEnquirySchema),
    defaultValues: {
      formType: "hr",
      companyName: "",
      contactPerson: "",
      email: "",
      phone: "",
      roleRequirements: "",
      staffingQuantity: "",
      expectedTimeline: "",
      consent: false,
      honeypot: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setServerState({ status: "idle" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerState({
          status: "error",
          message: data.message || "Unable to submit HR enquiry.",
        });
        return;
      }
      setServerState({ status: "success", message: data.message });
      reset();
    } catch {
      setServerState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <input type="hidden" {...register("formType")} />
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="hr-company"
          label="Company name"
          required
          error={errors.companyName?.message}
        >
          <Input
            id="hr-company"
            placeholder="Your organization name"
            hasError={Boolean(errors.companyName)}
            {...register("companyName")}
          />
        </FormField>

        <FormField
          id="hr-contact"
          label="Contact person"
          required
          error={errors.contactPerson?.message}
        >
          <Input
            id="hr-contact"
            placeholder="Your full name"
            hasError={Boolean(errors.contactPerson)}
            {...register("contactPerson")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="hr-email" label="Email" required error={errors.email?.message}>
          <Input
            id="hr-email"
            type="email"
            placeholder="hr@company.com"
            hasError={Boolean(errors.email)}
            {...register("email")}
          />
        </FormField>

        <FormField id="hr-phone" label="Phone" required error={errors.phone?.message}>
          <Input
            id="hr-phone"
            type="tel"
            placeholder="+91 98765 43210"
            hasError={Boolean(errors.phone)}
            {...register("phone")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="hr-quantity"
          label="Staffing quantity"
          required
          error={errors.staffingQuantity?.message}
        >
          <Input
            id="hr-quantity"
            placeholder="e.g., 3 roles"
            hasError={Boolean(errors.staffingQuantity)}
            {...register("staffingQuantity")}
          />
        </FormField>

        <FormField
          id="hr-timeline"
          label="Expected timeline"
          required
          error={errors.expectedTimeline?.message}
        >
          <Input
            id="hr-timeline"
            placeholder="e.g., Within 30 days"
            hasError={Boolean(errors.expectedTimeline)}
            {...register("expectedTimeline")}
          />
        </FormField>
      </div>

      <FormField
        id="hr-requirements"
        label="Role requirements"
        required
        error={errors.roleRequirements?.message}
      >
        <Textarea
          id="hr-requirements"
          placeholder="Describe the roles, recruitment, staffing or HR consulting scope needed"
          hasError={Boolean(errors.roleRequirements)}
          {...register("roleRequirements")}
        />
      </FormField>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                id="hr-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                hasError={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "hr-consent-error" : undefined}
              />
            )}
          />
          <label
            htmlFor="hr-consent"
            className="text-sm leading-snug text-[var(--muted-foreground)] cursor-pointer"
          >
            I consent to Qspire Techno Solutions contacting me regarding HR Services.
          </label>
        </div>
        {errors.consent && (
          <p
            id="hr-consent-error"
            role="alert"
            className="text-xs font-medium text-[var(--destructive)]"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      {serverState.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[var(--destructive)]/30 bg-[#fef2f2] p-3.5 text-sm text-[var(--destructive)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverState.message}</span>
        </div>
      )}

      {serverState.status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-[var(--success)]/30 bg-[#f0fdf4] p-3.5 text-sm text-[var(--success)]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverState.message}</span>
        </div>
      )}

      <Button type="submit" isLoading={isSubmitting}>
        {submitLabel}
      </Button>
    </form>
  );
}
