import { NextResponse } from "next/server";
import { getSiteSettings } from "@/lib/cms/store";
import {
  ABOUT_DROPDOWN,
  FOOTER_QUICK_LINKS,
  FOOTER_SUPPORT_LINKS,
  MAIN_NAV,
  SERVICES_DROPDOWN,
} from "@/lib/content/site";
import { handleApiError } from "@/lib/api/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const settings = await getSiteSettings();
    return NextResponse.json({
      ok: true,
      data: {
        settings,
        navigation: {
          main: MAIN_NAV,
          about: ABOUT_DROPDOWN,
          services: SERVICES_DROPDOWN,
          footerQuickLinks: FOOTER_QUICK_LINKS,
          footerSupportLinks: FOOTER_SUPPORT_LINKS,
        },
      },
    });
  } catch (err) {
    return handleApiError(err, "GET /api/v1/site");
  }
}
