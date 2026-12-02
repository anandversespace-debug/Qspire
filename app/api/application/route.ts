import { NextResponse } from "next/server";
import path from "path";
import { mkdir, writeFile } from "fs/promises";
import {
  ALLOWED_RESUME_EXTENSIONS,
  ALLOWED_RESUME_MIME_TYPES,
  MAX_RESUME_BYTES,
  candidateApplicationSchema,
} from "@/lib/validations/forms";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const honeypot = String(formData.get("honeypot") ?? "");
    if (honeypot) {
      return NextResponse.json({ ok: true, message: "Application received." }, { status: 200 });
    }

    const payload = {
      applicationType: String(formData.get("applicationType") ?? "candidate"),
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      educationOrRole: String(formData.get("educationOrRole") ?? ""),
      skills: String(formData.get("skills") ?? ""),
      experience: String(formData.get("experience") ?? ""),
      preferredLocation: String(formData.get("preferredLocation") ?? ""),
      consent: formData.get("consent") === "true",
      honeypot,
    };

    const parsed = candidateApplicationSchema.safeParse(payload);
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

    const file = formData.get("resume");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { ok: false, message: "Please attach your resume (PDF, DOC, or DOCX, max 5 MB)." },
        { status: 400 }
      );
    }

    if (file.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Resume file size must be 5 MB or less." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    const isAllowedExt = (ALLOWED_RESUME_EXTENSIONS as readonly string[]).includes(ext);
    const isAllowedMime =
      !file.type || (ALLOWED_RESUME_MIME_TYPES as readonly string[]).includes(file.type);

    if (!isAllowedExt || !isAllowedMime) {
      return NextResponse.json(
        { ok: false, message: "Only PDF, DOC, and DOCX resume files are accepted." },
        { status: 400 }
      );
    }

    // Store in private non-public directory; swap with private object storage (S3/R2/Blob) in production.
    const storageDir = path.join(process.cwd(), "storage", "resumes");
    await mkdir(storageDir, { recursive: true });
    const safeFilename = `${Date.now()}-${crypto.randomUUID()}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(storageDir, safeFilename), buffer);

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your application and resume have been received by our team.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to submit your application right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
