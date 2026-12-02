import crypto from "crypto";
import argon2 from "argon2";
import { cookies } from "next/headers";
import type { AdminSession, UserRole } from "@/lib/cms/types";
import { findActiveSessionByTokenHash } from "@/lib/cms/security";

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

export async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 1,
  });
}

// Precomputed dummy Argon2id hash for constant-time rejection of unknown emails
let cachedDummyHash: string | null = null;
export async function verifyDummyPassword(password: string): Promise<void> {
  if (!cachedDummyHash) {
    cachedDummyHash = await hashPassword("dummy-timing-protection-password-qspire");
  }
  try {
    await argon2.verify(cachedDummyHash, password);
  } catch {
    // Ignore
  }
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<{ valid: boolean; needsRehash: boolean }> {
  if (storedHash.startsWith("$argon2")) {
    try {
      const valid = await argon2.verify(storedHash, password);
      return { valid, needsRehash: false };
    } catch {
      return { valid: false, needsRehash: false };
    }
  }

  // Backward-compatible verification for legacy scrypt salt:hash records
  const parts = storedHash.split(":");
  if (parts.length !== 2) return { valid: false, needsRehash: false };
  const [salt, originalHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, "hex");
  if (derived.length !== original.length) return { valid: false, needsRehash: false };
  const valid = crypto.timingSafeEqual(derived, original);
  return { valid, needsRehash: valid };
}

export function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

/**
 * Creates an HMAC-signed cookie token containing a random 256-bit session ID (`sid`)
 * plus user metadata for fast Edge/Proxy middleware checks, paired with MongoDB session storage.
 */
export function createAdminToken(session: AdminSession & { sid: string }): string {
  const payload = Buffer.from(
    JSON.stringify({ ...session, iat: Date.now() })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function parseAdminToken(
  token: string | undefined
): (AdminSession & { sid?: string }) | null {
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
      sid: decoded.sid ? String(decoded.sid) : undefined,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const parsed = parseAdminToken(token);
  if (!parsed) return null;

  if (parsed.sid) {
    const dbSession = await findActiveSessionByTokenHash(hashToken(parsed.sid));
    if (!dbSession) return null;
  }

  return {
    userId: parsed.userId,
    name: parsed.name,
    email: parsed.email,
    role: parsed.role,
  };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return session !== null;
}

export async function hasAdminRole(
  requiredRole: UserRole | "any"
): Promise<AdminSession | null> {
  const session = await getAdminSession();
  if (!session) return null;
  if (requiredRole === "any") return session;
  if (session.role !== requiredRole) return null;
  return session;
}
