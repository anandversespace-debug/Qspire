import { NextResponse } from "next/server";
import { getLeadershipMembers, getPageContent } from "@/lib/cms/store";
import { ABOUT_CONTENT } from "@/lib/content/about";
import { handleApiError } from "@/lib/api/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [pageContent, leadership] = await Promise.all([
      getPageContent(),
      getLeadershipMembers(),
    ]);

    const formatMember = (m: (typeof leadership)[number]) => ({
      id: m.id,
      name: m.name,
      role: m.role,
      bio: m.bio,
      order: m.order,
      imageUrl: m.imageKey
        ? `/api/media/${encodeURIComponent(m.imageKey)}`
        : m.imageUrl,
    });

    return NextResponse.json({
      ok: true,
      data: {
        whoWeAre: pageContent.aboutWhoWeAre,
        vision: pageContent.aboutVision,
        mission: pageContent.aboutMission,
        values: ABOUT_CONTENT.values,
        directors: leadership
          .filter((m) => !m.category || m.category === "director")
          .map(formatMember),
        team: leadership
          .filter((m) => m.category === "team")
          .map(formatMember),
      },
    });
  } catch (err) {
    return handleApiError(err, "GET /api/v1/about");
  }
}
