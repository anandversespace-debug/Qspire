import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getPageContent, savePageContent } from "@/lib/cms/store";
import {
  ApiError,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const pageContentSchema = z.object({
  homeHeroEyebrow: z.string().trim().min(2),
  homeHeroHeading: z.string().trim().min(5),
  homeHeroDescription: z.string().trim().min(10),
  aboutHeroEyebrow: z.string().trim().min(2),
  aboutHeroHeading: z.string().trim().min(5),
  aboutHeroDescription: z.string().trim().min(10),
  aboutWhoWeAre: z.string().trim().min(10),
  aboutVision: z.string().trim().min(10),
  aboutMission: z.string().trim().min(10),
  aboutCtaHeading: z.string().trim().min(3),
  aboutCtaDescription: z.string().trim().min(10),
  careersOpeningsNotice: z.string().trim().min(5),
});

export async function GET() {
  try {
    await requireApiRole("admin");
    const content = await getPageContent();
    return NextResponse.json({ ok: true, content });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/pages");
  }
}

export async function PUT(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = pageContentSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check all page content fields.",
        parsed.error.flatten().fieldErrors
      );
    }
    const saved = await savePageContent(parsed.data);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/about/who-we-are");
    revalidatePath("/about/vision-mission");
    revalidatePath("/careers");
    return NextResponse.json({ ok: true, content: saved });
  } catch (err) {
    return handleApiError(err, "PUT /api/admin/pages");
  }
}
