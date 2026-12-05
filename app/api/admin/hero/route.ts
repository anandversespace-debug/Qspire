import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getHeroSlides, getPageContent, savePageContent } from "@/lib/cms/store";
import {
  ApiError,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const heroContentSchema = z.object({
  homeHeroEyebrow: z.string().trim().min(2, "Eyebrow must be at least 2 characters.").max(120),
  homeHeroHeading: z.string().trim().min(5, "Heading must be at least 5 characters.").max(200),
  homeHeroDescription: z.string().trim().min(10, "Description must be at least 10 characters.").max(600),
});

export async function GET() {
  try {
    await requireApiRole("admin");
    const [pageContent, slides] = await Promise.all([
      getPageContent(),
      getHeroSlides(),
    ]);
    return NextResponse.json({
      ok: true,
      content: {
        homeHeroEyebrow: pageContent.homeHeroEyebrow,
        homeHeroHeading: pageContent.homeHeroHeading,
        homeHeroDescription: pageContent.homeHeroDescription,
      },
      slides,
    });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/hero");
  }
}

export async function PUT(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = heroContentSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all hero content fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const current = await getPageContent();
    const updated = await savePageContent({
      ...current,
      homeHeroEyebrow: parsed.data.homeHeroEyebrow,
      homeHeroHeading: parsed.data.homeHeroHeading,
      homeHeroDescription: parsed.data.homeHeroDescription,
    });

    revalidatePath("/");
    return NextResponse.json({
      ok: true,
      content: {
        homeHeroEyebrow: updated.homeHeroEyebrow,
        homeHeroHeading: updated.homeHeroHeading,
        homeHeroDescription: updated.homeHeroDescription,
      },
    });
  } catch (err) {
    return handleApiError(err, "PUT /api/admin/hero");
  }
}
