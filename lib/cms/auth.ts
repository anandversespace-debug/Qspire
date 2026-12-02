import crypto from "crypto";
import { cookies } from "next/headers";
import type { AdminSession, UserRole } from "@/lib/cms/types";

export const ADMIN_COOKIE_NAME = "qspire_admin_session";

function getAdminSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "qspire-local-dev-secret-change-in-prod";
}

export function getBootstrapAdminCredentials() {
  return {
    email: (process.env.ADMIN_EMAIL || "admin@qspire.in").toLowerCase(),
    password: process.env.ADMIN_PASSWORD || "qspire-admin-2026",
    name: "Qspire Administrator",
  };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, "hex");
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}

export function createAdminToken(session: AdminSession): string {
  const payload = Buffer.from(
    JSON.stringify({ ...session, iat: Date.now() })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function parseAdminToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(payload)
    .digest("base64url");

  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    if (!decoded?.userId || !decoded?.email || !decoded?.role) return null;
    if (decoded.role !== "admin" && decoded.role !== "editor") return null;

    return {
      userId: String(decoded.userId),
      name: String(decoded.name || decoded.email),
      email: String(decoded.email),
      role: decoded.role as UserRole,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return parseAdminToken(token);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return session !== null;
}

export async function hasAdminRole(requiredRole: UserRole | "any"): Promise<AdminSession | null> {
  const session = await getAdminSession();
  if (!session) return null;
  if (requiredRole === "any") return session;
  if (session.role !== requiredRole) return null;
  return session;
}
