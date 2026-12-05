import { NextResponse } from "next/server";
import { getOpenings } from "@/lib/cms/store";
import { handleApiError } from "@/lib/api/errors";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const department = searchParams.get("department")?.trim().toLowerCase();

    const openings = await getOpenings(true);
    const filtered = department
      ? openings.filter((o) => o.department.toLowerCase() === department)
      : openings;

    return NextResponse.json({
      ok: true,
      count: filtered.length,
      data: filtered,
    });
  } catch (err) {
    return handleApiError(err, "GET /api/v1/openings");
  }
}
