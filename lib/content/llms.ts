import {
  getBlogPosts,
  getLeadershipMembers,
  getSiteSettings,
} from "@/lib/cms/store";
import { RESOURCES_CONTENT } from "@/lib/content/pages";
import { SERVICE_NAVIGATION_CONFIG } from "@/lib/content/service-navigation";
import { TRAININGS_CONTENT } from "@/lib/content/services";

async function loadLlmsContext() {
  const [settings, posts, leadership] = await Promise.all([
    getSiteSettings(),
    getBlogPosts(true),
    getLeadershipMembers(),
  ]);

  const baseUrl = settings.url.replace(/\/+$/, "");
  return { settings, posts, leadership, baseUrl };
}

function buildCoreHeader(
  companyName: string,
  footerTagline: string,
  tagline: string,
  baseUrl: string
): string[] {
  return [
    `# ${companyName}`,
    "",
    `> ${footerTagline} (${tagline})`,
    "",
    "Qspire Techno Solutions Pvt. Ltd. is a corporate technology, training, placement support, and HR services organization based in Tirupati, Andhra Pradesh, India. This website is a corporate portfolio and enquiry platform (not an LMS, job marketplace, or e-commerce store, and does not offer study abroad or visa services).",
    "",
    "## Key Facts & Boundaries",
    `- Legal Entity: ${companyName}`,
    "- Location: Tirupati, Andhra Pradesh, India",
    "- Core Verticals: Product Development, Trainings, Placements, HR Services",
    "- Placement Policy: Career preparation and placement support only; employment is not guaranteed and depends on employer requirements and candidate performance.",
    "- Visa & Study Abroad Policy: Study abroad and visa services are not offered.",
    `- Full Knowledge Base: [llms-full.txt](${baseUrl}/llms-full.txt)`,
    "",
    "## Core Pages",
    `- [Home](${baseUrl}/): Company overview, service verticals, featured courses, leadership, and consultation enquiry.`,
    `- [About Us](${baseUrl}/about/who-we-are): Who we are, company overview, and value proposition.`,
    `- [Vision & Mission](${baseUrl}/about/vision-mission): Purpose, vision, mission, and core values.`,
    `- [Directors](${baseUrl}/about/directors): Board of directors and governance.`,
    `- [Our Team](${baseUrl}/about/our-team): Leadership and delivery team.`,
    `- [Services](${baseUrl}/services): Overview of all four service verticals.`,
    `- [Events](${baseUrl}/events): Workshops, career drives, training sessions, and community events.`,
    `- [Resources & FAQs](${baseUrl}/resources): Learning and career insights, events notice, and frequently asked questions.`,
    `- [Careers](${baseUrl}/careers): Work with Qspire and submit career applications.`,
    `- [Contact](${baseUrl}/contact): Contact details and service enquiry form.`,
    "",
  ];
}

export async function buildLlmsIndexMarkdown(): Promise<string> {
  const { settings, posts, leadership, baseUrl } = await loadLlmsContext();
  const lines = buildCoreHeader(
    settings.companyName,
    settings.footerTagline,
    settings.tagline,
    baseUrl
  );

  lines.push("## Service Verticals");
  for (const category of Object.values(SERVICE_NAVIGATION_CONFIG)) {
    lines.push(
      `- [${category.title}](${baseUrl}${category.overview.href}): ${category.overview.description}`
    );
    for (const group of category.groups) {
      for (const item of group.items) {
        lines.push(
          `  - [${item.label}](${baseUrl}${item.href}): ${item.description}`
        );
      }
    }
  }
  lines.push("");

  lines.push(
    "## Documented Training Courses (Listed 3–4 Months, Subject to Confirmation)",
    ...TRAININGS_CONTENT.courses.map(
      (c) => `- ${c.title} (${c.duration}): ${c.summary}`
    ),
    "",
    "## Leadership",
    ...leadership.map((m) => `- ${m.name} — ${m.role}: ${m.bio}`),
    ""
  );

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

  return lines.join("\n");
}

export async function buildLlmsFullMarkdown(): Promise<string> {
  const indexContent = await buildLlmsIndexMarkdown();
  const faqLines = [
    "",
    "## Frequently Asked Questions",
    ...RESOURCES_CONTENT.faqs.items.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
  ];

  return `${indexContent}\n${faqLines.join("\n")}`;
}
