import { NextResponse } from "next/server";
import { getHeroSlides, getPageContent } from "@/lib/cms/store";
import { handleApiError } from "@/lib/api/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [pageContent, slides] = await Promise.all([
      getPageContent(),
      getHeroSlides(),
    ]);

    return NextResponse.json({
      ok: true,
      data: {
        content: {
          eyebrow: pageContent.homeHeroEyebrow,
          heading: pageContent.homeHeroHeading,
          description: pageContent.homeHeroDescription,
        },
        slides: slides.map((s) => ({
          id: s.id,
          caption: s.caption,
          alt: s.alt,
          order: s.order,
          imageUrl: s.imageKey
            ? `/api/media/${encodeURIComponent(s.imageKey)}`
            : s.imageUrl,
        })),
      },
    });
  } catch (err) {
    return handleApiError(err, "GET /api/v1/hero");
  }
}
