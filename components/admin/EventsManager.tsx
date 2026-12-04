"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, ExternalLink, CheckCircle2, AlertCircle } from "lucide-react";
import type { BlogPost } from "@/lib/cms/store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectField } from "@/components/ui/select";

const CATEGORIES: BlogPost["category"][] = [
  "Trainings",
  "Placements",
  "HR Services",
  "Product Development",
  "Company",
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function EventsManager({ initialEvents }: { initialEvents: BlogPost[] }) {
  const [events, setEvents] = React.useState<BlogPost[]>(initialEvents);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [category, setCategory] = React.useState<BlogPost["category"]>("Trainings");
  const [author, setAuthor] = React.useState("Qspire Events Team");
  const [excerpt, setExcerpt] = React.useState("");
  const [content, setContent] = React.useState("");
  const [published, setPublished] = React.useState(true);
  const [publishedAt, setPublishedAt] = React.useState(new Date().toISOString().slice(0, 10));
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: "idle" | "success" | "error"; message?: string }>({
    type: "idle",
  });

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setCategory("Trainings");
    setAuthor("Qspire Events Team");
    setExcerpt("");
    setContent("");
    setPublished(true);
    setPublishedAt(new Date().toISOString().slice(0, 10));
  }

  function startEdit(eventItem: BlogPost) {
    setEditingId(eventItem.id);
    setTitle(eventItem.title);
    setSlug(eventItem.slug);
    setCategory(eventItem.category);
    setAuthor(eventItem.author);
    setExcerpt(eventItem.excerpt);
    setContent(eventItem.content);
    setPublished(eventItem.published);
    setPublishedAt(eventItem.publishedAt);
    setFeedback({ type: "idle" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: "idle" });
    try {
      const method = editingId ? "PUT" : "POST";
      const res = await fetch("/api/admin/events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId ?? undefined,
          title,
          slug: slug || slugify(title),
          category,
          author,
          excerpt,
          content,
          published,
          publishedAt,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", message: data.message || "Failed to save event." });
        return;
      }

      if (editingId) {
        setEvents((prev) => prev.map((p) => (p.id === editingId ? data.event : p)));
        setFeedback({ type: "success", message: "Event updated." });
      } else {
        setEvents((prev) => [data.event, ...prev]);
        setFeedback({ type: "success", message: "Event created." });
      }
      resetForm();
    } catch {
      setFeedback({ type: "error", message: "Network error while saving event." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/events?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEvents((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Edit Event" : "Create New Event"}</CardTitle>
          <CardDescription>
            Published events appear immediately on /events.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="event-title" required>Event Title</Label>
                <Input
                  id="event-title"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!editingId) setSlug(slugify(e.target.value));
                  }}
                  placeholder="Event headline"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-slug" required>Slug</Label>
                <Input
                  id="event-slug"
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  placeholder="event-url-slug"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="event-category" required>Category</Label>
                <SelectField
                  id="event-category"
                  value={category}
                  onValueChange={(v) => setCategory(v as BlogPost["category"])}
                  options={CATEGORIES}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-author" required>Organizer / Host</Label>
                <Input
                  id="event-author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-date" required>Event Date</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={publishedAt}
                  onChange={(e) => setPublishedAt(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-excerpt" required>Summary</Label>
              <Textarea
                id="event-excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short summary shown on the events listing"
                className="min-h-20"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-content" required>Event Details</Label>
              <Textarea
                id="event-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write paragraphs separated by blank lines"
                className="min-h-44"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="event-published"
                checked={published}
                onCheckedChange={(checked) => setPublished(checked === true)}
              />
              <label htmlFor="event-published" className="text-sm font-medium cursor-pointer">
                Published (visible on public /events)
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
                {editingId ? "Update Event" : (
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Publish Event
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
          All Events ({events.length})
        </h2>
        <div className="space-y-3">
          {events.map((eventItem) => (
            <Card key={eventItem.id}>
              <CardContent className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{eventItem.category}</Badge>
                    <Badge variant={eventItem.published ? "accent" : "outline"}>
                      {eventItem.published ? "Published" : "Draft"}
                    </Badge>
                    <span className="font-mono text-xs text-[var(--muted-foreground)]">
                      {eventItem.publishedAt}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    {eventItem.title}
                  </h3>
                  <p className="text-xs text-[var(--muted-foreground)]">/events/{eventItem.slug}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {eventItem.published && (
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/events/${eventItem.slug}`} className="inline-flex items-center gap-1">
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View</span>
                      </Link>
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => startEdit(eventItem)}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(eventItem.id)}
                    aria-label={`Delete ${eventItem.title}`}
                    className="text-[var(--destructive)] hover:bg-[#fef2f2]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
