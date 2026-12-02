import { NextResponse } from "next/server";
import { enquiryUnionSchema } from "@/lib/validations/forms";
import { addSubmission } from "@/lib/cms/store";
import { ApiError, handleApiError, parseJsonBody } from "@/lib/api/errors";

export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request);
    const parsed = enquiryUnionSchema.safeParse(body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        "Please check the highlighted fields and try again.",
        parsed.error.flatten().fieldErrors
      );
    }

    if (parsed.data.honeypot) {
      return NextResponse.json({ ok: true, message: "Enquiry received." }, { status: 200 });
    }

    const { formType, ...rest } = parsed.data;
    const cleanData: Record<string, string | boolean> = {};
    for (const [k, v] of Object.entries(rest)) {
      if (k !== "honeypot") cleanData[k] = v;
    }

    await addSubmission({
      formType,
      data: cleanData,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your enquiry has been received and our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (err) {
    return handleApiError(err, "POST /api/enquiry");
  }
}
