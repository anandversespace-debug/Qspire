import crypto from "crypto";
import { getDb, isMongoConfigured } from "@/lib/db/mongodb";
import type { UserRole } from "@/lib/cms/types";

export interface ServerSessionRecord {
  tokenHash: string;
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  expiresAt: Date;
}

export interface LoginAttemptRecord {
  email: string;
  ip: string;
  success: boolean;
  createdAt: Date;
  expiresAt: Date;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  actorEmail: string;
  ip: string;
  details?: string;
  createdAt: string;
}

let indexesEnsured = false;

async function ensureSecurityIndexes() {
  if (indexesEnsured || !isMongoConfigured()) return;
  try {
    const db = await getDb();
    await Promise.all([
      db.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      db.collection("sessions").createIndex({ tokenHash: 1 }, { unique: true }),
      db.collection("login_attempts").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      db.collection("login_attempts").createIndex({ email: 1, createdAt: -1 }),
      db.collection("login_attempts").createIndex({ ip: 1, createdAt: -1 }),
      db.collection("audit_logs").createIndex({ createdAt: -1 }),
    ]);
    indexesEnsured = true;
  } catch {
    // Non-fatal if index creation races
  }
}

export async function createServerSession(params: {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  ttlMs?: number;
}): Promise<string> {
  const rawSid = crypto.randomBytes(32).toString("hex");
  if (!isMongoConfigured()) return rawSid;

  await ensureSecurityIndexes();
  const db = await getDb();
  const tokenHash = crypto.createHash("sha256").update(rawSid).digest("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + (params.ttlMs ?? 7 * 24 * 60 * 60 * 1000));

  await db.collection<ServerSessionRecord>("sessions").insertOne({
    tokenHash,
    userId: params.userId,
    name: params.name,
    email: params.email,
    role: params.role,
    createdAt: now,
    expiresAt,
  });

  return rawSid;
}

export async function findActiveSessionByTokenHash(
  tokenHash: string
): Promise<ServerSessionRecord | null> {
  if (!isMongoConfigured()) return null;
  try {
    const db = await getDb();
    const session = await db
      .collection<ServerSessionRecord>("sessions")
      .findOne({ tokenHash, expiresAt: { $gt: new Date() } }, { projection: { _id: 0 } });
    return session ?? null;
  } catch {
    return null;
  }
}

export async function revokeSessionByTokenHash(tokenHash: string): Promise<void> {
  if (!isMongoConfigured()) return;
  try {
    const db = await getDb();
    await db.collection("sessions").deleteOne({ tokenHash });
  } catch {
    // Ignore
  }
}

export async function revokeAllUserSessions(userId: string): Promise<void> {
  if (!isMongoConfigured()) return;
  try {
    const db = await getDb();
    await db.collection("sessions").deleteMany({ userId });
  } catch {
    // Ignore
  }
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ACCOUNT_FAILURES = 5;
const MAX_IP_ATTEMPTS = 30;

export async function checkLoginRateLimit(
  email: string,
  ip: string
): Promise<{ allowed: boolean; reason?: string }> {
  if (!isMongoConfigured()) return { allowed: true };
  await ensureSecurityIndexes();
  const db = await getDb();
  const col = db.collection<LoginAttemptRecord>("login_attempts");
  const since = new Date(Date.now() - WINDOW_MS);

  const [accountFailures, ipAttempts] = await Promise.all([
    col.countDocuments({
      email: email.toLowerCase(),
      success: false,
      createdAt: { $gte: since },
    }),
    col.countDocuments({
      ip,
      createdAt: { $gte: since },
    }),
  ]);

  if (accountFailures >= MAX_ACCOUNT_FAILURES || ipAttempts >= MAX_IP_ATTEMPTS) {
    return {
      allowed: false,
      reason: "Too many login attempts. Please wait 15 minutes and try again.",
    };
  }
  return { allowed: true };
}

export async function recordLoginAttempt(params: {
  email: string;
  ip: string;
  success: boolean;
}): Promise<void> {
  if (!isMongoConfigured()) return;
  try {
    await ensureSecurityIndexes();
    const db = await getDb();
    const now = new Date();
    await db.collection<LoginAttemptRecord>("login_attempts").insertOne({
      email: params.email.toLowerCase(),
      ip: params.ip,
      success: params.success,
      createdAt: now,
      expiresAt: new Date(now.getTime() + WINDOW_MS),
    });
  } catch {
    // Ignore
  }
}

export async function logAuditEvent(params: {
  action: string;
  actorEmail: string;
  ip?: string;
  details?: string;
}): Promise<void> {
  if (!isMongoConfigured()) return;
  try {
    await ensureSecurityIndexes();
    const db = await getDb();
    await db.collection<AuditLogEntry>("audit_logs").insertOne({
      id: crypto.randomUUID(),
      action: params.action,
      actorEmail: params.actorEmail,
      ip: params.ip || "unknown",
      details: params.details,
      createdAt: new Date().toISOString(),
    });
  } catch {
    // Non-blocking audit log
  }
}

export async function getRecentAuditLogs(limit = 30): Promise<AuditLogEntry[]> {
  if (!isMongoConfigured()) return [];
  try {
    const db = await getDb();
    return await db
      .collection<AuditLogEntry>("audit_logs")
      .find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
  } catch {
    return [];
  }
}
