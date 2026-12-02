"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { employerEnquirySchema } from "@/lib/validations/forms";
import { FormField } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

type FormValues = z.input<typeof employerEnquirySchema>;

export function EmployerEnquiryForm({ submitLabel }: { submitLabel: string }) {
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
    resolver: zodResolver(employerEnquirySchema),
    defaultValues: {
      formType: "employer",
      companyName: "",
      contactPerson: "",
      email: "",
      phone: "",
      openRoles: "",
      requiredSkills: "",
      hiringTimeline: "",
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
          message: data.message || "Unable to submit employer enquiry.",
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
          id="employer-company"
          label="Company name"
          required
          error={errors.companyName?.message}
        >
          <Input
            id="employer-company"
            placeholder="Your company name"
            hasError={Boolean(errors.companyName)}
            {...register("companyName")}
          />
        </FormField>

        <FormField
          id="employer-contact"
          label="Contact person"
          required
          error={errors.contactPerson?.message}
        >
          <Input
            id="employer-contact"
            placeholder="Your full name"
            hasError={Boolean(errors.contactPerson)}
            {...register("contactPerson")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="employer-email" label="Email" required error={errors.email?.message}>
          <Input
            id="employer-email"
            type="email"
            placeholder="hr@company.com"
            hasError={Boolean(errors.email)}
            {...register("email")}
          />
        </FormField>

        <FormField id="employer-phone" label="Phone" required error={errors.phone?.message}>
          <Input
            id="employer-phone"
            type="tel"
            placeholder="+91 98765 43210"
            hasError={Boolean(errors.phone)}
            {...register("phone")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="employer-roles"
          label="Open roles"
          required
          error={errors.openRoles?.message}
        >
          <Input
            id="employer-roles"
            placeholder="e.g., Software Developer, Operations Associate"
            hasError={Boolean(errors.openRoles)}
            {...register("openRoles")}
          />
        </FormField>

        <FormField
          id="employer-timeline"
          label="Hiring timeline"
          required
          error={errors.hiringTimeline?.message}
        >
          <Input
            id="employer-timeline"
            placeholder="e.g., Immediate / 1 month"
            hasError={Boolean(errors.hiringTimeline)}
            {...register("hiringTimeline")}
          />
        </FormField>
      </div>

      <FormField
        id="employer-skills"
        label="Required skills"
        required
        error={errors.requiredSkills?.message}
      >
        <Textarea
          id="employer-skills"
          placeholder="Specify key qualifications, tools or experience required"
          hasError={Boolean(errors.requiredSkills)}
          {...register("requiredSkills")}
        />
      </FormField>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                id="employer-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                hasError={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "employer-consent-error" : undefined}
              />
            )}
          />
          <label
            htmlFor="employer-consent"
            className="text-sm leading-snug text-[var(--muted-foreground)] cursor-pointer"
          >
            I consent to Qspire Techno Solutions contacting me regarding employer requirements.
          </label>
        </div>
        {errors.consent && (
          <p
            id="employer-consent-error"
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
