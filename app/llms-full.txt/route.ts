import { NextResponse } from "next/server";
import { buildLlmsFullMarkdown } from "@/lib/content/llms";

export const revalidate = 60;

export async function GET() {
  const content = await buildLlmsFullMarkdown();

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
