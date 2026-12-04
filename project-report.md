# Qspire Techno Solutions — Project Report

**Project Name:** `qspire-website`  
**Version:** `1.1.0`  
**Tech Stack:** Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS v4 · MongoDB · AWS S3 · Argon2 · Zod · React Hook Form · GSAP · Radix UI  

---

## 1. Executive Summary

`qspire-website` is a full-stack corporate web platform and custom Content Management System (CMS) built for **Qspire Techno Solutions Pvt. Ltd.**. It serves two primary functions:
1. **Public Corporate & Service Platform:** Showcases four core service verticals (*Product Development*, *Trainings*, *Placements*, and *HR Services*), leadership profiles, company blog, resources/FAQs, careers, and legal/policy pages.
2. **Internal Admin & Lead Management CMS:** Provides a role-based admin portal (`/admin`) to manage blog articles, leadership profiles, page copy, site settings, user accounts, and incoming lead/resume submissions.

---

## 2. Architecture & Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.0.0` (App Router) + React `19.1.0` | Server Components, API Route Handlers, Edge Middleware, SEO metadata |
| **Language** | TypeScript `5.8.3` | End-to-end type safety across UI, forms, CMS models, and API routes |
| **Styling & UI** | Tailwind CSS v4 + Radix UI + `class-variance-authority` | Accessible, composable UI primitives and responsive design system |
| **Animations** | GSAP `3.13.0` (`@gsap/react` + `ScrollTrigger`) | GPU-accelerated scroll reveals with `prefers-reduced-motion` support |
| **Forms & Validation** | React Hook Form `7.56.4` + Zod `4.6.7` | Shared client/server schema validation and discriminated unions |
| **Database** | MongoDB (`mongodb` `7.9.1`) | Persistent storage for CMS content, submissions, sessions, rate limits, and audit logs |
| **Object Storage** | AWS SDK (`@aws-sdk/client-s3`) | Secure private storage for uploaded candidate/career resumes |
| **Security & Auth** | `argon2` (`argon2id`) + Web Crypto (`HMAC-SHA256`) | Password hashing, timing-safe verification, and dual-layer session validation |

---

## 3. Directory & Module Breakdown

```text
├── app/
│   ├── page.tsx, about/, services/, blog/, resources/, careers/, contact/   # Public pages
│   ├── cookie-policy/, privacy-policy/, refund-policy/, terms/              # Policy pages
│   ├── admin/ (blog, forms/[type], leadership, login, pages, settings, users) # Admin CMS UI
│   ├── setup/                                                               # Initial admin setup flow
│   ├── api/
│   │   ├── enquiry/route.ts         # Unified POST handler for 5 enquiry form types
│   │   ├── application/route.ts     # Multipart resume upload + S3 + DB persistence
│   │   ├── media/[key]/             # Controlled media/asset retrieval
│   │   ├── setup/route.ts           # Bootstrap setup endpoint
│   │   └── admin/                   # Protected CMS & submission APIs
│   ├── llms.txt/route.ts            # Dynamic AI-crawler summary endpoint
│   ├── opengraph-image.tsx          # Dynamic OpenGraph image generation
│   ├── robots.ts & sitemap.ts       # Dynamic SEO crawl directives
├── components/
│   ├── admin/                       # AdminShell, BlogManager, SubmissionsManager, etc.
│   ├── forms/                       # 6 specialized forms + shared FormField wrapper
│   ├── layout/                      # Header, Footer, PublicShell
│   ├── services/                    # TrainingsClient interactive views
│   ├── shared/                      # Reveal (GSAP), JsonLd, FaqAccordion, ProcessTimeline
│   └── ui/                          # Radix-backed UI primitives
├── lib/
│   ├── api/errors.ts                # Centralized ApiError & handleApiError utility
│   ├── cms/                         # auth.ts, security.ts, store.ts, types.ts, users.ts
│   ├── db/mongodb.ts                # Serverless-safe globalThis MongoClient cache
│   ├── storage/s3.ts                # S3 put/get/delete helpers
│   ├── validations/forms.ts         # Zod schemas & enquiryUnionSchema
│   └── seo.ts                       # Structured metadata helpers
├── middleware.ts                    # Edge session verification & RBAC route guard
└── next.config.ts                   # Externalizes argon2; AVIF/WebP image optimization
```

