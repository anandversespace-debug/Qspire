"use client";

import * as React from "react";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrainingInterestForm } from "@/components/forms/TrainingInterestForm";

export function TrainingsCoursesAndForm() {
  const [selectedCourse, setSelectedCourse] = React.useState<string>(
    TRAININGS_CONTENT.courses[0].title
  );

  function handleSelectCourse(courseTitle: string) {
    setSelectedCourse(courseTitle);
    const el = document.getElementById("register-interest");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <section id="courses" className="site-section border-b border-[var(--border)] bg-[var(--surface)] scroll-mt-20">
        <div className="site-container space-y-10">
          <SectionHeading
            index="02"
            heading="Courses"
            description={TRAININGS_CONTENT.coursesNote}
          />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {TRAININGS_CONTENT.courses.map((course) => (
              <Card key={course.title} interactive className="flex flex-col justify-between">
                <CardHeader>
                  <div className="mb-2">
                    <Badge variant="accent">{course.duration}</Badge>
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription className="text-sm pt-1">{course.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => handleSelectCourse(course.title)}
                  >
                    {course.ctaLabel}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="register-interest"
        className="site-section bg-[var(--surface)] scroll-mt-20"
      >
        <div className="site-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeading
              index="06"
              heading={TRAININGS_CONTENT.enquiry.heading}
              description={TRAININGS_CONTENT.enquiry.description}
            />
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:col-span-7">
            <TrainingInterestForm
              submitLabel={TRAININGS_CONTENT.enquiry.buttonLabel}
              selectedCourse={selectedCourse}
            />
          </div>
        </div>
      </section>
    </>
  );
}
