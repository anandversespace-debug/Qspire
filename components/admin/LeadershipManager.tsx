"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, CheckCircle2, AlertCircle, User } from "lucide-react";
import type { LeadershipMember } from "@/lib/cms/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectField } from "@/components/ui/select";

export function LeadershipManager({
  initialMembers,
}: {
  initialMembers: LeadershipMember[];
}) {
  const [members, setMembers] = React.useState<LeadershipMember[]>(initialMembers);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState("Director");
  const [category, setCategory] = React.useState<"director" | "team">("director");
  const [bio, setBio] = React.useState("");
  const [order, setOrder] = React.useState("1");
  const [selectedImage, setSelectedImage] = React.useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = React.useState(0);
  const [removeImage, setRemoveImage] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  function resetForm() {
    setEditingId(null);
    setName("");
    setRole("Director");
    setCategory("director");
    setBio("");
    setOrder(String(members.length + 1));
    setSelectedImage(null);
    setRemoveImage(false);
    setFileInputKey((k) => k + 1);
  }

  function startEdit(member: LeadershipMember) {
    setEditingId(member.id);
    setName(member.name);
    setRole(member.role);
    setCategory(member.category ?? "director");
    setBio(member.bio);
    setOrder(String(member.order));
    setSelectedImage(null);
    setRemoveImage(false);
    setFileInputKey((k) => k + 1);
    setFeedback({ type: "idle" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: "idle" });

    try {
      const formData = new FormData();
      if (editingId) formData.append("id", editingId);
      formData.append("name", name);
      formData.append("role", role);
      formData.append("category", category);
      formData.append("bio", bio);
      formData.append("order", order || "1");
      if (removeImage) formData.append("removeImage", "true");
      if (selectedImage) formData.append("image", selectedImage);

      const res = await fetch("/api/admin/leadership", {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", message: data.message || "Failed to save leader." });
        return;
      }

      if (editingId) {
        setMembers((prev) =>
          prev
            .map((m) => (m.id === editingId ? data.member : m))
            .sort((a, b) => a.order - b.order)
        );
        setFeedback({ type: "success", message: "Leadership profile updated." });
      } else {
        setMembers((prev) => [...prev, data.member].sort((a, b) => a.order - b.order));
        setFeedback({ type: "success", message: "Leadership profile added." });
      }
      resetForm();
    } catch {
      setFeedback({ type: "error", message: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/leadership?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setMembers((prev) => prev.filter((m) => m.id !== id));
      if (editingId === id) resetForm();
    } else {
      setFeedback({ type: "error", message: data.message || "Failed to delete profile." });
    }
  }

  const editingMember = editingId ? members.find((m) => m.id === editingId) : undefined;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Edit Director / Team Profile" : "Add Director or Team Member"}</CardTitle>
          <CardDescription>
            Directors appear on the Home and About Us pages; Our Team members appear on the About Us page. Portrait images are stored securely in S3.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="leader-category" required>Section</Label>
                <SelectField
                  id="leader-category"
                  value={category}
                  onValueChange={(v) => {
                    const next = v === "team" ? "team" : "director";
                    setCategory(next);
                    if (!editingId && next === "team" && role === "Director") {
                      setRole("");
                    } else if (!editingId && next === "director" && !role) {
                      setRole("Director");
                    }
                  }}
                  options={["director", "team"]}
                />
              </div>
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="leader-name" required>Full name</Label>
                <Input
                  id="leader-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Dr. Srinivasa Rao Naraganti"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leader-role" required>Role / Designation</Label>
                <Input
                  id="leader-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Director or Program Lead"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leader-order" required>Display order</Label>
                <Input
                  id="leader-order"
                  type="number"
                  min={1}
                  max={999}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="leader-bio" required>Biography</Label>
              <Textarea
                id="leader-bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Verified background, academic and industry experience"
                className="min-h-28"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="leader-image">Portrait image (JPG, PNG, WEBP — max 5 MB)</Label>
              <Input
                key={fileInputKey}
                id="leader-image"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  setSelectedImage(e.target.files?.[0] ?? null);
                  if (e.target.files?.[0]) setRemoveImage(false);
                }}
              />
              {editingMember?.imageKey && !selectedImage && (
                <div className="flex items-center gap-3 pt-1">
                  <Checkbox
                    id="leader-remove-image"
                    checked={removeImage}
                    onCheckedChange={(c) => setRemoveImage(c === true)}
                  />
                  <label htmlFor="leader-remove-image" className="text-xs text-[var(--muted-foreground)] cursor-pointer">
                    Remove current portrait image (revert to placeholder)
                  </label>
                </div>
              )}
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
                {editingId ? (
                  "Update Profile"
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Member</span>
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
          Directors &amp; Team ({members.length})
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {members.map((member) => {
            const portraitSrc = member.imageKey
              ? `/api/media/${encodeURIComponent(member.imageKey)}`
              : member.imageUrl;
            return (
              <Card key={member.id}>
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:p-5">
                  <div className="h-28 w-24 shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:h-24 sm:w-20">
                    {portraitSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={portraitSrc}
                        alt={member.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[var(--muted-foreground)]">
                        <User className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">#{member.order}</Badge>
                      <Badge variant="outline">
                        {(member.category ?? "director") === "team" ? "Our Team" : "Director"}
                      </Badge>
                      <Badge>{member.role}</Badge>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--foreground)]">
                      {member.name}
                    </h3>
                    <p className="mt-1 line-clamp-3 text-xs text-[var(--muted-foreground)]">
                      {member.bio}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => startEdit(member)}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(member.id)}
                      aria-label={`Delete ${member.name}`}
                      className="text-[var(--destructive)] hover:bg-[#fef2f2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
