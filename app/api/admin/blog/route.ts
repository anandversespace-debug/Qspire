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

const blogPostSchema = z.object({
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
    const posts = await getBlogPosts(false);
    return NextResponse.json({ ok: true, posts });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/blog");
  }
}

export async function POST(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("any");
    const body = await parseJsonBody(request);
    const parsed = blogPostSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check all blog post fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const existing = await getBlogPostBySlug(parsed.data.slug);
    if (existing) {
      throw new ApiError(409, "A blog post with this slug already exists.");
    }

    const now = new Date().toISOString().slice(0, 10);
    const newPost: BlogPost = {
      id: `post-${crypto.randomUUID().slice(0, 8)}`,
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

    await createBlogPost(newPost);
    revalidatePath("/blog");
    revalidatePath(`/blog/${newPost.slug}`);
    return NextResponse.json({ ok: true, post: newPost }, { status: 201 });
  } catch (err) {
    return handleApiError(err, "POST /api/admin/blog");
  }
}

export async function PUT(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("any");
    const body = await parseJsonBody(request);
    const parsed = blogPostSchema.extend({ id: z.string().min(1) }).safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check all blog post fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const posts = await getBlogPosts(false);
    const current = posts.find((p) => p.id === parsed.data.id);
    if (!current) {
      throw new ApiError(404, "Post not found.");
    }

    if (posts.some((p) => p.slug === parsed.data.slug && p.id !== parsed.data.id)) {
      throw new ApiError(409, "Another post already uses this slug.");
    }

    const updated: BlogPost = {
      ...current,
      ...parsed.data,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    await updateBlogPost(updated);
    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    return NextResponse.json({ ok: true, post: updated });
  } catch (err) {
    return handleApiError(err, "PUT /api/admin/blog");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("any");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing post id.");
    }
    const deleted = await deleteBlogPost(id);
    if (!deleted) {
      throw new ApiError(404, "Post not found.");
    }
    revalidatePath("/blog");
    revalidatePath(`/blog/${deleted.slug}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/blog");
  }
}
