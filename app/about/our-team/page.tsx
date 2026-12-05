import type { Metadata } from "next";
import { getLeadershipMembers } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Team",
  description:
    "Meet the dedicated professionals supporting QSpire Techno's training, placement, HR, and technology initiatives.",
  path: "/about/our-team",
});

export const dynamic = "force-dynamic";

export default async function AboutOurTeamPage() {
  const leadershipMembers = await getLeadershipMembers();
  const teamMembers = leadershipMembers.filter((m) => m.category === "team");

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Our Team
        </h2>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          Dedicated professionals supporting our training, placement, HR and technology initiatives.
        </p>
      </div>

      {teamMembers.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="text-base text-[var(--muted-foreground)]">
            Team profiles can be added and managed from the Admin CMS under Directors &amp; Team.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {teamMembers.map((member) => {
            const portraitSrc = member.imageKey
              ? `/api/media/${encodeURIComponent(member.imageKey)}`
              : member.imageUrl;
            return (
              <Card key={member.id} className="h-full overflow-hidden">
                <div className="p-5 pb-0">
                  {portraitSrc ? (
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={portraitSrc}
                        alt={member.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <ImagePlaceholder
                      label={member.name}
                      hint="4:5 Portrait"
                      aspectRatio="4/5"
                      variant="portrait"
                    />
                  )}
                </div>
                <CardHeader>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                    {member.role}
                  </span>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription className="pt-1 leading-relaxed">
                    {member.bio}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
