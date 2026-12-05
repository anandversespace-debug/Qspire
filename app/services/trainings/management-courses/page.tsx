import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Management Courses",
  description:
    "Explore practical management courses covering healthcare management, construction planning and project coordination at QSpire Techno.",
  path: "/services/trainings/management-courses",
});

const MANAGEMENT_COURSES = TRAININGS_CONTENT.courses.filter((c) =>
  ["Healthcare Management", "Construction Management"].includes(c.title)
);

export default function TrainingsManagementCoursesPage() {
  const track = TRAININGS_CONTENT.tracks[2];

  return (
    <div className="space-y-10">
      <ServiceDetailView
        title={track.title}
        description={track.description}
        extendedDescription={track.extendedDescription}
        imageSrc="/services/trainings/management.png"
        imageAlt="QSpire Techno Management Courses"
        highlightsTitle="Key Learning Outcomes"
        highlights={track.highlights}
        whoItIsFor={track.whoItIsFor}
        ctas={[
          {
            label: "Register Your Interest",
            href: "/services/trainings/register?course=Management%20Courses",
          },
        ]}
      />

      <section className="space-y-4 border-t border-[var(--border)] pt-8">
        <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
          Related Management Courses
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {MANAGEMENT_COURSES.map((course) => (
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
