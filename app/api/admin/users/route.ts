import { NextResponse } from "next/server";
import { z } from "zod";
import { createUser, deleteUser, listUsers, updateUser } from "@/lib/cms/users";
import { logAuditEvent } from "@/lib/cms/security";
import {
  ApiError,
  getClientIp,
  handleApiError,
  parseJsonBody,
  requireApiRole,
  verifySameOrigin,
} from "@/lib/api/errors";

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  password: z
    .string()
    .min(15, "Password must be at least 15 characters.")
    .max(128, "Password must be 128 characters or less."),
  role: z.enum(["admin", "editor"]),
});

const updateUserSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).optional(),
  role: z.enum(["admin", "editor"]).optional(),
  active: z.boolean().optional(),
  password: z.string().min(15).max(128).optional().or(z.literal("")),
});

export async function GET() {
  try {
    await requireApiRole("admin");
    const users = await listUsers();
    return NextResponse.json({ ok: true, users });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/users");
  }
}

export async function POST(request: Request) {
  try {
    verifySameOrigin(request);
    const session = await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Invalid user details."
      );
    }

    try {
      const user = await createUser(parsed.data);
      await logAuditEvent({
        action: "user_created",
        actorEmail: session.email,
        ip: getClientIp(request),
        details: `Created ${user.role} (${user.email})`,
      });
      return NextResponse.json({ ok: true, user }, { status: 201 });
    } catch (err) {
      if (err instanceof Error && err.message.includes("already exists")) {
        throw new ApiError(409, err.message);
      }
      throw err;
    }
  } catch (err) {
    return handleApiError(err, "POST /api/admin/users");
  }
}

export async function PATCH(request: Request) {
  try {
    verifySameOrigin(request);
    const session = await requireApiRole("admin");
    const body = await parseJsonBody(request);
    const parsed = updateUserSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(400, "Invalid update payload.");
    }

    if (
      parsed.data.id === session.userId &&
      (parsed.data.active === false || parsed.data.role === "editor")
    ) {
      throw new ApiError(400, "You cannot deactivate or demote your own account.");
    }

    const updated = await updateUser(parsed.data);
    if (!updated) {
      throw new ApiError(404, "User not found.");
    }

    await logAuditEvent({
      action: "user_updated",
      actorEmail: session.email,
      ip: getClientIp(request),
      details: `Updated ${updated.email} (role: ${updated.role}, active: ${updated.active})`,
    });
    return NextResponse.json({ ok: true, user: updated });
  } catch (err) {
    return handleApiError(err, "PATCH /api/admin/users");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    const session = await requireApiRole("admin");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      throw new ApiError(400, "Missing user id.");
    }

    if (id === session.userId) {
      throw new ApiError(400, "You cannot delete your own account.");
    }

    const deleted = await deleteUser(id);
    if (!deleted) {
      throw new ApiError(404, "User not found.");
    }

    await logAuditEvent({
      action: "user_deleted",
      actorEmail: session.email,
      ip: getClientIp(request),
      details: `Deleted user ID ${id}`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/users");
  }
}
