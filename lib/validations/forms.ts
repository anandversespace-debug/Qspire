import { z } from "zod";

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;
export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number.")
  .max(20, "Phone number is too long.");

const consentSchema = z.boolean().refine((v) => v === true, {
  message: "Please confirm your consent so our team can contact you.",
});

export const consultationSchema = z.object({
  formType: z.literal("consultation"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: phoneSchema,
  serviceOfInterest: z.enum([
    "Product Development",
    "Trainings",
    "Placements",
    "HR Services",
    "General Enquiry",
  ]),
  message: z.string().trim().max(2000).optional().default(""),
  consent: consentSchema,
  honeypot: z.string().max(0).optional().default(""),
});

export const projectEnquirySchema = z.object({
  formType: z.literal("project"),
  businessName: z.string().trim().min(2, "Please enter your business name.").max(120),
  fullName: z.string().trim().min(2, "Please enter a contact name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: phoneSchema,
  projectGoals: z.string().trim().min(10, "Please describe your project goals.").max(2500),
  preferredTimeline: z.string().trim().min(2, "Please specify a preferred timeline.").max(100),
  budgetRange: z.string().trim().min(2, "Please specify an estimated budget range.").max(100),
  consent: consentSchema,
  honeypot: z.string().max(0).optional().default(""),
});

export const trainingInterestSchema = z.object({
  formType: z.literal("training"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: phoneSchema,
  qualification: z.string().trim().min(2, "Please enter your qualification.").max(150),
  preferredCourse: z.string().trim().min(2, "Please select a preferred course.").max(150),
  learningGoals: z.string().trim().min(5, "Please share your learning goals.").max(2000),
  consent: consentSchema,
  honeypot: z.string().max(0).optional().default(""),
});

export const employerEnquirySchema = z.object({
  formType: z.literal("employer"),
  companyName: z.string().trim().min(2, "Please enter your company name.").max(120),
  contactPerson: z.string().trim().min(2, "Please enter a contact person.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: phoneSchema,
  openRoles: z.string().trim().min(2, "Please list the open roles.").max(1000),
  requiredSkills: z.string().trim().min(2, "Please specify required skills.").max(1000),
  hiringTimeline: z.string().trim().min(2, "Please specify your hiring timeline.").max(120),
  consent: consentSchema,
  honeypot: z.string().max(0).optional().default(""),
});

export const hrEnquirySchema = z.object({
  formType: z.literal("hr"),
  companyName: z.string().trim().min(2, "Please enter your company name.").max(120),
  contactPerson: z.string().trim().min(2, "Please enter a contact person.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: phoneSchema,
  roleRequirements: z.string().trim().min(5, "Please describe the role requirements.").max(2000),
  staffingQuantity: z.string().trim().min(1, "Please specify staffing quantity.").max(50),
  expectedTimeline: z.string().trim().min(2, "Please specify expected timeline.").max(120),
  consent: consentSchema,
  honeypot: z.string().max(0).optional().default(""),
});

export const enquiryUnionSchema = z.discriminatedUnion("formType", [
  consultationSchema,
  projectEnquirySchema,
  trainingInterestSchema,
  employerEnquirySchema,
  hrEnquirySchema,
]);

export const candidateApplicationSchema = z.object({
  applicationType: z.enum(["candidate", "career"]),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: phoneSchema,
  educationOrRole: z
    .string()
    .trim()
    .min(2, "Please enter your education or preferred role.")
    .max(200),
  skills: z.string().trim().max(500).optional().default(""),
  experience: z.string().trim().min(1, "Please specify your experience.").max(200),
  preferredLocation: z.string().trim().max(150).optional().default(""),
  consent: consentSchema,
  honeypot: z.string().max(0).optional().default(""),
});

export type EnquiryPayload = z.infer<typeof enquiryUnionSchema>;
export type CandidateApplicationPayload = z.infer<typeof candidateApplicationSchema>;
