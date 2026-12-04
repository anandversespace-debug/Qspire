import { NextResponse, type NextRequest } from "next/server";

const ADMIN_COOKIE_NAME = "qspire_admin_session";

function getAdminSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "qspire-local-dev-secret-change-in-prod";
}

function base64UrlToUint8Array(base64Url: string): Uint8Array {
  const padded = base64Url.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (base64Url.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

interface VerifiedSession {
  userId: string;
  email: string;
  role: "admin" | "editor";
}

async function verifySessionCookie(token: string | undefined): Promise<VerifiedSession | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;

  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(getAdminSecret()),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const sigBytes = base64UrlToUint8Array(sig);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(payload)
    );
    if (!valid) return null;

    const jsonStr = new TextDecoder().decode(base64UrlToUint8Array(payload));
    const decoded = JSON.parse(jsonStr);
    if (!decoded?.userId || !decoded?.email) return null;
    if (decoded.role !== "admin" && decoded.role !== "editor") return null;

    return {
      userId: String(decoded.userId),
      email: String(decoded.email),
      role: decoded.role,
    };
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifySessionCookie(token);

  const isLoginPage = pathname === "/admin/login";
  const isLoginApi = pathname === "/api/admin/login";
  const isApiRoute = pathname.startsWith("/api/admin");

  // Allow login API freely (POST login, DELETE logout)
  if (isLoginApi) {
    return NextResponse.next();
  }

  // Redirect authenticated users away from login page to their landing route
  if (isLoginPage) {
    if (session) {
      const target = session.role === "editor" ? "/admin/events" : "/admin";
      return NextResponse.redirect(new URL(target, request.url));
    }
    return NextResponse.next();
  }

  // Require valid session for all /admin/* and /api/admin/* routes
  if (!session) {
    if (isApiRoute) {
      return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // Enforce editor role restrictions: events management only
  if (session.role === "editor") {
    const isAllowedEditorPage = pathname === "/admin/events" || pathname.startsWith("/admin/events/");
    const isAllowedEditorApi = pathname === "/api/admin/events" || pathname.startsWith("/api/admin/events/");

    if (isApiRoute && !isAllowedEditorApi) {
      return NextResponse.json({ ok: false, message: "Forbidden" }, { status: 403 });
    }
    if (!isApiRoute && !isAllowedEditorPage) {
      return NextResponse.redirect(new URL("/admin/events", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
