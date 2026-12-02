import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/cms/auth";
import type { AdminSession, UserRole } from "@/lib/cms/types";

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function parseJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ApiError(400, "Invalid JSON request body.");
  }
}

export async function requireApiRole(
  requiredRole: UserRole | "any"
): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new ApiError(401, "Authentication required.");
  }
  if (requiredRole !== "any" && session.role !== requiredRole) {
    throw new ApiError(403, "You do not have permission to perform this action.");
  }
  return session;
}

function isServiceConnectivityError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const name = err.name || "";
  const msg = err.message || "";
  return (
    name.startsWith("Mongo") ||
    msg.includes("MONGODB_URI") ||
    msg.includes("S3 storage is not configured") ||
    msg.includes("ECONNREFUSED") ||
    msg.includes("ETIMEDOUT") ||
    msg.includes("ENOTFOUND")
  );
}

export function handleApiError(err: unknown, context: string): NextResponse {
  if (err instanceof ApiError) {
    return NextResponse.json(
      {
        ok: false,
        message: err.message,
        ...(err.details ? { errors: err.details } : {}),
      },
      { status: err.status }
    );
  }

  console.error(`[API Error - ${context}]:`, err);

  if (isServiceConnectivityError(err)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Required database or storage service is unavailable. Please check your environment configuration.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      message: "An unexpected server error occurred. Please try again later.",
    },
    { status: 500 }
  );
}
