"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { PageContentData } from "@/lib/cms/store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function PagesForm({ initial }: { initial: PageContentData }) {
  const [form, setForm] = React.useState<PageContentData>(initial);
  const [saving, setSaving] = React.useState(false);
  const [status, setStatus] = React.useState<{ type: "idle" | "success" | "error"; message?: string }>({
    type: "idle",
  });

  function updateField<K extends keyof PageContentData>(key: K, value: PageContentData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/admin/pages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: "error", message: data.message || "Failed to save page content." });
      } else {
        setStatus({ type: "success", message: "Page content updated." });
      }
    } catch {
      setStatus({ type: "error", message: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Home Page Hero (/)</CardTitle>
          <CardDescription>Main hero eyebrow, headline, and intro copy.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="homeHeroEyebrow" required>Eyebrow label</Label>
            <Input
              id="homeHeroEyebrow"
              value={form.homeHeroEyebrow}
              onChange={(e) => updateField("homeHeroEyebrow", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="homeHeroHeading" required>Hero heading</Label>
            <Input
              id="homeHeroHeading"
              value={form.homeHeroHeading}
              onChange={(e) => updateField("homeHeroHeading", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="homeHeroDescription" required>Hero description</Label>
            <Textarea
              id="homeHeroDescription"
              value={form.homeHeroDescription}
              onChange={(e) => updateField("homeHeroDescription", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Us Page (/about)</CardTitle>
          <CardDescription>Hero, Who We Are, Vision, Mission, and Work With Us CTA copy.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="aboutHeroEyebrow" required>Hero eyebrow</Label>
            <Input
              id="aboutHeroEyebrow"
              value={form.aboutHeroEyebrow}
              onChange={(e) => updateField("aboutHeroEyebrow", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutHeroHeading" required>Hero heading</Label>
            <Input
              id="aboutHeroHeading"
              value={form.aboutHeroHeading}
              onChange={(e) => updateField("aboutHeroHeading", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutHeroDescription" required>Hero description</Label>
            <Textarea
              id="aboutHeroDescription"
              value={form.aboutHeroDescription}
              onChange={(e) => updateField("aboutHeroDescription", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutWhoWeAre" required>Who We Are</Label>
            <Textarea
              id="aboutWhoWeAre"
              value={form.aboutWhoWeAre}
              onChange={(e) => updateField("aboutWhoWeAre", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutVision" required>Our Vision</Label>
            <Textarea
              id="aboutVision"
              value={form.aboutVision}
              onChange={(e) => updateField("aboutVision", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutMission" required>Our Mission</Label>
            <Textarea
              id="aboutMission"
              value={form.aboutMission}
              onChange={(e) => updateField("aboutMission", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutCtaHeading" required>CTA heading</Label>
            <Input
              id="aboutCtaHeading"
              value={form.aboutCtaHeading}
              onChange={(e) => updateField("aboutCtaHeading", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aboutCtaDescription" required>CTA description</Label>
            <Textarea
              id="aboutCtaDescription"
              value={form.aboutCtaDescription}
              onChange={(e) => updateField("aboutCtaDescription", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Careers Page (/careers)</CardTitle>
          <CardDescription>Confirmed vacancies notice.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor="careersOpeningsNotice" required>Current openings notice</Label>
          <Textarea
            id="careersOpeningsNotice"
            value={form.careersOpeningsNotice}
            onChange={(e) => updateField("careersOpeningsNotice", e.target.value)}
            required
          />
        </CardContent>
      </Card>

      {status.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-[var(--destructive)]/30 bg-[#fef2f2] p-3.5 text-sm text-[var(--destructive)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 rounded-lg border border-[var(--success)]/30 bg-[#f0fdf4] p-3.5 text-sm text-[var(--success)]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{status.message}</span>
        </div>
      )}

      <Button type="submit" isLoading={saving}>
        Save Page Content
      </Button>
    </form>
  );
}
