import { NextResponse } from "next/server";
import {
  getBlogPosts,
  getLeadershipMembers,
  getSiteSettings,
} from "@/lib/cms/store";
import { TRAININGS_CONTENT } from "@/lib/content/services";

export const dynamic = "force-dynamic";

export async function GET() {
  const [settings, posts, leadership] = await Promise.all([
    getSiteSettings(),
    getBlogPosts(true),
    getLeadershipMembers(),
  ]);

  const baseUrl = settings.url.replace(/\/+$/, "");

  const lines: string[] = [
    `# ${settings.companyName}`,
    "",
    `> ${settings.footerTagline} (${settings.tagline})`,
    "",
    "Qspire Techno Solutions Pvt. Ltd. is a corporate technology, training, placement support, and HR services organization based in Tirupati, Andhra Pradesh, India. This website is a corporate portfolio and enquiry platform (not an LMS, job marketplace, or e-commerce store, and does not offer study abroad or visa services).",
    "",
    "## Core Pages",
    `- [Home](${baseUrl}/): Company overview, service verticals, featured courses, leadership, and consultation enquiry.`,
    `- [About Us](${baseUrl}/about): Vision, mission, values, and leadership team.`,
    `- [Services](${baseUrl}/services): Overview of all four service verticals.`,
    `- [Blog](${baseUrl}/blog): Practical articles across technology, trainings, placements, and HR.`,
    `- [Resources & FAQs](${baseUrl}/resources): Learning and career insights, events notice, and frequently asked questions.`,
    `- [Careers](${baseUrl}/careers): Work with Qspire and submit career applications.`,
    `- [Contact](${baseUrl}/contact): Contact details and service enquiry form.`,
    "",
    "## Service Verticals",
    `- [Product Development](${baseUrl}/services/product-development): Web Applications, Websites, Mobile Apps, Custom Software, and Maintenance.`,
    `- [Trainings](${baseUrl}/services/trainings): Engineering and Sciences learning tracks, structured courses, internships, and guided projects.`,
    `- [Placements](${baseUrl}/services/placements): IT and Non-IT career preparation, candidate registration, and employer enquiries (employment is not guaranteed).`,
    `- [HR Services](${baseUrl}/services/hr-services): Recruitment, Staffing, and HR Consulting.`,
    "",
    "## Documented Training Courses (Listed 3–4 Months, Subject to Confirmation)",
    ...TRAININGS_CONTENT.courses.map(
      (c) => `- ${c.title} (${c.duration}): ${c.summary}`
    ),
    "",
    "## Leadership",
    ...leadership.map((m) => `- ${m.name} — ${m.role}: ${m.bio}`),
    "",
  ];

  if (posts.length > 0) {
    lines.push("## Published Blog Articles");
    for (const post of posts) {
      lines.push(
        `- [${post.title}](${baseUrl}/blog/${post.slug}) (${post.category}, ${post.publishedAt}): ${post.excerpt}`
      );
    }
    lines.push("");
  }

  lines.push(
    "## Legal & Policy Pages",
    `- [Privacy Policy](${baseUrl}/privacy-policy)`,
    `- [Terms and Conditions](${baseUrl}/terms)`,
    `- [Refund Policy](${baseUrl}/refund-policy)`,
    `- [Cookie Policy](${baseUrl}/cookie-policy)`,
    "",
    "## Contact",
    `- Email: ${settings.email}`,
    `- Phone: ${settings.phone}`,
    `- Address: ${settings.address}`
  );

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
