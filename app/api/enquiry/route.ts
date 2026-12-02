import { NextResponse } from "next/server";
import { enquiryUnionSchema } from "@/lib/validations/forms";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquiryUnionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.honeypot) {
      // Silently reject automated spam without revealing detection
      return NextResponse.json({ ok: true, message: "Enquiry received." }, { status: 200 });
    }

    // Integration point: forward validated enquiry to approved company email/CRM service.
    // Never log sensitive PII in production logs.
    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your enquiry has been received and our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your request right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
