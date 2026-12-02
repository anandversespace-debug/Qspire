import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <section className="site-section bg-[var(--background)]">
      <div className="site-container max-w-[640px] space-y-6 text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
          404 · Page Not Found
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          The page you are looking for could not be found
        </h1>
        <p className="text-base text-[var(--muted-foreground)]">
          The link may be outdated or the page may have moved. Explore our services or return to the home page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Back to Home</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
