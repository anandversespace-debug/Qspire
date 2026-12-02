"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { consultationSchema } from "@/lib/validations/forms";
import { FormField } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectField } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

type FormValues = z.input<typeof consultationSchema>;

interface ConsultationFormProps {
  submitLabel: string;
  includeGeneralOption?: boolean;
  showMessageField?: boolean;
  defaultService?: FormValues["serviceOfInterest"];
}

export function ConsultationForm({
  submitLabel,
  includeGeneralOption = false,
  showMessageField = false,
  defaultService = "Product Development",
}: ConsultationFormProps) {
  const [serverState, setServerState] = React.useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const serviceOptions = includeGeneralOption
    ? [
        "Product Development",
        "Trainings",
        "Placements",
        "HR Services",
        "General Enquiry",
      ]
    : ["Product Development", "Trainings", "Placements", "HR Services"];

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      formType: "consultation",
      fullName: "",
      email: "",
      phone: "",
      serviceOfInterest: defaultService,
      message: "",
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
          message: data.message || "Unable to submit your enquiry. Please try again.",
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
        <label htmlFor="consultation-honeypot">Website</label>
        <input id="consultation-honeypot" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="consultation-fullName"
          label="Full name"
          required
          error={errors.fullName?.message}
        >
          <Input
            id="consultation-fullName"
            placeholder="Your full name"
            hasError={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "consultation-fullName-error" : undefined}
            {...register("fullName")}
          />
        </FormField>

        <FormField
          id="consultation-email"
          label="Email"
          required
          error={errors.email?.message}
        >
          <Input
            id="consultation-email"
            type="email"
            placeholder="you@example.com"
            hasError={Boolean(errors.email)}
            aria-describedby={errors.email ? "consultation-email-error" : undefined}
            {...register("email")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="consultation-phone"
          label="Phone number"
          required
          error={errors.phone?.message}
        >
          <Input
            id="consultation-phone"
            type="tel"
            placeholder="+91 98765 43210"
            hasError={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "consultation-phone-error" : undefined}
            {...register("phone")}
          />
        </FormField>

        <FormField
          id="consultation-service"
          label="Service of interest"
          required
          error={errors.serviceOfInterest?.message}
        >
          <Controller
            control={control}
            name="serviceOfInterest"
            render={({ field }) => (
              <SelectField
                id="consultation-service"
                value={field.value}
                onValueChange={(val) =>
                  field.onChange(val as FormValues["serviceOfInterest"])
                }
                options={serviceOptions}
                hasError={Boolean(errors.serviceOfInterest)}
                aria-describedby={
                  errors.serviceOfInterest ? "consultation-service-error" : undefined
                }
              />
            )}
          />
        </FormField>
      </div>

      {showMessageField && (
        <FormField
          id="consultation-message"
          label="Message"
          error={errors.message?.message}
        >
          <Textarea
            id="consultation-message"
            placeholder="Tell us about your requirements or questions"
            hasError={Boolean(errors.message)}
            aria-describedby={errors.message ? "consultation-message-error" : undefined}
            {...register("message")}
          />
        </FormField>
      )}

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                id="consultation-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                hasError={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "consultation-consent-error" : undefined}
              />
            )}
          />
          <label
            htmlFor="consultation-consent"
            className="text-sm leading-snug text-[var(--muted-foreground)] cursor-pointer"
          >
            I consent to Qspire Techno Solutions contacting me regarding this enquiry.
          </label>
        </div>
        {errors.consent && (
          <p
            id="consultation-consent-error"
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
