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
    `- [Events](${baseUrl}/events): Workshops, career drives, training sessions and community events.`,
    `- [Resources & FAQs](${baseUrl}/resources): Learning and career insights, events notice, and frequently asked questions.`,
    `- [Careers](${baseUrl}/careers): Work with Qspire and submit career applications.`,
    `- [Contact](${baseUrl}/contact): Contact details and service enquiry form.`,
    "",
    "## Service Verticals",
    `- [Trainings](${baseUrl}/services/trainings): Engineering and Sciences learning tracks, structured courses, on-job training, skill-based courses, and apprenticeships.`,
    `- [Placements](${baseUrl}/services/placements): IT Jobs and Non-IT Jobs career preparation, career guidance, placement abroad, candidate registration, and employer enquiries (employment is not guaranteed).`,
    `- [HR Services](${baseUrl}/services/hr-services): Recruitment, Staffing, and Payroll.`,
    `- [Product Development](${baseUrl}/services/product-development): Web Applications, Websites, Mobile Apps, Custom Software, and Maintenance.`,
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
    lines.push("## Published Events");
    for (const post of posts) {
      lines.push(
        `- [${post.title}](${baseUrl}/events/${post.slug}) (${post.category}, ${post.publishedAt}): ${post.excerpt}`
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
