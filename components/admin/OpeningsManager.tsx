"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, CheckCircle2, AlertCircle, MapPin, Briefcase } from "lucide-react";
import type { JobOpening } from "@/lib/cms/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectField } from "@/components/ui/select";

const DEPARTMENTS: JobOpening["department"][] = [
  "Trainings",
  "Placements",
  "HR Services",
  "Product Development",
  "Operations",
];

const EMPLOYMENT_TYPES: JobOpening["employmentType"][] = [
  "Full-Time",
  "Part-Time",
  "Contract",
  "Internship",
];

export function OpeningsManager({ initialOpenings }: { initialOpenings: JobOpening[] }) {
  const [openings, setOpenings] = React.useState<JobOpening[]>(initialOpenings);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [department, setDepartment] = React.useState<JobOpening["department"]>("Product Development");
  const [location, setLocation] = React.useState("Tirupati / Hybrid");
  const [employmentType, setEmploymentType] = React.useState<JobOpening["employmentType"]>("Full-Time");
  const [experience, setExperience] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [active, setActive] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setDepartment("Product Development");
    setLocation("Tirupati / Hybrid");
    setEmploymentType("Full-Time");
    setExperience("");
    setDescription("");
    setActive(true);
  }

  function startEdit(opening: JobOpening) {
    setEditingId(opening.id);
    setTitle(opening.title);
    setDepartment(opening.department);
    setLocation(opening.location);
    setEmploymentType(opening.employmentType);
    setExperience(opening.experience);
    setDescription(opening.description);
    setActive(opening.active);
    setFeedback({ type: "idle" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: "idle" });
    try {
      const method = editingId ? "PUT" : "POST";
      const res = await fetch("/api/admin/openings", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId ?? undefined,
          title,
          department,
          location,
          employmentType,
          experience,
          description,
          active,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", message: data.message || "Failed to save job opening." });
        return;
      }

      if (editingId) {
        setOpenings((prev) => prev.map((o) => (o.id === editingId ? data.opening : o)));
        setFeedback({ type: "success", message: "Job opening updated." });
      } else {
        setOpenings((prev) => [data.opening, ...prev]);
        setFeedback({ type: "success", message: "Job opening published." });
      }
      resetForm();
    } catch {
      setFeedback({ type: "error", message: "Network error while saving job opening." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/openings?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setOpenings((prev) => prev.filter((o) => o.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Edit Job Opening" : "Add New Job Opening"}</CardTitle>
          <CardDescription>
            Active openings appear automatically under Current Openings on /careers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="opening-title" required>Job Title</Label>
                <Input
                  id="opening-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Full Stack Developer"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="opening-department" required>Department</Label>
                <SelectField
                  id="opening-department"
                  value={department}
                  onValueChange={(v) => setDepartment(v as JobOpening["department"])}
                  options={DEPARTMENTS}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="opening-location" required>Location</Label>
                <Input
                  id="opening-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Tirupati / Hybrid"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="opening-type" required>Employment Type</Label>
                <SelectField
                  id="opening-type"
                  value={employmentType}
                  onValueChange={(v) => setEmploymentType(v as JobOpening["employmentType"])}
                  options={EMPLOYMENT_TYPES}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="opening-experience" required>Experience</Label>
                <Input
                  id="opening-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="e.g., 1–3 years"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="opening-description" required>Role Description</Label>
              <Textarea
                id="opening-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Key responsibilities, required skills, and eligibility"
                className="min-h-32"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="opening-active"
                checked={active}
                onCheckedChange={(checked) => setActive(checked === true)}
              />
              <label htmlFor="opening-active" className="text-sm font-medium cursor-pointer">
                Active (visible under Current Openings on /careers)
              </label>
            </div>

            {feedback.type === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-[var(--destructive)]/30 bg-[#fef2f2] p-3 text-sm text-[var(--destructive)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback.message}</span>
              </div>
            )}

            {feedback.type === "success" && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2 rounded-lg border border-[var(--success)]/30 bg-[#f0fdf4] p-3 text-sm text-[var(--success)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback.message}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button type="submit" isLoading={saving}>
                {editingId ? "Update Opening" : (
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Opening</span>
                  </span>
                )}
              </Button>
              {editingId && (
                <Button type="button" variant="secondary" onClick={resetForm}>
                  Cancel Edit
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">
          All Job Openings ({openings.length})
        </h2>
        {openings.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-[var(--muted-foreground)]">
              No job openings added yet. Create one above to display it on /careers.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {openings.map((opening) => (
              <Card key={opening.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{opening.department}</Badge>
                      <Badge variant={opening.active ? "accent" : "outline"}>
                        {opening.active ? "Active" : "Closed"}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {opening.employmentType}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {opening.location}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[var(--foreground)]">
                      {opening.title}
                    </h3>
                    <p className="line-clamp-2 text-xs text-[var(--muted-foreground)]">
                      {opening.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => startEdit(opening)}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(opening.id)}
                      aria-label={`Delete ${opening.title}`}
                      className="text-[var(--destructive)] hover:bg-[#fef2f2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
