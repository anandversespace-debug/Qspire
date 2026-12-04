import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createBlogPost,
  deleteBlogPost,
  getBlogPostBySlug,
  getBlogPosts,
  updateBlogPost,
  type BlogPost,
} from "@/lib/cms/store";
import {
  ApiError,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const eventSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  title: z.string().trim().min(3),
  category: z.enum([
    "Product Development",
    "Trainings",
    "Placements",
    "HR Services",
    "Company",
  ]),
  author: z.string().trim().min(2),
  excerpt: z.string().trim().min(10),
  content: z.string().trim().min(20),
  published: z.boolean(),
  publishedAt: z.string().trim().min(4),
});

export async function GET() {
  try {
    await requireApiRole("any");
    const events = await getBlogPosts(false);
    return NextResponse.json({ ok: true, events });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/events");
  }
}

export async function POST(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("any");
    const body = await parseJsonBody(request);
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check all event fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const existing = await getBlogPostBySlug(parsed.data.slug);
    if (existing) {
      throw new ApiError(409, "An event with this slug already exists.");
    }

    const now = new Date().toISOString().slice(0, 10);
    const newEvent: BlogPost = {
      id: `event-${crypto.randomUUID().slice(0, 8)}`,
      slug: parsed.data.slug,
      title: parsed.data.title,
      category: parsed.data.category,
      author: parsed.data.author,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      published: parsed.data.published,
      publishedAt: parsed.data.publishedAt || now,
      updatedAt: now,
    };

    await createBlogPost(newEvent);
    revalidatePath("/events");
    revalidatePath(`/events/${newEvent.slug}`);
    return NextResponse.json({ ok: true, event: newEvent }, { status: 201 });
  } catch (err) {
    return handleApiError(err, "POST /api/admin/events");
  }
}

export async function PUT(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("any");
    const body = await parseJsonBody(request);
    const parsed = eventSchema.extend({ id: z.string().min(1) }).safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check all event fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const events = await getBlogPosts(false);
    const current = events.find((p) => p.id === parsed.data.id);
    if (!current) {
      throw new ApiError(404, "Event not found.");
    }

    if (events.some((p) => p.slug === parsed.data.slug && p.id !== parsed.data.id)) {
      throw new ApiError(409, "Another event already uses this slug.");
    }

    const updated: BlogPost = {
      ...current,
      ...parsed.data,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    await updateBlogPost(updated);
    revalidatePath("/events");
    revalidatePath(`/events/${updated.slug}`);
    return NextResponse.json({ ok: true, event: updated });
  } catch (err) {
    return handleApiError(err, "PUT /api/admin/events");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("any");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing event id.");
    }
    const deleted = await deleteBlogPost(id);
    if (!deleted) {
      throw new ApiError(404, "Event not found.");
    }
    revalidatePath("/events");
    revalidatePath(`/events/${deleted.slug}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/events");
  }
}
