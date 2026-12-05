import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RESOURCES_CONTENT } from "@/lib/content/pages";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildPageMetadata({
  title: "Resources",
  description:
    "Learning and career insights, events information and frequently asked questions at Qspire Techno Solutions.",
  path: "/resources",
});

export default function ResourcesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: RESOURCES_CONTENT.faqs.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb items={RESOURCES_CONTENT.breadcrumb} />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {RESOURCES_CONTENT.hero.eyebrow}
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              {RESOURCES_CONTENT.hero.heading}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {RESOURCES_CONTENT.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--background)]">
        <div className="site-container space-y-10">
          <SectionHeading index="01" heading={RESOURCES_CONTENT.articleTopics.heading} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCES_CONTENT.articleTopics.items.map((topic) => (
              <Link key={topic.title} href={topic.href} className="group block">
                <Card interactive className="h-full">
                  <CardHeader>
                    <div className="mb-2">
                      <Badge>{topic.category}</Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-[var(--primary)]">
                      {topic.title}
                    </CardTitle>
                    <CardDescription className="pt-2 inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]">
                      <span>Explore {topic.category}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container max-w-[780px] space-y-4">
          <SectionHeading
            index="02"
            heading={RESOURCES_CONTENT.events.heading}
            description={RESOURCES_CONTENT.events.description}
          />
        </div>
      </section>

      <section id="faqs" className="site-section bg-[var(--background)] scroll-mt-20">
        <div className="site-container max-w-[820px] space-y-8">
          <SectionHeading index="03" heading={RESOURCES_CONTENT.faqs.heading} />
          <FaqAccordion items={RESOURCES_CONTENT.faqs.items} />
        </div>
      </section>
    </>
  );
}
