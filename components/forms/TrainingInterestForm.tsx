"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { trainingInterestSchema } from "@/lib/validations/forms";
import { FormField } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectField } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { TRAININGS_CONTENT } from "@/lib/content/services";

type FormValues = z.input<typeof trainingInterestSchema>;

const COURSE_OPTIONS = [
  ...TRAININGS_CONTENT.courses.map((c) => c.title),
  "Management Courses",
  "Commerce Courses",
  "On Job Training",
  "Skill Based Courses",
  "Apprenticeship",
];

export function TrainingInterestForm({
  submitLabel,
  selectedCourse,
}: {
  submitLabel: string;
  selectedCourse?: string;
}) {
  const [serverState, setServerState] = React.useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(trainingInterestSchema),
    defaultValues: {
      formType: "training",
      fullName: "",
      email: "",
      phone: "",
      qualification: "",
      preferredCourse: selectedCourse || COURSE_OPTIONS[0],
      learningGoals: "",
      consent: false,
      honeypot: "",
    },
  });

  React.useEffect(() => {
    if (selectedCourse) {
      setValue("preferredCourse", selectedCourse);
    }
  }, [selectedCourse, setValue]);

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
          message: data.message || "Unable to register your interest.",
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
          id="training-fullName"
          label="Full name"
          required
          error={errors.fullName?.message}
        >
          <Input
            id="training-fullName"
            placeholder="Your full name"
            hasError={Boolean(errors.fullName)}
            {...register("fullName")}
          />
        </FormField>

        <FormField id="training-email" label="Email" required error={errors.email?.message}>
          <Input
            id="training-email"
            type="email"
            placeholder="you@example.com"
            hasError={Boolean(errors.email)}
            {...register("email")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="training-phone" label="Phone" required error={errors.phone?.message}>
          <Input
            id="training-phone"
            type="tel"
            placeholder="+91 98765 43210"
            hasError={Boolean(errors.phone)}
            {...register("phone")}
          />
        </FormField>

        <FormField
          id="training-qualification"
          label="Qualification"
          required
          error={errors.qualification?.message}
        >
          <Input
            id="training-qualification"
            placeholder="e.g., B.Tech, B.Sc, MBA"
            hasError={Boolean(errors.qualification)}
            {...register("qualification")}
          />
        </FormField>
      </div>

      <FormField
        id="training-course"
        label="Preferred course or program"
        required
        error={errors.preferredCourse?.message}
      >
        <Controller
          control={control}
          name="preferredCourse"
          render={({ field }) => (
            <SelectField
              id="training-course"
              value={field.value}
              onValueChange={field.onChange}
              options={COURSE_OPTIONS}
              hasError={Boolean(errors.preferredCourse)}
            />
          )}
        />
      </FormField>

      <FormField
        id="training-goals"
        label="Learning goals"
        required
        error={errors.learningGoals?.message}
      >
        <Textarea
          id="training-goals"
          placeholder="Tell us what you hope to learn and your preferred schedule"
          hasError={Boolean(errors.learningGoals)}
          {...register("learningGoals")}
        />
      </FormField>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                id="training-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                hasError={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "training-consent-error" : undefined}
              />
            )}
          />
          <label
            htmlFor="training-consent"
            className="text-sm leading-snug text-[var(--muted-foreground)] cursor-pointer"
          >
            I consent to Qspire Techno Solutions contacting me regarding training programs.
          </label>
        </div>
        {errors.consent && (
          <p
            id="training-consent-error"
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
