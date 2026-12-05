import { NextResponse } from "next/server";
import { SERVICE_NAVIGATION_CONFIG } from "@/lib/content/service-navigation";
import {
  HR_SERVICES_CONTENT,
  PLACEMENTS_CONTENT,
  PRODUCT_DEVELOPMENT_CONTENT,
  TRAININGS_CONTENT,
} from "@/lib/content/services";
import { handleApiError } from "@/lib/api/errors";

export async function GET() {
  try {
    return NextResponse.json({
      ok: true,
      data: {
        navigation: SERVICE_NAVIGATION_CONFIG,
        categories: {
          trainings: TRAININGS_CONTENT,
          placements: PLACEMENTS_CONTENT,
          hrServices: HR_SERVICES_CONTENT,
          productDevelopment: PRODUCT_DEVELOPMENT_CONTENT,
        },
      },
    });
  } catch (err) {
    return handleApiError(err, "GET /api/v1/services");
  }
}
