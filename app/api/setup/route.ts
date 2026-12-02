import { NextResponse } from "next/server";
import { z } from "zod";
import { createInitialAdmin, hasAdminUser } from "@/lib/cms/users";
import { logAuditEvent } from "@/lib/cms/security";
import {
  ApiError,
  getClientIp,
  handleApiError,
  parseJsonBody,
  verifySameOrigin,
} from "@/lib/api/errors";

const setupSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  password: z
    .string()
    .min(15, "Password must be at least 15 characters.")
    .max(128, "Password must be 128 characters or less."),
});

export async function POST(request: Request) {
  try {
    verifySameOrigin(request);

    if (await hasAdminUser()) {
      throw new ApiError(409, "Admin user already exists. Setup is disabled.");
    }

    const body = await parseJsonBody(request);
    const parsed = setupSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please check all setup fields."
      );
    }

    try {
      const admin = await createInitialAdmin(parsed.data);
      await logAuditEvent({
        action: "setup_admin_created",
        actorEmail: admin.email,
        ip: getClientIp(request),
        details: "Initial admin account created via /setup",
      });
      return NextResponse.json({ ok: true, user: admin }, { status: 201 });
    } catch (err) {
      if (err instanceof Error && err.message === "ADMIN_EXISTS") {
        throw new ApiError(409, "Admin user already exists. Setup is disabled.");
      }
      if (err instanceof Error && err.message.includes("already exists")) {
        throw new ApiError(409, err.message);
      }
      throw err;
    }
  } catch (err) {
    return handleApiError(err, "POST /api/setup");
  }
}
