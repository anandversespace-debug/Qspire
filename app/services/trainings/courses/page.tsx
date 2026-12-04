import type { Metadata } from "next";
import Link from "next/link";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = buildPageMetadata({
  title: "Training Courses",
  description:
    "Explore eight structured three-to-four-month courses across Engineering, Sciences, Cloud, Data Science, BIM, VLSI and Healthcare at Qspire.",
  path: "/services/trainings/courses",
});

export default function TrainingsCoursesPage() {
  return (
    <div className="space-y-8">
      <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
        {TRAININGS_CONTENT.coursesNote}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {TRAININGS_CONTENT.courses.map((course) => (
          <Card key={course.title} interactive className="flex flex-col justify-between">
            <CardHeader>
              <div className="mb-2">
                <Badge variant="accent">{course.duration}</Badge>
              </div>
              <CardTitle className="text-lg">{course.title}</CardTitle>
              <CardDescription className="pt-1 text-sm">{course.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm" className="w-full">
                <Link
                  href={`/services/trainings/register?course=${encodeURIComponent(course.title)}`}
                >
                  {course.ctaLabel}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
