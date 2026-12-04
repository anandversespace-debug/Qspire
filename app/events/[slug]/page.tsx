import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getBlogPostBySlug, getSiteSettings } from "@/lib/cms/store";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { generateOpenGraph, generateTwitterCard } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const eventItem = await getBlogPostBySlug(slug);
  if (!eventItem || !eventItem.published) {
    return { title: "Event Not Found", robots: { index: false, follow: false } };
  }

  const path = `/events/${eventItem.slug}`;
  const ogImage = `/events/${eventItem.slug}/opengraph-image`;
  const description = eventItem.excerpt.slice(0, 160);

  return {
    title: eventItem.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...generateOpenGraph(eventItem.title, description, path, ogImage, "article"),
      publishedTime: eventItem.publishedAt,
      modifiedTime: eventItem.updatedAt,
      authors: [eventItem.author],
    },
    twitter: generateTwitterCard(eventItem.title, description, ogImage),
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [eventItem, settings] = await Promise.all([
    getBlogPostBySlug(slug),
    getSiteSettings(),
  ]);

  if (!eventItem || !eventItem.published) {
    notFound();
  }

  const paragraphs = eventItem.content.split(/\n\n+/).filter(Boolean);

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: eventItem.title,
    description: eventItem.excerpt,
    startDate: eventItem.publishedAt,
    organizer: {
      "@type": "Organization",
      name: settings.companyName,
      url: settings.url,
    },
    url: `${settings.url}/events/${eventItem.slug}`,
  };

  return (
    <article className="site-section bg-[var(--background)]">
      <JsonLd data={eventSchema} />
      <div className="site-container max-w-[760px] space-y-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Events", href: "/events" },
            { label: eventItem.title, href: `/events/${eventItem.slug}` },
          ]}
        />

        <header className="space-y-4 border-b border-[var(--border)] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{eventItem.category}</Badge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted-foreground)]">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {eventItem.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted-foreground)]">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              {eventItem.author}
            </span>
          </div>
          <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--foreground)] sm:text-[44px]">
            {eventItem.title}
          </h1>
          <p className="text-lg text-[var(--muted-foreground)]">{eventItem.excerpt}</p>
        </header>

        <div className="space-y-5 text-base leading-[1.7] text-[var(--foreground)]">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="border-t border-[var(--border)] pt-8">
          <Button asChild variant="secondary">
            <Link href="/events" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all events</span>
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
