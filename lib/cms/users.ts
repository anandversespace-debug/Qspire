import { getDb, isMongoConfigured } from "@/lib/db/mongodb";
import {
  getBootstrapAdminCredentials,
  hashPassword,
  verifyPassword,
} from "@/lib/cms/auth";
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
  const count = await col.countDocuments();
  if (count === 0) {
    const boot = getBootstrapAdminCredentials();
    await col.insertOne({
      id: `user-${crypto.randomUUID().slice(0, 8)}`,
      name: boot.name,
      email: boot.email,
      passwordHash: hashPassword(boot.password),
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
    return null;
  }

  await ensureBootstrapAdmin();
  const db = await getDb();
  const user = await db
    .collection<CmsUserRecord>("users")
    .findOne({ email: normalizedEmail }, { projection: { _id: 0 } });

  if (!user || !user.active) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;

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

  await ensureBootstrapAdmin();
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
    passwordHash: hashPassword(input.password),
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
    updateFields.passwordHash = hashPassword(input.password);
  }

  const updated = await col.findOneAndUpdate(
    { id: input.id },
    { $set: updateFields },
    { returnDocument: "after", projection: { _id: 0, passwordHash: 0 } }
  );

  return updated ?? null;
}

export async function deleteUser(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<CmsUserRecord>("users").deleteOne({ id });
  return res.deletedCount > 0;
}
