import type { Metadata } from "next";
import { getLeadershipMembers } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = buildPageMetadata({
  title: "Directors",
  description:
    "Meet the directors guiding QSpire Techno across industry, technology, and education.",
  path: "/about/directors",
});

export const dynamic = "force-dynamic";

export default async function AboutDirectorsPage() {
  const leadershipMembers = await getLeadershipMembers();
  const directors = leadershipMembers.filter(
    (m) => !m.category || m.category === "director"
  );

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        Directors
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {directors.map((director) => {
          const portraitSrc = director.imageKey
            ? `/api/media/${encodeURIComponent(director.imageKey)}`
            : director.imageUrl;
          return (
            <Card key={director.id} className="h-full overflow-hidden">
              <div className="grid gap-5 p-5 sm:p-6">
                <div className="max-w-[240px]">
                  {portraitSrc ? (
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={portraitSrc}
                        alt={director.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <ImagePlaceholder
                      label={director.name}
                      hint="4:5 Portrait"
                      aspectRatio="4/5"
                      variant="portrait"
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                    {director.role}
                  </span>
                  <CardTitle>{director.name}</CardTitle>
                  <CardDescription className="pt-1 leading-relaxed">
                    {director.bio}
                  </CardDescription>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
