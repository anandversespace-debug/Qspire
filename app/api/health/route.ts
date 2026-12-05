import { NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/db/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();
  const mongoConfigured = isMongoConfigured();
  const s3Configured = Boolean(
    process.env.S3_BUCKET &&
      process.env.S3_ACCESS_KEY_ID &&
      process.env.S3_SECRET_ACCESS_KEY
  );

  let dbStatus: "connected" | "not_configured" | "error" = "not_configured";
  let dbLatencyMs: number | null = null;

  if (mongoConfigured) {
    try {
      const dbStart = Date.now();
      const db = await getDb();
      await db.command({ ping: 1 });
      dbStatus = "connected";
      dbLatencyMs = Date.now() - dbStart;
    } catch {
      dbStatus = "error";
    }
  }

  const healthy = dbStatus !== "error";

  return NextResponse.json(
    {
      ok: healthy,
      version: "v1",
      status: healthy ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      responseTimeMs: Date.now() - startedAt,
      checks: {
        database: {
          configured: mongoConfigured,
          status: dbStatus,
          ...(dbLatencyMs !== null ? { latencyMs: dbLatencyMs } : {}),
        },
        storage: {
          configured: s3Configured,
          status: s3Configured ? "configured" : "not_configured",
        },
      },
    },
    { status: healthy ? 200 : 503 }
  );
}
