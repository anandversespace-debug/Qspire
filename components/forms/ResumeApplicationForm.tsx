"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { z } from "zod";
import {
  ALLOWED_RESUME_EXTENSIONS,
  MAX_RESUME_BYTES,
  candidateApplicationSchema,
} from "@/lib/validations/forms";
import { FormField } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

type FormValues = z.input<typeof candidateApplicationSchema>;

interface ResumeApplicationFormProps {
  applicationType: "candidate" | "career";
  submitLabel: string;
}

export function ResumeApplicationForm({
  applicationType,
  submitLabel,
}: ResumeApplicationFormProps) {
  const isCandidate = applicationType === "candidate";
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = React.useState(0);
  const [fileError, setFileError] = React.useState<string | null>(null);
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
    resolver: zodResolver(candidateApplicationSchema),
    defaultValues: {
      applicationType,
      fullName: "",
      email: "",
      phone: "",
      educationOrRole: "",
      skills: "",
      experience: "",
      preferredLocation: "",
      consent: false,
      honeypot: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setFileError(null);
    setServerState({ status: "idle" });

    const file = selectedFile;
    if (!file) {
      setFileError("Please attach your resume (PDF, DOC, or DOCX, max 5 MB).");
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setFileError("Resume file size must be 5 MB or less.");
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt) {
      setFileError("Only PDF, DOC, and DOCX files are accepted.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("applicationType", values.applicationType);
      formData.append("fullName", values.fullName);
      formData.append("email", values.email);
      formData.append("phone", values.phone);
      formData.append("educationOrRole", values.educationOrRole);
      formData.append("skills", values.skills ?? "");
      formData.append("experience", values.experience);
      formData.append("preferredLocation", values.preferredLocation ?? "");
      formData.append("consent", String(values.consent));
      formData.append("honeypot", values.honeypot ?? "");
      formData.append("resume", file);

      const res = await fetch("/api/application", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerState({
          status: "error",
          message: data.message || "Unable to submit your application.",
        });
        return;
      }
      setServerState({ status: "success", message: data.message });
      reset();
      setSelectedFile(null);
      setFileInputKey((k) => k + 1);
    } catch {
      setServerState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <input type="hidden" {...register("applicationType")} />
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id={`${applicationType}-fullName`}
          label="Full name"
          required
          error={errors.fullName?.message}
        >
          <Input
            id={`${applicationType}-fullName`}
            placeholder="Your full name"
            hasError={Boolean(errors.fullName)}
            {...register("fullName")}
          />
        </FormField>

        <FormField
          id={`${applicationType}-email`}
          label="Email"
          required
          error={errors.email?.message}
        >
          <Input
            id={`${applicationType}-email`}
            type="email"
            placeholder="you@example.com"
            hasError={Boolean(errors.email)}
            {...register("email")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id={`${applicationType}-phone`}
          label="Phone"
          required
          error={errors.phone?.message}
        >
          <Input
            id={`${applicationType}-phone`}
            type="tel"
            placeholder="+91 98765 43210"
            hasError={Boolean(errors.phone)}
            {...register("phone")}
          />
        </FormField>

        <FormField
          id={`${applicationType}-eduOrRole`}
          label={isCandidate ? "Education" : "Preferred role"}
          required
          error={errors.educationOrRole?.message}
        >
          <Input
            id={`${applicationType}-eduOrRole`}
            placeholder={
              isCandidate
                ? "e.g., B.Tech Computer Science"
                : "e.g., Trainer / Software Developer / HR Coordinator"
            }
            hasError={Boolean(errors.educationOrRole)}
            {...register("educationOrRole")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id={`${applicationType}-experience`}
          label="Experience"
          required
          error={errors.experience?.message}
        >
          <Input
            id={`${applicationType}-experience`}
            placeholder="e.g., Fresher / 2 years"
            hasError={Boolean(errors.experience)}
            {...register("experience")}
          />
        </FormField>

        {isCandidate && (
          <FormField
            id={`${applicationType}-location`}
            label="Preferred location"
            error={errors.preferredLocation?.message}
          >
            <Input
              id={`${applicationType}-location`}
              placeholder="e.g., Tirupati, Hyderabad, Remote"
              hasError={Boolean(errors.preferredLocation)}
              {...register("preferredLocation")}
            />
          </FormField>
        )}
      </div>

      {isCandidate && (
        <FormField
          id={`${applicationType}-skills`}
          label="Key skills"
          error={errors.skills?.message}
        >
          <Textarea
            id={`${applicationType}-skills`}
            placeholder="List your technical or functional skills"
            hasError={Boolean(errors.skills)}
            {...register("skills")}
          />
        </FormField>
      )}

      <FormField
        id={`${applicationType}-resume`}
        label="Resume"
        required
        helpText="Accepted formats: PDF, DOC, DOCX (max 5 MB)."
        error={fileError ?? undefined}
      >
        <Input
          key={fileInputKey}
          id={`${applicationType}-resume`}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          hasError={Boolean(fileError)}
          aria-describedby={
            fileError
              ? `${applicationType}-resume-error`
              : `${applicationType}-resume-help`
          }
          onChange={(e) => {
            setSelectedFile(e.target.files?.[0] ?? null);
            if (fileError) setFileError(null);
          }}
        />
      </FormField>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                id={`${applicationType}-consent`}
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                hasError={Boolean(errors.consent)}
                aria-describedby={
                  errors.consent ? `${applicationType}-consent-error` : undefined
                }
              />
            )}
          />
          <label
            htmlFor={`${applicationType}-consent`}
            className="text-sm leading-snug text-[var(--muted-foreground)] cursor-pointer"
          >
            I consent to Qspire Techno Solutions reviewing my details and resume for relevant opportunities.
          </label>
        </div>
        {errors.consent && (
          <p
            id={`${applicationType}-consent-error`}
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
