import { NextResponse } from "next/server";
import path from "path";
import { getResumeFromS3 } from "@/lib/storage/s3";
import { ApiError, handleApiError, requireApiRole } from "@/lib/api/errors";

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  try {
    await requireApiRole("admin");

    const { filename } = await context.params;
    const decodedKey = decodeURIComponent(filename);

    if (!decodedKey.startsWith("resumes/") || decodedKey.includes("..")) {
      throw new ApiError(400, "Invalid resume key.");
    }

    let s3Object: { body: Uint8Array; contentType?: string };
    try {
      s3Object = await getResumeFromS3(decodedKey);
    } catch (err) {
      const errName = err instanceof Error ? err.name : "";
      if (errName === "NoSuchKey" || errName === "NotFound") {
        throw new ApiError(404, "Resume file not found.");
      }
      throw err;
    }

    const baseName = path.basename(decodedKey);

    return new NextResponse(Buffer.from(s3Object.body), {
      status: 200,
      headers: {
        "Content-Type": s3Object.contentType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${baseName}"`,
      },
    });
  } catch (err) {
    return handleApiError(err, "GET /api/admin/resumes/[filename]");
  }
}
