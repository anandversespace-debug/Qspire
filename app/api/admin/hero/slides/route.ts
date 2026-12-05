import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import path from "path";
import { z } from "zod";
import {
  createHeroSlide,
  deleteHeroSlide,
  getHeroSlides,
  updateHeroSlide,
} from "@/lib/cms/store";
import type { HeroSlideItem } from "@/lib/cms/types";
import { deleteObjectFromS3, uploadObjectToS3 } from "@/lib/storage/s3";
import {
  ApiError,
  handleApiError,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const ALLOWED_IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".svg"] as const;
const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
] as const;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const slideSchema = z.object({
  id: z.string().optional(),
  caption: z.string().trim().min(2, "Caption must be at least 2 characters.").max(140),
  alt: z.string().trim().min(2, "Alt text is required.").max(180),
  order: z.coerce.number().int().min(1).max(999).default(1),
  imageUrl: z.string().trim().optional(),
});

async function uploadSlideImageIfPresent(
  file: FormDataEntryValue | null
): Promise<string | undefined> {
  if (!(file instanceof File) || file.size === 0) return undefined;

  if (file.size > MAX_IMAGE_BYTES) {
    throw new ApiError(400, "Slide image must be 5 MB or less.");
  }

  const ext = path.extname(file.name).toLowerCase();
  const isAllowedExt = (ALLOWED_IMAGE_EXTS as readonly string[]).includes(ext);
  const isAllowedMime =
    !file.type || (ALLOWED_IMAGE_MIMES as readonly string[]).includes(file.type);

  if (!isAllowedExt || !isAllowedMime) {
    throw new ApiError(
      400,
      "Only JPG, PNG, WEBP, and SVG slide images are accepted."
    );
  }

  const s3Key = `hero/${Date.now()}-${crypto.randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const contentType =
    file.type ||
    (ext === ".png"
      ? "image/png"
      : ext === ".webp"
      ? "image/webp"
      : ext === ".svg"
      ? "image/svg+xml"
      : "image/jpeg");

  await uploadObjectToS3({ key: s3Key, body: buffer, contentType });
  return s3Key;
}

export async function POST(request: Request) {
  let uploadedKey: string | undefined;
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "Invalid multipart form data.");
    }

    const parsed = slideSchema.safeParse({
      caption: String(formData.get("caption") ?? ""),
      alt: String(formData.get("alt") ?? ""),
      order: formData.get("order") ?? 1,
      imageUrl: String(formData.get("imageUrl") ?? "").trim() || undefined,
    });

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all slide fields."
      );
    }

    uploadedKey = await uploadSlideImageIfPresent(formData.get("image"));
    if (!uploadedKey && !parsed.data.imageUrl) {
      throw new ApiError(400, "Please upload a slide image or provide an image path.");
    }

    const slide: HeroSlideItem = {
      id: `hero-slide-${crypto.randomUUID().slice(0, 8)}`,
      caption: parsed.data.caption,
      alt: parsed.data.alt,
      order: parsed.data.order,
      ...(uploadedKey ? { imageKey: uploadedKey } : {}),
      ...(parsed.data.imageUrl ? { imageUrl: parsed.data.imageUrl } : {}),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    await createHeroSlide(slide);
    revalidatePath("/");
    return NextResponse.json({ ok: true, slide }, { status: 201 });
  } catch (err) {
    if (uploadedKey) {
      try {
        await deleteObjectFromS3(uploadedKey);
      } catch {
        // Ignore cleanup error
      }
    }
    return handleApiError(err, "POST /api/admin/hero/slides");
  }
}

export async function PUT(request: Request) {
  let uploadedKey: string | undefined;
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "Invalid multipart form data.");
    }

    const parsed = slideSchema.extend({ id: z.string().min(1) }).safeParse({
      id: String(formData.get("id") ?? ""),
      caption: String(formData.get("caption") ?? ""),
      alt: String(formData.get("alt") ?? ""),
      order: formData.get("order") ?? 1,
      imageUrl: String(formData.get("imageUrl") ?? "").trim() || undefined,
    });

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all slide fields."
      );
    }

    const existingList = await getHeroSlides();
    const current = existingList.find((s) => s.id === parsed.data.id);
    if (!current) {
      throw new ApiError(404, "Hero slide not found.");
    }

    const removeImage = formData.get("removeImage") === "true";
    uploadedKey = await uploadSlideImageIfPresent(formData.get("image"));

    let nextImageKey = current.imageKey;
    if (uploadedKey) {
      nextImageKey = uploadedKey;
    } else if (removeImage) {
      nextImageKey = undefined;
    }

    const nextImageUrl = parsed.data.imageUrl ?? current.imageUrl;
    if (!nextImageKey && !nextImageUrl) {
      throw new ApiError(400, "Slide must have an uploaded image or an image path.");
    }

    const updated: HeroSlideItem = {
      id: current.id,
      caption: parsed.data.caption,
      alt: parsed.data.alt,
      order: parsed.data.order,
      ...(nextImageKey ? { imageKey: nextImageKey } : {}),
      ...(nextImageUrl ? { imageUrl: nextImageUrl } : {}),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    await updateHeroSlide(updated);

    if ((uploadedKey || removeImage) && current.imageKey) {
      try {
        await deleteObjectFromS3(current.imageKey);
      } catch {
        // Ignore cleanup error
      }
    }

    revalidatePath("/");
    return NextResponse.json({ ok: true, slide: updated });
  } catch (err) {
    if (uploadedKey) {
      try {
        await deleteObjectFromS3(uploadedKey);
      } catch {
        // Ignore cleanup error
      }
    }
    return handleApiError(err, "PUT /api/admin/hero/slides");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing hero slide id.");
    }

    const deleted = await deleteHeroSlide(id);
    if (!deleted) {
      throw new ApiError(404, "Hero slide not found.");
    }

    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/hero/slides");
  }
}
