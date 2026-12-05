import { NextResponse } from "next/server";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/cms/store";
import { ApiError, handleApiError } from "@/lib/api/errors";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim();

    if (slug) {
      const eventItem = await getBlogPostBySlug(slug);
      if (!eventItem || !eventItem.published) {
        throw new ApiError(404, "Event not found.");
      }
      return NextResponse.json({ ok: true, data: eventItem });
    }

    const events = await getBlogPosts(true);
    return NextResponse.json({ ok: true, count: events.length, data: events });
  } catch (err) {
    return handleApiError(err, "GET /api/v1/events");
  }
}
