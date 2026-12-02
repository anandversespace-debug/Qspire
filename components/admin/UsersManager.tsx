"use client";

import * as React from "react";
import { UserPlus, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import type { CmsUser, UserRole } from "@/lib/cms/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField } from "@/components/ui/select";

const ROLE_OPTIONS: { label: string; value: UserRole }[] = [
  { label: "Admin (Full CMS Access)", value: "admin" },
  { label: "Editor (Blog Management Only)", value: "editor" },
];

export function UsersManager({
  initialUsers,
  currentUserId,
}: {
  initialUsers: CmsUser[];
  currentUserId: string;
}) {
  const [users, setUsers] = React.useState<CmsUser[]>(initialUsers);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<UserRole>("editor");
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: "idle" });
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", message: data.message || "Failed to create user." });
        return;
      }
      setUsers((prev) => [data.user, ...prev]);
      setName("");
      setEmail("");
      setPassword("");
      setRole("editor");
      setFeedback({ type: "success", message: "User account created." });
    } catch {
      setFeedback({ type: "error", message: "Network error while creating user." });
    } finally {
      setSaving(false);
    }
  }

  async function handleRoleChange(id: string, nextRole: UserRole) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, role: nextRole }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setUsers((prev) => prev.map((u) => (u.id === id ? data.user : u)));
    } else {
      setFeedback({ type: "error", message: data.message || "Unable to update role." });
    }
  }

  async function handleToggleActive(user: CmsUser) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, active: !user.active }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setUsers((prev) => prev.map((u) => (u.id === user.id ? data.user : u)));
    } else {
      setFeedback({ type: "error", message: data.message || "Unable to update status." });
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } else {
      setFeedback({ type: "error", message: data.message || "Unable to delete user." });
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Add CMS User</CardTitle>
          <CardDescription>
            Admins have full access to settings, pages, forms, users and blogs. Editors can access and manage only Blog Posts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="user-name" required>Full name</Label>
                <Input
                  id="user-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Content Editor"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-email" required>Email</Label>
                <Input
                  id="user-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="editor@qspire.in"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="user-password" required>Password (15–128 chars)</Label>
                <Input
                  id="user-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 15 characters (passphrase recommended)"
                  minLength={15}
                  maxLength={128}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-role" required>Role</Label>
                <SelectField
                  id="user-role"
                  value={role}
                  onValueChange={(v) => setRole(v as UserRole)}
                  options={ROLE_OPTIONS}
                />
              </div>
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

            <Button type="submit" isLoading={saving}>
              <span className="inline-flex items-center gap-1.5">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Create User</span>
              </span>
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">
          CMS Users ({users.length})
        </h2>
        <div className="space-y-3">
          {users.map((user) => {
            const isSelf = user.id === currentUserId;
            return (
              <Card key={user.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-4 sm:p-5 md:flex-row md:items-center">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-[var(--foreground)]">
                        {user.name}
                      </span>
                      <Badge variant={user.role === "admin" ? "default" : "accent"}>
                        {user.role}
                      </Badge>
                      <Badge variant={user.active ? "outline" : "outline"}>
                        {user.active ? "Active" : "Disabled"}
                      </Badge>
                      {isSelf && <Badge variant="outline">You</Badge>}
                    </div>
                    <p className="break-all text-sm text-[var(--muted-foreground)]">{user.email}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="w-full sm:w-44">
                      <SelectField
                        value={user.role}
                        onValueChange={(val) => handleRoleChange(user.id, val as UserRole)}
                        options={[
                          { label: "Admin", value: "admin" },
                          { label: "Editor (Blog only)", value: "editor" },
                        ]}
                        disabled={isSelf}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled={isSelf}
                      onClick={() => handleToggleActive(user)}
                    >
                      {user.active ? "Disable" : "Enable"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={isSelf}
                      onClick={() => handleDelete(user.id)}
                      aria-label={`Delete ${user.email}`}
                      className="text-[var(--destructive)] hover:bg-[#fef2f2]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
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
