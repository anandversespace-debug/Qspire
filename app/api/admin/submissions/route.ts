import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteSubmission,
  getSubmissions,
  updateSubmissionStatus,
  type SubmissionFormSlug,
} from "@/lib/cms/store";
import {
  ApiError,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const patchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "in-review", "contacted", "archived"]),
});

export async function GET(request: Request) {
  try {
    await requireApiRole("admin");
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") as SubmissionFormSlug | null;
    const submissions = await getSubmissions(type || undefined);
    return NextResponse.json({ ok: true, submissions });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/submissions");
  }
}

export async function PATCH(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(400, "Invalid submission update payload.");
    }
    const updated = await updateSubmissionStatus(parsed.data.id, parsed.data.status);
    if (!updated) {
      throw new ApiError(404, "Submission not found.");
    }
    return NextResponse.json({ ok: true, submission: updated });
  } catch (err) {
    return handleApiError(err, "PATCH /api/admin/submissions");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    await requireApiRole("admin");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing submission id.");
    }
    const deleted = await deleteSubmission(id);
    if (!deleted) {
      throw new ApiError(404, "Submission not found.");
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/submissions");
  }
}
