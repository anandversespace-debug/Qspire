import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import path from "path";
import { z } from "zod";
import {
  createLeadershipMember,
  deleteLeadershipMember,
  getLeadershipMembers,
  updateLeadershipMember,
} from "@/lib/cms/store";
import type { LeadershipMember } from "@/lib/cms/types";
import { deleteObjectFromS3, uploadObjectToS3 } from "@/lib/storage/s3";
import { ApiError, handleApiError, requireApiRole, verifySameOrigin } from "@/lib/api/errors";

const ALLOWED_IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp"] as const;
const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const leadershipSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  role: z.string().trim().min(2, "Role/designation is required."),
  bio: z.string().trim().min(10, "Biography must be at least 10 characters."),
  category: z.enum(["director", "team"]).default("director"),
  order: z.coerce.number().int().min(1).max(999).default(1),
});

async function uploadPortraitIfPresent(file: FormDataEntryValue | null): Promise<string | undefined> {
  if (!(file instanceof File) || file.size === 0) return undefined;

  if (file.size > MAX_IMAGE_BYTES) {
    throw new ApiError(400, "Portrait image must be 5 MB or less.");
  }

  const ext = path.extname(file.name).toLowerCase();
  const isAllowedExt = (ALLOWED_IMAGE_EXTS as readonly string[]).includes(ext);
  const isAllowedMime =
    !file.type || (ALLOWED_IMAGE_MIMES as readonly string[]).includes(file.type);

  if (!isAllowedExt || !isAllowedMime) {
    throw new ApiError(400, "Only JPG, PNG, and WEBP portrait images are accepted.");
  }

  const s3Key = `leadership/${Date.now()}-${crypto.randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const contentType =
    file.type ||
    (ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg");

  await uploadObjectToS3({ key: s3Key, body: buffer, contentType });
  return s3Key;
}

export async function GET() {
  try {
    await requireApiRole("admin");
    const members = await getLeadershipMembers();
    return NextResponse.json({ ok: true, members });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/leadership");
  }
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

    const parsed = leadershipSchema.safeParse({
      name: String(formData.get("name") ?? ""),
      role: String(formData.get("role") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      category: String(formData.get("category") ?? "director"),
      order: formData.get("order") ?? 1,
    });

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all leadership fields."
      );
    }

    uploadedKey = await uploadPortraitIfPresent(formData.get("image"));

    const member: LeadershipMember = {
      id: `leader-${crypto.randomUUID().slice(0, 8)}`,
      name: parsed.data.name,
      role: parsed.data.role,
      bio: parsed.data.bio,
      category: parsed.data.category,
      order: parsed.data.order,
      ...(uploadedKey ? { imageKey: uploadedKey } : {}),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    await createLeadershipMember(member);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/about/directors");
    revalidatePath("/about/our-team");
    return NextResponse.json({ ok: true, member }, { status: 201 });
  } catch (err) {
    if (uploadedKey) {
      try {
        await deleteObjectFromS3(uploadedKey);
      } catch {
        // Ignore cleanup error
      }
    }
    return handleApiError(err, "POST /api/admin/leadership");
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

    const parsed = leadershipSchema.extend({ id: z.string().min(1) }).safeParse({
      id: String(formData.get("id") ?? ""),
      name: String(formData.get("name") ?? ""),
      role: String(formData.get("role") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      category: String(formData.get("category") ?? "director"),
      order: formData.get("order") ?? 1,
    });

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all leadership fields."
      );
    }

    const existingList = await getLeadershipMembers();
    const current = existingList.find((m) => m.id === parsed.data.id);
    if (!current) {
      throw new ApiError(404, "Leadership member not found.");
    }

    const removeImage = formData.get("removeImage") === "true";
    uploadedKey = await uploadPortraitIfPresent(formData.get("image"));

    let nextImageKey = current.imageKey;
    if (uploadedKey) {
      nextImageKey = uploadedKey;
    } else if (removeImage) {
      nextImageKey = undefined;
    }

    const updated: LeadershipMember = {
      id: current.id,
      name: parsed.data.name,
      role: parsed.data.role,
      bio: parsed.data.bio,
      category: parsed.data.category,
      order: parsed.data.order,
      ...(nextImageKey ? { imageKey: nextImageKey } : {}),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    await updateLeadershipMember(updated);

    // Clean up replaced or removed old S3 image after DB update succeeds
    if ((uploadedKey || removeImage) && current.imageKey) {
      try {
        await deleteObjectFromS3(current.imageKey);
      } catch {
        // Ignore cleanup error
      }
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/about/directors");
    revalidatePath("/about/our-team");
    return NextResponse.json({ ok: true, member: updated });
  } catch (err) {
    if (uploadedKey) {
      try {
        await deleteObjectFromS3(uploadedKey);
      } catch {
        // Ignore cleanup error
      }
    }
    return handleApiError(err, "PUT /api/admin/leadership");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing leadership member id.");
    }
    const deleted = await deleteLeadershipMember(id);
    if (!deleted) {
      throw new ApiError(404, "Leadership member not found.");
    }
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/about/directors");
    revalidatePath("/about/our-team");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/leadership");
  }
}
