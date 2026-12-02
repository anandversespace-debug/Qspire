import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_CONTENT } from "@/lib/content/about";
import { getLeadershipMembers, getPageContent } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Qspire Techno Solutions Pvt. Ltd., our vision, mission, values and leadership team.",
  path: "/about",
});

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [cmsContent, leadershipMembers] = await Promise.all([
    getPageContent(),
    getLeadershipMembers(),
  ]);

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb items={ABOUT_CONTENT.breadcrumb} />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {ABOUT_CONTENT.hero.eyebrow}
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              {ABOUT_CONTENT.hero.heading}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {ABOUT_CONTENT.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-16">
          <Reveal>
            <SectionHeading
              index={ABOUT_CONTENT.whoWeAre.index}
              heading={ABOUT_CONTENT.whoWeAre.heading}
              description={cmsContent.aboutWhoWeAre}
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="h-full bg-[var(--surface)]">
                <CardHeader>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                    Vision
                  </span>
                  <CardTitle>{ABOUT_CONTENT.visionMission.vision.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base text-[var(--muted-foreground)]">
                    {cmsContent.aboutVision}
                  </p>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.08}>
              <Card className="h-full bg-[var(--surface)]">
                <CardHeader>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                    Mission
                  </span>
                  <CardTitle>{ABOUT_CONTENT.visionMission.mission.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base text-[var(--muted-foreground)]">
                    {cmsContent.aboutMission}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container space-y-10">
          <SectionHeading
            index={ABOUT_CONTENT.leadership.index}
            heading={ABOUT_CONTENT.leadership.heading}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {leadershipMembers.map((director, idx) => {
              const portraitSrc = director.imageKey
                ? `/api/media/${encodeURIComponent(director.imageKey)}`
                : director.imageUrl;
              return (
                <Reveal key={director.id} delay={idx * 0.08}>
                  <Card className="h-full overflow-hidden">
                    <div className="grid gap-6 p-5 lg:grid-cols-12 sm:p-6 lg:p-7">
                      <div className="lg:col-span-5">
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
                      <div className="flex flex-col justify-center space-y-2 lg:col-span-7">
                        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                          {director.role}
                        </span>
                        <CardTitle>{director.name}</CardTitle>
                        <CardDescription className="pt-1">{director.bio}</CardDescription>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-8">
          <SectionHeading
            index={ABOUT_CONTENT.values.index}
            heading={ABOUT_CONTENT.values.heading}
            description={ABOUT_CONTENT.values.description}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.values.items.map((value, idx) => (
              <li
                key={value}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <span className="font-mono text-xs text-[var(--brand-accent-text)]">
                  0{idx + 1}
                </span>
                <p className="mt-2 font-semibold text-[var(--foreground)]">{value}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="brand-dark site-section">
        <div className="site-container flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[720px] space-y-3">
            <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-white sm:text-[40px]">
              {ABOUT_CONTENT.workWithUs.heading}
            </h2>
            <p className="text-base text-white/80">
              {ABOUT_CONTENT.workWithUs.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="accent">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button asChild variant="darkOutline">
              <Link href="/careers">Careers</Link>
            </Button>
            <Button asChild variant="darkOutline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
