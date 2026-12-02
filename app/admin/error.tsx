"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("Admin CMS error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--surface)] px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2 text-[var(--destructive)]">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
            <CardTitle>CMS Error</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-sm text-[var(--muted-foreground)]">
            Unable to load this CMS view. Please verify your database connection or try again.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button type="button" size="sm" onClick={reset}>
              Retry
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/login">Back to Login</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
