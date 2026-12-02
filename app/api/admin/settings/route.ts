import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSiteSettings, saveSiteSettings } from "@/lib/cms/store";
import {
  ApiError,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const settingsSchema = z.object({
  companyName: z.string().trim().min(2),
  shortName: z.string().trim().min(1),
  tagline: z.string().trim().min(2),
  footerTagline: z.string().trim().min(2),
  copyright: z.string().trim().min(2),
  url: z.string().trim().url(),
  email: z.string().trim().email(),
  phone: z.string().trim().min(5),
  phoneHref: z.string().trim().min(5),
  address: z.string().trim().min(5),
});

export async function GET() {
  try {
    await requireApiRole("admin");
    const settings = await getSiteSettings();
    return NextResponse.json({ ok: true, settings });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/settings");
  }
}

export async function PUT(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check all site settings fields.",
        parsed.error.flatten().fieldErrors
      );
    }
    const saved = await saveSiteSettings(parsed.data);
    revalidatePath("/", "layout");
    revalidatePath("/contact");
    return NextResponse.json({ ok: true, settings: saved });
  } catch (err) {
    return handleApiError(err, "PUT /api/admin/settings");
  }
}
