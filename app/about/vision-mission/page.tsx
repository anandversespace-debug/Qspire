import type { Metadata } from "next";
import { ABOUT_CONTENT } from "@/lib/content/about";
import { getPageContent } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = buildPageMetadata({
  title: "Vision and Mission",
  description:
    "Explore QSpire Techno's vision and mission for connecting practical learning, technology, and meaningful career opportunities.",
  path: "/about/vision-mission",
});

export const dynamic = "force-dynamic";

export default async function AboutVisionMissionPage() {
  const cmsContent = await getPageContent();

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {ABOUT_CONTENT.visionMission.heading}
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-full bg-[var(--surface)]">
          <CardHeader>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              Vision
            </span>
            <CardTitle>{ABOUT_CONTENT.visionMission.vision.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
              {cmsContent.aboutVision}
            </p>
          </CardContent>
        </Card>

        <Card className="h-full bg-[var(--surface)]">
          <CardHeader>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              Mission
            </span>
            <CardTitle>{ABOUT_CONTENT.visionMission.mission.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
              {cmsContent.aboutMission}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
