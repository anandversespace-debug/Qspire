import type { Metadata } from "next";
import { TRAININGS_CONTENT } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Skill Based Courses",
  description:
    "Focused, job-relevant training modules designed to build practical competence in high-demand tools and industry practices.",
  path: "/services/trainings/skill-based-courses",
});

export default function SkillBasedCoursesPage() {
  const item = TRAININGS_CONTENT.practical[1];

  return (
    <ServiceDetailView
      title={item.title}
      description={item.description}
      extendedDescription={item.extendedDescription}
      imageSrc="/services/trainings/skill-based-courses.png"
      imageAlt="QSpire Techno Skill Based Courses"
      highlights={item.highlights}
      whoItIsFor={item.whoItIsFor}
      engagementNote={item.engagementNote}
      ctas={[
        {
          label: "Enquire About Skill Based Courses",
          href: "/services/trainings/register?course=Skill%20Based%20Courses",
        },
        {
          label: "Browse Documented Courses",
          href: "/services/trainings/courses",
          variant: "secondary",
        },
      ]}
    />
  );
}
