"use client";

import * as React from "react";
import { Download, Trash2 } from "lucide-react";
import type { FormSubmission, SubmissionStatus } from "@/lib/cms/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/select";

const STATUS_OPTIONS: { label: string; value: SubmissionStatus }[] = [
  { label: "New", value: "new" },
  { label: "In Review", value: "in-review" },
  { label: "Contacted", value: "contacted" },
  { label: "Archived", value: "archived" },
];

export function SubmissionsManager({
  initialSubmissions,
}: {
  initialSubmissions: FormSubmission[];
}) {
  const [items, setItems] = React.useState<FormSubmission[]>(initialSubmissions);

  async function handleStatusChange(id: string, status: SubmissionStatus) {
    const res = await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/submissions?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-[var(--muted-foreground)]">
          No submissions have been received for this form yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          <CardHeader className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={item.status === "new" ? "accent" : "default"}>
                  {item.status}
                </Badge>
                <span className="font-mono text-xs text-[var(--muted-foreground)]">
                  {new Date(item.createdAt).toLocaleString()}
                </span>
              </div>
              <CardTitle className="truncate text-lg">
                {String(item.data.fullName || item.data.contactPerson || item.data.companyName || "Submission")}
              </CardTitle>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="w-full sm:w-40">
                <SelectField
                  value={item.status}
                  onValueChange={(val) => handleStatusChange(item.id, val as SubmissionStatus)}
                  options={STATUS_OPTIONS}
                />
              </div>
              {item.resumeFile && (
                <Button asChild variant="secondary" size="sm">
                  <a
                    href={`/api/admin/resumes/${encodeURIComponent(item.resumeFile.s3Key)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(item.id)}
                aria-label="Delete submission"
                className="text-[var(--destructive)] hover:bg-[#fef2f2]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(item.data).map(([key, value]) => (
                <div key={key} className="space-y-0.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    {key}
                  </dt>
                  <dd className="break-words text-[var(--foreground)]">
                    {typeof value === "boolean" ? (value ? "Yes" : "No") : value || "—"}
                  </dd>
                </div>
              ))}
              {item.resumeFile && (
                <div className="space-y-0.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    Attached Resume
                  </dt>
                  <dd className="text-[var(--foreground)]">
                    {item.resumeFile.originalName} ({Math.round(item.resumeFile.sizeBytes / 1024)} KB)
                  </dd>
                </div>
              )}
            </dl>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