---

## 4. Key Engineering Features

### 4.1 Defense-in-Depth Authentication & RBAC
- **Dual-Layer Session Verification:**
  - `middleware.ts` validates HMAC-SHA256 signed session cookies at the Edge using Web Crypto (`crypto.subtle`) for zero-latency route protection on `/admin/*` and `/api/admin/*`.
  - Server handlers (`lib/cms/auth.ts`, `lib/cms/security.ts`) verify a SHA-256 hashed session token (`tokenHash`) against the MongoDB `sessions` collection, enabling immediate session revocation on logout or password/role updates.
- **Argon2id Password Hashing & Timing Protection:**
  - Hashes passwords with `argon2.argon2id` (`memoryCost: 65536`, `timeCost: 3`, `parallelism: 1`) and supports backward-compatible `scrypt` verification with automatic rehash detection.
  - Uses `verifyDummyPassword` for constant-time rejection when an unknown email is submitted.
- **Rate Limiting & Audit Trail:**
  - MongoDB TTL-indexed `login_attempts` collection enforces sliding-window limits (15-minute window, max 5 account failures / 30 IP attempts).
  - Administrative actions are recorded in `audit_logs`.
- **Role-Based Access Control (RBAC):**
  - Supports `admin` and `editor` roles. `middleware.ts` restricts `editor` accounts strictly to `/admin/blog` and `/api/admin/blog`.

### 4.2 Unified Form & Validation Pipeline
- **7 Supported Submission Types:** `consultation`, `project`, `training`, `candidate`, `employer`, `hr`, and `career`.
- **Discriminated Union Validation:** `enquiryUnionSchema` in `lib/validations/forms.ts` validates all 5 non-file enquiry types through a single endpoint (`POST /api/enquiry`).
- **Bot Mitigation:** Every form includes a `honeypot` field; bots filling it receive a silent `200 OK` without writing to MongoDB.
- **Standardized Error Handling:** `lib/api/errors.ts` (`ApiError`, `parseJsonBody`, `handleApiError`) returns consistent JSON error shapes and field-level Zod errors.

### 4.3 Secure S3 Resume Upload Pipeline
- `POST /api/application` (`app/api/application/route.ts`) processes `multipart/form-data` submissions for `candidate` and `career` applications.
- **Server-Side File Validation:** Enforces a **5 MB** cap (`MAX_RESUME_BYTES`), extension allowlist (`.pdf`, `.doc`, `.docx`), and MIME type checks.
- **Safe Key Generation & Rollback:** Stores files under randomized UUID keys (`resumes/<timestamp>-<uuid>.<ext>`) via `lib/storage/s3.ts`, and executes `deleteResumeFromS3` cleanup if database persistence fails after upload.

### 4.4 Serverless-Safe Database Layer
- `lib/db/mongodb.ts` caches the `MongoClient` promise on `globalThis` with `serverSelectionTimeoutMS: 3000` and clears the cached promise on connection failure, preventing connection leaks across Next.js hot reloads and serverless invocations.

### 4.5 Accessible Motion, SEO & AI-Readiness (GEO)
- **Motion:** `components/shared/Reveal.tsx` wraps GSAP `ScrollTrigger` animations using only `transform` and `opacity`, honors `prefers-reduced-motion: reduce`, and cleans up triggers on unmount.
- **SEO:** Dynamic `sitemap.ts`, `robots.ts`, `JsonLd.tsx` structured data, and dynamic `opengraph-image.tsx` generation (including per-blog-post OG images).
- **AI Discovery (`/llms.txt`):** `app/llms.txt/route.ts` dynamically serves a structured Markdown overview of Qspire's services, courses, leadership, and published blog posts for LLM crawlers.

---

## 5. Quality & Verification Scripts

Defined in `package.json`:
- `npm run dev` — Start local Next.js development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint (`eslint .`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

---

## 6. Future Enhancements (Roadmap Ideas)
- **Distributed Edge Rate Limiting:** Offload login/enquiry rate limiting to Redis/Upstash for multi-region Edge enforcement.
- **Automated E2E Testing:** Add Playwright test suites covering form submissions, S3 upload mocks, and admin RBAC flows.
- **Presigned S3 Uploads:** Transition large file uploads to short-lived S3 presigned URLs to reduce API route memory overhead.
