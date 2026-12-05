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
import { AboutMobileNavigation, AboutSidebar } from "@/components/about/AboutSidebar";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Qspire Techno Solutions Pvt. Ltd., who we are, our directors, our team, vision and mission.",
  path: "/about",
});

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [cmsContent, leadershipMembers] = await Promise.all([
    getPageContent(),
    getLeadershipMembers(),
  ]);

  const directors = leadershipMembers.filter(
    (m) => !m.category || m.category === "director"
  );
  const teamMembers = leadershipMembers.filter((m) => m.category === "team");

  return (
    <div className="bg-[var(--background)]">
      {/* 1. Hero */}
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-10 sm:py-12 lg:py-14">
          <Breadcrumb items={ABOUT_CONTENT.breadcrumb} />
          <div className="max-w-[820px] space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {cmsContent.aboutHeroEyebrow}
            </p>
            <h1 className="text-[32px] font-semibold leading-[1.14] tracking-[-0.04em] text-[var(--foreground)] sm:text-[42px] lg:text-[48px]">
              {cmsContent.aboutHeroHeading}
            </h1>
            <p className="text-base leading-[1.7] text-[var(--muted-foreground)] sm:text-lg">
              {cmsContent.aboutHeroDescription}
            </p>
          </div>
        </div>
      </header>

      {/* Two-Column Left Index Layout */}
      <div className="site-container py-8 sm:py-10 lg:py-12">
        <AboutMobileNavigation />

        <div className="lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16">
          <AboutSidebar />

          <div className="min-w-0 space-y-14">
            {/* 2. Who We Are */}
            <section
              id="who-we-are"
              className="scroll-mt-44 border-b border-[var(--border)] pb-12"
            >
              <Reveal>
                <SectionHeading
                  index="01"
                  heading={ABOUT_CONTENT.whoWeAre.heading}
                  description={cmsContent.aboutWhoWeAre}
                />
              </Reveal>
            </section>

            {/* 3. Directors */}
            <section
              id="directors"
              className="scroll-mt-44 space-y-8 border-b border-[var(--border)] pb-12"
            >
              <SectionHeading index="02" heading="Directors" />
              <div className="grid gap-6 md:grid-cols-2">
                {directors.map((director, idx) => {
                  const portraitSrc = director.imageKey
                    ? `/api/media/${encodeURIComponent(director.imageKey)}`
                    : director.imageUrl;
                  return (
                    <Reveal key={director.id} delay={idx * 0.08}>
                      <Card className="h-full overflow-hidden">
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
                    </Reveal>
                  );
                })}
              </div>
            </section>

            {/* 4. Our Team */}
            <section
              id="our-team"
              className="scroll-mt-44 space-y-8 border-b border-[var(--border)] pb-12"
            >
              <SectionHeading
                index="03"
                heading="Our Team"
                description="Dedicated professionals supporting our training, placement, HR and technology initiatives."
              />
              {teamMembers.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                  <p className="text-base text-[var(--muted-foreground)]">
                    Team profiles can be added and managed from the Admin CMS under Directors &amp; Team.
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {teamMembers.map((member, idx) => {
                    const portraitSrc = member.imageKey
                      ? `/api/media/${encodeURIComponent(member.imageKey)}`
                      : member.imageUrl;
                    return (
                      <Reveal key={member.id} delay={idx * 0.06}>
                        <Card className="h-full overflow-hidden">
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
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 5. Vision & Mission */}
            <section
              id="vision-mission"
              className="scroll-mt-44 space-y-8 border-b border-[var(--border)] pb-12"
            >
              <SectionHeading index="04" heading={ABOUT_CONTENT.visionMission.heading} />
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
                      <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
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
                      <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
                        {cmsContent.aboutMission}
                      </p>
                    </CardContent>
                  </Card>
                </Reveal>
              </div>
            </section>

            {/* 6. CTA */}
            <section
              id="work-with-us"
              className="brand-dark scroll-mt-44 rounded-2xl p-8 sm:p-10"
            >
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-[540px] space-y-3">
                  <h2 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:text-[34px]">
                    {cmsContent.aboutCtaHeading}
                  </h2>
                  <p className="text-base text-white/80">
                    {cmsContent.aboutCtaDescription}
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
          </div>
        </div>
      </div>
    </div>
  );
}
