import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Sciences Trainings",
  description:
    "Explore data science, clinical research and healthcare management learning paths at Qspire.",
  path: "/services/trainings/sciences",
});

const SCIENCES_COURSES = TRAININGS_CONTENT.courses.filter((c) =>
  [
    "Data Science",
    "Medical Terminology and Clinical Research",
    "Healthcare Management",
  ].includes(c.title)
);

export default function TrainingsSciencesPage() {
  const track = TRAININGS_CONTENT.tracks[1];

  return (
    <div className="space-y-10">
      <ServiceDetailView
        title={`${track.title} Track`}
        description={track.description}
        extendedDescription={track.extendedDescription}
        imageSrc="/services/trainings/sciences.png"
        imageAlt="QSpire Techno Sciences Trainings"
        highlightsTitle="Key Learning Outcomes"
        highlights={track.highlights}
        whoItIsFor={track.whoItIsFor}
        ctas={[
          { label: "Register Your Interest", href: "/services/trainings/register" },
          { label: "View All Courses", href: "/services/trainings/courses", variant: "secondary" },
        ]}
      />

      <section className="space-y-4 border-t border-[var(--border)] pt-8">
        <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
          Related Sciences Courses
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {SCIENCES_COURSES.map((course) => (
            <Card key={course.title} className="bg-[var(--surface)]">
              <CardHeader>
                <div className="mb-1">
                  <Badge variant="accent">{course.duration}</Badge>
                </div>
                <CardTitle className="text-lg">{course.title}</CardTitle>
                <CardDescription className="pt-1">{course.summary}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
