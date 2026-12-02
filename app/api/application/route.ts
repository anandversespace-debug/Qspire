import { NextResponse } from "next/server";
import path from "path";
import {
  ALLOWED_RESUME_EXTENSIONS,
  ALLOWED_RESUME_MIME_TYPES,
  MAX_RESUME_BYTES,
  candidateApplicationSchema,
} from "@/lib/validations/forms";
import { addSubmission } from "@/lib/cms/store";
import { deleteResumeFromS3, uploadResumeToS3 } from "@/lib/storage/s3";
import { ApiError, handleApiError } from "@/lib/api/errors";

export async function POST(request: Request) {
  let uploadedS3Key: string | null = null;

  try {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "Invalid multipart form submission.");
    }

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
      throw new ApiError(
        400,
        "Please check the highlighted fields and try again.",
        parsed.error.flatten().fieldErrors
      );
    }

    const file = formData.get("resume");
    if (!(file instanceof File) || file.size === 0) {
      throw new ApiError(400, "Please attach your resume (PDF, DOC, or DOCX, max 5 MB).");
    }

    if (file.size > MAX_RESUME_BYTES) {
      throw new ApiError(400, "Resume file size must be 5 MB or less.");
    }

    const ext = path.extname(file.name).toLowerCase();
    const isAllowedExt = (ALLOWED_RESUME_EXTENSIONS as readonly string[]).includes(ext);
    const isAllowedMime =
      !file.type || (ALLOWED_RESUME_MIME_TYPES as readonly string[]).includes(file.type);

    if (!isAllowedExt || !isAllowedMime) {
      throw new ApiError(400, "Only PDF, DOC, and DOCX resume files are accepted.");
    }

    const s3Key = `resumes/${Date.now()}-${crypto.randomUUID()}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    const contentType =
      file.type ||
      (ext === ".pdf"
        ? "application/pdf"
        : ext === ".docx"
        ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        : "application/msword");

    await uploadResumeToS3({
      key: s3Key,
      body: buffer,
      contentType,
    });
    uploadedS3Key = s3Key;

    const { applicationType, ...rest } = parsed.data;
    await addSubmission({
      formType: applicationType,
      data: {
        fullName: rest.fullName,
        email: rest.email,
        phone: rest.phone,
        educationOrRole: rest.educationOrRole,
        skills: rest.skills,
        experience: rest.experience,
        preferredLocation: rest.preferredLocation,
        consent: rest.consent,
      },
      resumeFile: {
        s3Key,
        originalName: file.name,
        sizeBytes: file.size,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your application and resume have been received by our team.",
      },
      { status: 200 }
    );
  } catch (err) {
    // Clean up orphaned S3 object if DB save failed after S3 upload succeeded
    if (uploadedS3Key) {
      try {
        await deleteResumeFromS3(uploadedS3Key);
      } catch {
        // Ignore cleanup failure
      }
    }
    return handleApiError(err, "POST /api/application");
  }
}
