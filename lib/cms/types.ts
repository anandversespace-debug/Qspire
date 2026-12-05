export type UserRole = "admin" | "editor";

export interface CmsUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
}

export interface CmsUserRecord extends CmsUser {
  passwordHash: string;
}

export interface AdminSession {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  category?: "director" | "team";
  order: number;
  imageKey?: string;
  imageUrl?: string;
  updatedAt: string;
}

export interface SiteSettingsData {
  companyName: string;
  shortName: string;
  tagline: string;
  footerTagline: string;
  copyright: string;
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  address: string;
}

export interface PageContentData {
  homeHeroEyebrow: string;
  homeHeroHeading: string;
  homeHeroDescription: string;
  aboutHeroEyebrow: string;
  aboutHeroHeading: string;
  aboutHeroDescription: string;
  aboutWhoWeAre: string;
  aboutVision: string;
  aboutMission: string;
  aboutCtaHeading: string;
  aboutCtaDescription: string;
  careersOpeningsNotice: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: "Product Development" | "Trainings" | "Placements" | "HR Services" | "Company";
  author: string;
  excerpt: string;
  content: string;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: "Trainings" | "Placements" | "HR Services" | "Product Development" | "Operations";
  location: string;
  employmentType: "Full-Time" | "Part-Time" | "Contract" | "Internship";
  experience: string;
  description: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HeroSlideItem {
  id: string;
  caption: string;
  alt: string;
  order: number;
  imageKey?: string;
  imageUrl?: string;
  updatedAt: string;
}

export type SubmissionFormSlug =
  | "consultation"
  | "project"
  | "training"
  | "candidate"
  | "employer"
  | "hr"
  | "career";

export type SubmissionStatus = "new" | "in-review" | "contacted" | "archived";

export interface FormSubmission {
  id: string;
  formType: SubmissionFormSlug;
  status: SubmissionStatus;
  createdAt: string;
  data: Record<string, string | boolean>;
  resumeFile?: {
    s3Key: string;
    originalName: string;
    sizeBytes: number;
  };
}

export const FORM_DEFINITIONS: {
  slug: SubmissionFormSlug;
  title: string;
  description: string;
  sourcePage: string;
}[] = [
  {
    slug: "consultation",
    title: "Consultation & Contact Enquiries",
    description: "Call-back requests from Home and general enquiries from Contact.",
    sourcePage: "/ & /contact",
  },
  {
    slug: "project",
    title: "Product Development Enquiries",
    description: "Project consultations for web apps, websites, mobile apps and custom software.",
    sourcePage: "/services/product-development",
  },
  {
    slug: "training",
    title: "Training Interest Registrations",
    description: "Course, internship and project interest registrations.",
    sourcePage: "/services/trainings",
  },
  {
    slug: "candidate",
    title: "Placement Candidate Registrations",
    description: "Candidate profiles and resumes for IT and Non-IT placement support.",
    sourcePage: "/services/placements",
  },
  {
    slug: "employer",
    title: "Placement Employer Enquiries",
    description: "Employer hiring requirements and open role enquiries.",
    sourcePage: "/services/placements",
  },
  {
    slug: "hr",
    title: "HR Services Business Enquiries",
    description: "Recruitment, staffing and HR consulting business enquiries.",
    sourcePage: "/services/hr-services",
  },
  {
    slug: "career",
    title: "Careers Applications",
    description: "Job applications and resumes submitted for working with Qspire.",
    sourcePage: "/careers",
  },
];
