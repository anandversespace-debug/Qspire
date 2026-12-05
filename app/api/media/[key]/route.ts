import { NextResponse } from "next/server";
import { getObjectFromS3 } from "@/lib/storage/s3";
import { ApiError, handleApiError } from "@/lib/api/errors";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await context.params;
    const decodedKey = decodeURIComponent(key);

    // Only allow public media keys under leadership/ or hero/, never resumes/
    if (
      (!decodedKey.startsWith("leadership/") && !decodedKey.startsWith("hero/")) ||
      decodedKey.includes("..")
    ) {
      throw new ApiError(400, "Invalid media key.");
    }

    let s3Object: { body: Uint8Array; contentType?: string };
    try {
      s3Object = await getObjectFromS3(decodedKey);
    } catch (err) {
      const errName = err instanceof Error ? err.name : "";
      if (errName === "NoSuchKey" || errName === "NotFound") {
        throw new ApiError(404, "Image not found.");
      }
      throw err;
    }

    return new NextResponse(Buffer.from(s3Object.body), {
      status: 200,
      headers: {
        "Content-Type": s3Object.contentType || "image/jpeg",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (err) {
    return handleApiError(err, "GET /api/media/[key]");
  }
}
