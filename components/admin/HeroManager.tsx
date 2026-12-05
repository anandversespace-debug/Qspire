"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, CheckCircle2, AlertCircle, ImageIcon } from "lucide-react";
import type { HeroSlideItem } from "@/lib/cms/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface HeroContentFields {
  homeHeroEyebrow: string;
  homeHeroHeading: string;
  homeHeroDescription: string;
}

export function HeroManager({
  initialContent,
  initialSlides,
}: {
  initialContent: HeroContentFields;
  initialSlides: HeroSlideItem[];
}) {
  // Hero Copy State
  const [content, setContent] = React.useState<HeroContentFields>(initialContent);
  const [savingContent, setSavingContent] = React.useState(false);
  const [contentFeedback, setContentFeedback] = React.useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  // Hero Slides State
  const [slides, setSlides] = React.useState<HeroSlideItem[]>(initialSlides);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [caption, setCaption] = React.useState("");
  const [alt, setAlt] = React.useState("");
  const [order, setOrder] = React.useState(String(initialSlides.length + 1));
  const [imageUrl, setImageUrl] = React.useState("");
  const [selectedImage, setSelectedImage] = React.useState<File | null>(null);
  const [removeImage, setRemoveImage] = React.useState(false);
  const [fileInputKey, setFileInputKey] = React.useState(0);
  const [savingSlide, setSavingSlide] = React.useState(false);
  const [slideFeedback, setSlideFeedback] = React.useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  async function handleSaveContent(e: React.FormEvent) {
    e.preventDefault();
    setSavingContent(true);
    setContentFeedback({ type: "idle" });

    try {
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setContentFeedback({
          type: "error",
          message: data.message || "Failed to update hero content.",
        });
        return;
      }
      setContent(data.content);
      setContentFeedback({ type: "success", message: "Hero content updated." });
    } catch {
      setContentFeedback({ type: "error", message: "Network error while saving hero content." });
    } finally {
      setSavingContent(false);
    }
  }

  function resetSlideForm(nextCount = slides.length) {
    setEditingId(null);
    setCaption("");
    setAlt("");
    setOrder(String(nextCount + 1));
    setImageUrl("");
    setSelectedImage(null);
    setRemoveImage(false);
    setFileInputKey((k) => k + 1);
  }

  function startEditSlide(slide: HeroSlideItem) {
    setEditingId(slide.id);
    setCaption(slide.caption);
    setAlt(slide.alt);
    setOrder(String(slide.order));
    setImageUrl(slide.imageUrl || "");
    setSelectedImage(null);
    setRemoveImage(false);
    setFileInputKey((k) => k + 1);
    setSlideFeedback({ type: "idle" });
    document.getElementById("hero-slide-form")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSaveSlide(e: React.FormEvent) {
    e.preventDefault();
    setSavingSlide(true);
    setSlideFeedback({ type: "idle" });

    try {
      const formData = new FormData();
      if (editingId) formData.append("id", editingId);
      formData.append("caption", caption);
      formData.append("alt", alt);
      formData.append("order", order || "1");
      if (imageUrl.trim()) formData.append("imageUrl", imageUrl.trim());
      if (removeImage) formData.append("removeImage", "true");
      if (selectedImage) formData.append("image", selectedImage);

      const res = await fetch("/api/admin/hero/slides", {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSlideFeedback({
          type: "error",
          message: data.message || "Failed to save hero slide.",
        });
        return;
      }

      if (editingId) {
        setSlides((prev) =>
          prev
            .map((s) => (s.id === editingId ? data.slide : s))
            .sort((a, b) => a.order - b.order)
        );
        setSlideFeedback({ type: "success", message: "Hero slide updated." });
        resetSlideForm(slides.length);
      } else {
        const next = [...slides, data.slide].sort((a, b) => a.order - b.order);
        setSlides(next);
        setSlideFeedback({ type: "success", message: "Hero slide added." });
        resetSlideForm(next.length);
      }
    } catch {
      setSlideFeedback({ type: "error", message: "Network error while saving slide." });
    } finally {
      setSavingSlide(false);
    }
  }

  async function handleDeleteSlide(id: string) {
    const res = await fetch(`/api/admin/hero/slides?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      const next = slides.filter((s) => s.id !== id);
      setSlides(next);
      if (editingId === id) resetSlideForm(next.length);
    } else {
      setSlideFeedback({
        type: "error",
        message: data.message || "Failed to delete hero slide.",
      });
    }
  }

  const editingSlide = editingId ? slides.find((s) => s.id === editingId) : undefined;

  return (
    <div className="space-y-8">
      {/* 1. Hero Content Management */}
      <Card>
        <CardHeader>
          <CardTitle>Hero Content (/)</CardTitle>
          <CardDescription>
            Manage the eyebrow label, main headline, and description shown over the Home hero background slider.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveContent} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hero-eyebrow" required>Eyebrow label</Label>
              <Input
                id="hero-eyebrow"
                value={content.homeHeroEyebrow}
                onChange={(e) =>
                  setContent((prev) => ({ ...prev, homeHeroEyebrow: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hero-heading" required>Hero heading</Label>
              <Input
                id="hero-heading"
                value={content.homeHeroHeading}
                onChange={(e) =>
                  setContent((prev) => ({ ...prev, homeHeroHeading: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hero-description" required>Hero description</Label>
              <Textarea
                id="hero-description"
                value={content.homeHeroDescription}
                onChange={(e) =>
                  setContent((prev) => ({ ...prev, homeHeroDescription: e.target.value }))
                }
                className="min-h-24"
                required
              />
            </div>

            {contentFeedback.type === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-[var(--destructive)]/30 bg-[#fef2f2] p-3 text-sm text-[var(--destructive)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contentFeedback.message}</span>
              </div>
            )}

            {contentFeedback.type === "success" && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2 rounded-lg border border-[var(--success)]/30 bg-[#f0fdf4] p-3 text-sm text-[var(--success)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contentFeedback.message}</span>
              </div>
            )}

            <Button type="submit" isLoading={savingContent}>
              Save Hero Content
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* 2. Hero Slide Images Management */}
      <Card id="hero-slide-form">
        <CardHeader>
          <CardTitle>{editingId ? "Edit Hero Slide" : "Add Hero Background Slide"}</CardTitle>
          <CardDescription>
            Upload slide images (stored in S3) or reference a local path under /hero/.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveSlide} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="slide-caption" required>Slide caption</Label>
                <Input
                  id="slide-caption"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g., QSpire Innovation & Training Campus"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slide-order" required>Display order</Label>
                <Input
                  id="slide-order"
                  type="number"
                  min={1}
                  max={999}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="slide-alt" required>Image alt text</Label>
                <Input
                  id="slide-alt"
                  value={alt}
                  onChange={(e) => setAlt(e.target.value)}
                  placeholder="Accessible description of the building image"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slide-url">Fallback / static image path (optional)</Label>
                <Input
                  id="slide-url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/hero/building-1.svg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="slide-file">Upload image (JPG, PNG, WEBP, SVG — max 5 MB)</Label>
              <Input
                key={fileInputKey}
                id="slide-file"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.svg,image/jpeg,image/png,image/webp,image/svg+xml"
                onChange={(e) => {
                  setSelectedImage(e.target.files?.[0] ?? null);
                  if (e.target.files?.[0]) setRemoveImage(false);
                }}
              />
              {editingSlide?.imageKey && !selectedImage && (
                <div className="flex items-center gap-3 pt-1">
                  <Checkbox
                    id="slide-remove-image"
                    checked={removeImage}
                    onCheckedChange={(c) => setRemoveImage(c === true)}
                  />
                  <label
                    htmlFor="slide-remove-image"
                    className="cursor-pointer text-xs text-[var(--muted-foreground)]"
                  >
                    Remove uploaded S3 image (use fallback path instead)
                  </label>
                </div>
              )}
            </div>

            {slideFeedback.type === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-[var(--destructive)]/30 bg-[#fef2f2] p-3 text-sm text-[var(--destructive)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{slideFeedback.message}</span>
              </div>
            )}

            {slideFeedback.type === "success" && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2 rounded-lg border border-[var(--success)]/30 bg-[#f0fdf4] p-3 text-sm text-[var(--success)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{slideFeedback.message}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button type="submit" isLoading={savingSlide}>
                {editingId ? (
                  "Update Slide"
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Slide</span>
                  </span>
                )}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => resetSlideForm(slides.length)}
                >
                  Cancel Edit
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* 3. Slide List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">
          Hero Background Slides ({slides.length})
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {slides.map((slide) => {
            const previewSrc = slide.imageKey
              ? `/api/media/${encodeURIComponent(slide.imageKey)}`
              : slide.imageUrl;
            return (
              <Card key={slide.id}>
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:p-5">
                  <div className="aspect-video w-full shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:w-40">
                    {previewSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={previewSrc}
                        alt={slide.alt}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[var(--muted-foreground)]">
                        <ImageIcon className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">#{slide.order}</Badge>
                        {slide.imageKey && <Badge variant="outline">S3 Upload</Badge>}
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-[var(--foreground)]">
                        {slide.caption}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--muted-foreground)]">
                        {slide.alt}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => startEditSlide(slide)}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSlide(slide.id)}
                        aria-label={`Delete ${slide.caption}`}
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
