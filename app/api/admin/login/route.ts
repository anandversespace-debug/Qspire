import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  hashToken,
  parseAdminToken,
} from "@/lib/cms/auth";
import { authenticateUser } from "@/lib/cms/users";
import {
  checkLoginRateLimit,
  createServerSession,
  logAuditEvent,
  recordLoginAttempt,
  revokeSessionByTokenHash,
} from "@/lib/cms/security";
import {
  ApiError,
  getClientIp,
  handleApiError,
  parseJsonBody,
  verifySameOrigin,
} from "@/lib/api/errors";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password.").max(128),
});

export async function POST(request: Request) {
  try {
    verifySameOrigin(request);
    const ip = getClientIp(request);
    const body = await parseJsonBody(request);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Please enter a valid email and password."
      );
    }

    const email = parsed.data.email.toLowerCase();
    const rate = await checkLoginRateLimit(email, ip);
    if (!rate.allowed) {
      await logAuditEvent({
        action: "login_rate_limited",
        actorEmail: email,
        ip,
        details: "Exceeded 15-minute login attempt limit",
      });
      throw new ApiError(429, rate.reason || "Too many login attempts.");
    }

    const user = await authenticateUser(email, parsed.data.password);
    if (!user) {
      await recordLoginAttempt({ email, ip, success: false });
      await logAuditEvent({
        action: "login_failed",
        actorEmail: email,
        ip,
      });
      throw new ApiError(401, "Invalid email or password.");
    }

    await recordLoginAttempt({ email, ip, success: true });
    const sid = await createServerSession({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const token = createAdminToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      sid,
    });

    await logAuditEvent({
      action: "login_success",
      actorEmail: user.email,
      ip,
      details: `Role: ${user.role}`,
    });

    const response = NextResponse.json(
      {
        ok: true,
        user: { name: user.name, email: user.email, role: user.role },
      },
      { status: 200 }
    );

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    return handleApiError(err, "POST /api/admin/login");
  }
}

export async function DELETE(request: Request) {
  try {
    verifySameOrigin(request);
    const cookieStore = await cookies();
    const rawCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    const parsed = parseAdminToken(rawCookie);

    if (parsed?.sid) {
      await revokeSessionByTokenHash(hashToken(parsed.sid));
    }
    if (parsed?.email) {
      await logAuditEvent({
        action: "logout",
        actorEmail: parsed.email,
        ip: getClientIp(request),
      });
    }

    const response = NextResponse.json({ ok: true }, { status: 200 });
    response.cookies.delete(ADMIN_COOKIE_NAME);
    return response;
  } catch (err) {
    return handleApiError(err, "DELETE /api/admin/login");
  }
}
