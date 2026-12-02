import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { hasAdminUser } from "@/lib/cms/users";
import { QspireLogo } from "@/components/shared/QspireLogo";
import { SetupForm } from "@/components/admin/SetupForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Setup",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function SetupPage() {
  let adminExists = false;
  let dbError = false;

  try {
    adminExists = await hasAdminUser();
  } catch {
    dbError = true;
  }

  return (
    <div className="flex min-h-[calc(100vh-160px)] items-center justify-center bg-[var(--surface)] px-4 py-12">
      {dbError ? (
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-3">
            <QspireLogo />
            <CardTitle>Database Connection Required</CardTitle>
            <CardDescription>
              Unable to connect to MongoDB to verify setup status. Please check your MONGODB_URI environment variable and try again.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : adminExists ? (
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-3">
            <QspireLogo />
            <div className="flex items-center gap-2 pt-2">
              <ShieldAlert className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              <CardTitle>Admin User Already Exists</CardTitle>
            </div>
            <CardDescription>
              An administrator account has already been configured for this website. Initial setup is locked.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild className="w-full sm:w-auto">
              <Link href="/admin/login">Go to Admin Sign In</Link>
            </Button>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/">Back to Home</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <SetupForm />
      )}
    </div>
  );
}
