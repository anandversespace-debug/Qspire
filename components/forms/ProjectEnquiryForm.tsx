"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { projectEnquirySchema } from "@/lib/validations/forms";
import { FormField } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

type FormValues = z.input<typeof projectEnquirySchema>;

export function ProjectEnquiryForm({ submitLabel }: { submitLabel: string }) {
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
    resolver: zodResolver(projectEnquirySchema),
    defaultValues: {
      formType: "project",
      businessName: "",
      fullName: "",
      email: "",
      phone: "",
      projectGoals: "",
      preferredTimeline: "",
      budgetRange: "",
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
          message: data.message || "Unable to submit your project enquiry.",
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
          id="project-businessName"
          label="Business name"
          required
          error={errors.businessName?.message}
        >
          <Input
            id="project-businessName"
            placeholder="Your organization or business"
            hasError={Boolean(errors.businessName)}
            {...register("businessName")}
          />
        </FormField>

        <FormField
          id="project-fullName"
          label="Contact name"
          required
          error={errors.fullName?.message}
        >
          <Input
            id="project-fullName"
            placeholder="Your full name"
            hasError={Boolean(errors.fullName)}
            {...register("fullName")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="project-email" label="Email" required error={errors.email?.message}>
          <Input
            id="project-email"
            type="email"
            placeholder="you@company.com"
            hasError={Boolean(errors.email)}
            {...register("email")}
          />
        </FormField>

        <FormField id="project-phone" label="Phone" required error={errors.phone?.message}>
          <Input
            id="project-phone"
            type="tel"
            placeholder="+91 98765 43210"
            hasError={Boolean(errors.phone)}
            {...register("phone")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="project-timeline"
          label="Preferred timeline"
          required
          error={errors.preferredTimeline?.message}
        >
          <Input
            id="project-timeline"
            placeholder="e.g., 6–8 weeks"
            hasError={Boolean(errors.preferredTimeline)}
            {...register("preferredTimeline")}
          />
        </FormField>

        <FormField
          id="project-budget"
          label="Budget range"
          required
          error={errors.budgetRange?.message}
        >
          <Input
            id="project-budget"
            placeholder="Estimated budget range"
            hasError={Boolean(errors.budgetRange)}
            {...register("budgetRange")}
          />
        </FormField>
      </div>

      <FormField
        id="project-goals"
        label="Project goals"
        required
        error={errors.projectGoals?.message}
      >
        <Textarea
          id="project-goals"
          placeholder="Describe the users, workflows and features your digital product needs"
          hasError={Boolean(errors.projectGoals)}
          {...register("projectGoals")}
        />
      </FormField>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                id="project-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                hasError={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "project-consent-error" : undefined}
              />
            )}
          />
          <label
            htmlFor="project-consent"
            className="text-sm leading-snug text-[var(--muted-foreground)] cursor-pointer"
          >
            I consent to Qspire Techno Solutions contacting me regarding this project enquiry.
          </label>
        </div>
        {errors.consent && (
          <p
            id="project-consent-error"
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
