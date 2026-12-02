"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { SiteSettingsData } from "@/lib/cms/store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function SettingsForm({ initial }: { initial: SiteSettingsData }) {
  const [form, setForm] = React.useState<SiteSettingsData>(initial);
  const [saving, setSaving] = React.useState(false);
  const [status, setStatus] = React.useState<{ type: "idle" | "success" | "error"; message?: string }>({
    type: "idle",
  });

  function updateField<K extends keyof SiteSettingsData>(key: K, value: SiteSettingsData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: "error", message: data.message || "Failed to save settings." });
      } else {
        setStatus({ type: "success", message: "Site settings and contact details updated." });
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
          <CardTitle>Site Identity &amp; Metadata</CardTitle>
          <CardDescription>
            Global brand name, tagline, footer copy, and canonical site URL.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="companyName" required>Company name</Label>
              <Input
                id="companyName"
                value={form.companyName}
                onChange={(e) => updateField("companyName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shortName" required>Short name</Label>
              <Input
                id="shortName"
                value={form.shortName}
                onChange={(e) => updateField("shortName", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="tagline" required>Tagline</Label>
              <Input
                id="tagline"
                value={form.tagline}
                onChange={(e) => updateField("tagline", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url" required>Canonical URL</Label>
              <Input
                id="url"
                type="url"
                value={form.url}
                onChange={(e) => updateField("url", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="footerTagline" required>Footer description</Label>
            <Textarea
              id="footerTagline"
              value={form.footerTagline}
              onChange={(e) => updateField("footerTagline", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="copyright" required>Copyright text</Label>
            <Input
              id="copyright"
              value={form.copyright}
              onChange={(e) => updateField("copyright", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact &amp; Address Details</CardTitle>
          <CardDescription>
            Displayed in the public Footer and Contact page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="email" required>Contact email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" required>Display phone</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phoneHref" required>Phone link (tel:)</Label>
              <Input
                id="phoneHref"
                value={form.phoneHref}
                onChange={(e) => updateField("phoneHref", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" required>Office address</Label>
            <Textarea
              id="address"
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              required
            />
          </div>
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
        Save Site Settings
      </Button>
    </form>
  );
}
