import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createOpening,
  deleteOpening,
  getOpenings,
  updateOpening,
} from "@/lib/cms/store";
import type { JobOpening } from "@/lib/cms/types";
import {
  ApiError,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const openingSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2, "Job title must be at least 2 characters.").max(120),
  department: z.enum([
    "Trainings",
    "Placements",
    "HR Services",
    "Product Development",
    "Operations",
  ]),
  location: z.string().trim().min(2, "Location is required.").max(100),
  employmentType: z.enum(["Full-Time", "Part-Time", "Contract", "Internship"]),
  experience: z.string().trim().min(1, "Experience requirement is required.").max(80),
  description: z.string().trim().min(10, "Description must be at least 10 characters.").max(2000),
  active: z.boolean().default(true),
});

export async function GET() {
  try {
    await requireApiRole("admin");
    const openings = await getOpenings(false);
    return NextResponse.json({ ok: true, openings });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/openings");
  }
}

export async function POST(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = openingSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all opening fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const now = new Date().toISOString().slice(0, 10);
    const opening: JobOpening = {
      id: `job-${crypto.randomUUID().slice(0, 8)}`,
      title: parsed.data.title,
      department: parsed.data.department,
      location: parsed.data.location,
      employmentType: parsed.data.employmentType,
      experience: parsed.data.experience,
      description: parsed.data.description,
      active: parsed.data.active,
      createdAt: now,
      updatedAt: now,
    };

    await createOpening(opening);
    revalidatePath("/careers");
    return NextResponse.json({ ok: true, opening }, { status: 201 });
  } catch (err) {
    return handleApiError(err, "POST /api/admin/openings");
  }
}

export async function PUT(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = openingSchema.extend({ id: z.string().min(1) }).safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all opening fields.",
        parsed.error.flatten().fieldErrors
      );
    }

    const existingList = await getOpenings(false);
    const current = existingList.find((o) => o.id === parsed.data.id);
    if (!current) {
      throw new ApiError(404, "Job opening not found.");
    }

    const updated: JobOpening = {
      ...current,
      title: parsed.data.title,
      department: parsed.data.department,
      location: parsed.data.location,
      employmentType: parsed.data.employmentType,
      experience: parsed.data.experience,
      description: parsed.data.description,
      active: parsed.data.active,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    await updateOpening(updated);
    revalidatePath("/careers");
    return NextResponse.json({ ok: true, opening: updated });
  } catch (err) {
    return handleApiError(err, "PUT /api/admin/openings");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing opening id.");
    }

    const deleted = await deleteOpening(id);
    if (!deleted) {
      throw new ApiError(404, "Job opening not found.");
    }

    revalidatePath("/careers");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/openings");
  }
}
