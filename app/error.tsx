"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <section className="site-section bg-[var(--background)]">
      <div className="site-container max-w-[640px] space-y-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#fef2f2] text-[var(--destructive)]">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Something went wrong
          </h1>
          <p className="text-base text-[var(--muted-foreground)]">
            We encountered an unexpected error while loading this page. Please try again or return home.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={reset}>
            Try Again
          </Button>
          <Button asChild variant="secondary">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
