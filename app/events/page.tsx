import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { getBlogPosts } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Events",
  description:
    "Workshops, career drives, training sessions and community events from Qspire Techno Solutions across Trainings, Placements, HR Services and Product Development.",
  path: "/events",
});

export default async function EventsIndexPage() {
  const events = await getBlogPosts(true);

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Events", href: "/events" },
            ]}
          />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              Events &amp; Updates
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              Workshops, placement drives and upcoming events
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              Explore announcements, workshops, hiring drives and sessions across our training,
              placement, HR and product development initiatives.
            </p>
          </div>
        </div>
      </section>

      <section className="site-section bg-[var(--background)]">
        <div className="site-container">
          {events.length === 0 ? (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
              <p className="text-base text-[var(--muted-foreground)]">
                No events have been published yet. Check back soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map((eventItem) => (
                <Link key={eventItem.id} href={`/events/${eventItem.slug}`} className="group block">
                  <Card interactive className="flex h-full flex-col justify-between">
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <Badge>{eventItem.category}</Badge>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted-foreground)]">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {eventItem.publishedAt}
                        </span>
                      </div>
                      <CardTitle className="group-hover:text-[var(--primary)]">
                        {eventItem.title}
                      </CardTitle>
                      <CardDescription className="pt-1">{eventItem.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[var(--muted-foreground)]">
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        {eventItem.author}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--primary)]">
                        View event
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
