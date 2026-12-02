import { getDb, isMongoConfigured } from "@/lib/db/mongodb";
import {
  getBootstrapAdminCredentials,
  hashPassword,
  verifyDummyPassword,
  verifyPassword,
} from "@/lib/cms/auth";
import { revokeAllUserSessions } from "@/lib/cms/security";
import type { CmsUser, CmsUserRecord, UserRole } from "@/lib/cms/types";

function stripPassword(user: CmsUserRecord): CmsUser {
  const { passwordHash: _omit, ...rest } = user;
  void _omit;
  return rest;
}

export async function ensureBootstrapAdmin(): Promise<void> {
  if (!isMongoConfigured()) return;
  const db = await getDb();
  const col = db.collection<CmsUserRecord>("users");
  try {
    await col.createIndex({ email: 1 }, { unique: true });
  } catch {
    // Index already exists
  }
  const count = await col.countDocuments();
  if (count === 0) {
    const boot = getBootstrapAdminCredentials();
    await col.insertOne({
      id: `user-${crypto.randomUUID().slice(0, 8)}`,
      name: boot.name,
      email: boot.email,
      passwordHash: await hashPassword(boot.password),
      role: "admin",
      active: true,
      createdAt: new Date().toISOString(),
    });
  }
}

export async function authenticateUser(
  email: string,
  password: string
): Promise<CmsUser | null> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isMongoConfigured()) {
    const boot = getBootstrapAdminCredentials();
    if (normalizedEmail === boot.email && password === boot.password) {
      return {
        id: "bootstrap-admin",
        name: boot.name,
        email: boot.email,
        role: "admin",
        active: true,
        createdAt: new Date().toISOString(),
      };
    }
    await verifyDummyPassword(password);
    return null;
  }

  const db = await getDb();
  const col = db.collection<CmsUserRecord>("users");
  const user = await col.findOne(
    { email: normalizedEmail },
    { projection: { _id: 0 } }
  );

  if (!user || !user.active) {
    await verifyDummyPassword(password);
    return null;
  }

  const { valid, needsRehash } = await verifyPassword(password, user.passwordHash);
  if (!valid) return null;

  // Transparently upgrade legacy scrypt hashes to Argon2id on login
  if (needsRehash) {
    try {
      const upgradedHash = await hashPassword(password);
      await col.updateOne({ id: user.id }, { $set: { passwordHash: upgradedHash } });
    } catch {
      // Non-fatal
    }
  }

  return stripPassword(user);
}

export async function listUsers(): Promise<CmsUser[]> {
  if (!isMongoConfigured()) {
    const boot = getBootstrapAdminCredentials();
    return [
      {
        id: "bootstrap-admin",
        name: boot.name,
        email: boot.email,
        role: "admin",
        active: true,
        createdAt: new Date().toISOString(),
      },
    ];
  }

  const db = await getDb();
  const docs = await db
    .collection<CmsUserRecord>("users")
    .find({}, { projection: { _id: 0, passwordHash: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
  return docs;
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}): Promise<CmsUser> {
  const db = await getDb();
  const col = db.collection<CmsUserRecord>("users");
  const normalizedEmail = input.email.trim().toLowerCase();

  const existing = await col.findOne({ email: normalizedEmail });
  if (existing) {
    throw new Error("A user with this email already exists.");
  }

  const record: CmsUserRecord = {
    id: `user-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(input.password),
    role: input.role,
    active: true,
    createdAt: new Date().toISOString(),
  };

  await col.insertOne({ ...record });
  return stripPassword(record);
}

export async function updateUser(input: {
  id: string;
  name?: string;
  role?: UserRole;
  active?: boolean;
  password?: string;
}): Promise<CmsUser | null> {
  const db = await getDb();
  const col = db.collection<CmsUserRecord>("users");

  const updateFields: Partial<CmsUserRecord> = {};
  if (input.name !== undefined) updateFields.name = input.name.trim();
  if (input.role !== undefined) updateFields.role = input.role;
  if (input.active !== undefined) updateFields.active = input.active;
  if (input.password && input.password.length > 0) {
    updateFields.passwordHash = await hashPassword(input.password);
  }

  const updated = await col.findOneAndUpdate(
    { id: input.id },
    { $set: updateFields },
    { returnDocument: "after", projection: { _id: 0, passwordHash: 0 } }
  );

  if (
    updated &&
    (input.active === false || input.role !== undefined || (input.password && input.password.length > 0))
  ) {
    await revokeAllUserSessions(input.id);
  }

  return updated ?? null;
}

export async function deleteUser(id: string): Promise<boolean> {
  const db = await getDb();
  await revokeAllUserSessions(id);
  const res = await db.collection<CmsUserRecord>("users").deleteOne({ id });
  return res.deletedCount > 0;
}

export async function hasAdminUser(): Promise<boolean> {
  if (!isMongoConfigured()) return false;
  const db = await getDb();
  const count = await db
    .collection<CmsUserRecord>("users")
    .countDocuments({ role: "admin" });
  return count > 0;
}

export async function createInitialAdmin(input: {
  name: string;
  email: string;
  password: string;
}): Promise<CmsUser> {
  const db = await getDb();
  const col = db.collection<CmsUserRecord>("users");

  try {
    await col.createIndex({ email: 1 }, { unique: true });
  } catch {
    // Index already exists
  }

  const existingAdminCount = await col.countDocuments({ role: "admin" });
  if (existingAdminCount > 0) {
    throw new Error("ADMIN_EXISTS");
  }

  const normalizedEmail = input.email.trim().toLowerCase();
  const existingEmail = await col.findOne({ email: normalizedEmail });
  if (existingEmail) {
    throw new Error("A user with this email already exists.");
  }

  const record: CmsUserRecord = {
    id: `user-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(input.password),
    role: "admin",
    active: true,
    createdAt: new Date().toISOString(),
  };

  await col.insertOne({ ...record });
  return stripPassword(record);
}
