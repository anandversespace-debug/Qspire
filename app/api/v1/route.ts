import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    version: "v1",
    name: "QSpire Techno Public REST API",
    endpoints: {
      health: "GET /api/v1/health",
      site: "GET /api/v1/site",
      hero: "GET /api/v1/hero",
      about: "GET /api/v1/about",
      services: "GET /api/v1/services",
      events: "GET /api/v1/events",
      openings: "GET /api/v1/openings",
      enquiry: "POST /api/v1/enquiry",
      application: "POST /api/v1/application",
    },
  });
}
