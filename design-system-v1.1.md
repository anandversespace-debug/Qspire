# Qspire Techno Solutions — Design System

**Version:** 1.1  
**Website type:** Corporate company portfolio  
**Design direction:** Premium Minimal Corporate Editorial  
**Tagline:** Empowering Skills. Enriching Careers.

## 1. Purpose and scope

Present Qspire as a professional technology, training, placement and HR services company. Prioritize brand credibility, clear capabilities and qualified enquiries. This is not an LMS, job marketplace, e-commerce store or dashboard. The public website must remain easy to navigate for businesses, institutions, students and professionals.

Source: supplied Qspire logo and website content documentation. The design specifications below are proposed implementation decisions, not existing company brand standards.

## 2. Brand identity

Preserve the original logo, proportions, colors and tagline. Use the original artwork on white backgrounds; do not recolor, stretch, crop or apply effects. Maintain clear space of at least 16px around the logo. Use a separately approved compact logo for mobile and favicon; do not render the entire wide wordmark as a tiny favicon. Obtain an approved reverse logo before using it on dark surfaces.

The visual language combines Vercel-inspired typography, precise grids, subtle borders and generous whitespace with Qspire's purple and orange identity. Avoid copying Vercel's branding or monochrome palette.

## 3. Color system

The base purple and orange are logo-matching values adopted from the earlier design direction; supporting shades are proposed. Validate against original vector brand artwork if available.

| Token | HEX | Usage |
|---|---|---|
| Primary | #19006C | Primary buttons, brand headings, links |
| Primary hover | #32127D | Interactive hover |
| Primary deep | #100047 | Footer, dark sections |
| Accent | #DD8540 | Orange highlights and decoration |
| Accent text | #A65318 | Accessible orange text on white |
| Background | #FFFFFF | Main canvas |
| Surface | #F8F7FC | Alternate sections |
| Surface accent | #F5F2FC | Lavender panels |
| Foreground | #171329 | Main text |
| Muted foreground | #555467 | Supporting text |
| Border | #E5E1EE | Decorative borders |
| Input border | #827C90 | Visible control boundaries |
| Success | #15803D | Success feedback |
| Warning | #B45309 | Warnings |
| Error | #B91C1C | Errors |
| Info | #1D4ED8 | Information |

### Brand scales

| Shade | Purple | Orange |
|---|---|---|
| 50 | #F5F2FC | #FFF7F0 |
| 100 | #EAE5F7 | #FCEBDD |
| 200 | #D4C9EE | #F8D5B8 |
| 300 | #B09ADD | #F0B98C |
| 400 | #8768C6 | #E79E65 |
| 500 | #6240AC | #DD8540 |
| 600 | #48258F | #C56A28 |
| 700 | #32127D | #A65318 |
| 800 | #19006C | #824014 |
| 900 | #100047 | #602D0D |

Use approximately 60% white/neutral, 30% purple and 10% orange as a visual guideline, not a rigid quota. Use white text on deep purple, dark text on brand orange, and dark orange for small accent text on white. Never use color alone to communicate status. Light theme only; dark purple sections are intentional brand surfaces, not a separate dark mode.

## 4. Typography — Geist

Use **Geist Sans** throughout the website and **Geist Mono** sparingly for section indexes, technical labels and numerical details. Retain the original logo lettering. Do not use Inter or Plus Jakarta Sans.

| Role | Desktop | Mobile | Weight | Tracking | Line height |
|---|---:|---:|---:|---|---:|
| Display | 72px | 40px | 700 | -0.05em | 1.08 |
| H1 | 56px | 36px | 600 | -0.04em | 1.12 |
| H2 | 48px | 32px | 600 | -0.04em | 1.15 |
| H3 | 32px | 24px | 600 | -0.03em | 1.25 |
| H4 | 24px | 20px | 600 | -0.02em | 1.3 |
| H5 | 20px | 18px | 500 | -0.02em | 1.4 |
| Body large | 18px | 16px | 400 | -0.01em | 1.65 |
| Body | 16px | 16px | 400 | normal | 1.7 |
| Navigation | 14px | 16px | 500 | normal | 1.5 |
| Button | 14px | 14px | 500 | normal | 1.4 |
| Caption | 12px | 12px | 400 | normal | 1.5 |
| Mono label | 12px | 12px | 500 | 0.08em | 1.5 |

Use sentence case for headings and buttons. Reserve uppercase for short eyebrow labels. Limit long paragraphs to roughly 65–75 characters per line. Use one semantic H1 per page and sequential heading levels. Use fluid sizes between mobile and desktop.

## 5. Layout and spacing

Use a 4px base unit with an 8px major rhythm. Spacing tokens: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 128px.

| Property | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| Grid columns | 4 | 8 | 12 |
| Page gutter | 20px | 32px | 48px |
| Grid gap | 16px | 24px | 32px |
| Section padding (vertical) | 56px | 80px | 96–120px |
| Header height | 64px | 72px | 80px |
| Card padding | 20px | 24px | 24–32px |

Maximum container width: 1440px including gutters. Reading width: 720px. Breakpoints: 640, 768, 1024, 1280, 1536px. Use mobile-first layouts; no horizontal overflow at 320px. Use asymmetric editorial layouts on desktop and logical stacked content on mobile.

### Shape and elevation

Buttons and inputs: 6–8px radius; cards: 8–12px; images: 12px; pills only for meaningful compact metadata. Prefer 1px borders over shadows. Use a soft shadow only for elevated menus or hover states, e.g. `0 8px 24px rgb(25 0 108 / 8%)`.

## 6. Component specifications

| Component | Design and behavior |
|---|---|
| Header | Sticky white surface, original logo, five navigation items, Get in Touch CTA; subtle bottom border |
| Services mega menu | Four grouped categories, accessible keyboard navigation, click/tap support, Escape closes and restores focus |
| Mobile navigation | Drawer with expandable service groups, focus management and scroll lock |
| Hero | Eyebrow, large Geist heading, short supporting copy, primary/secondary CTA, authentic imagery; no carousel |
| Inner page banner | Breadcrumb, H1, concise introduction, optional image |
| Section heading | Optional mono index, H2, short supporting copy |
| Primary button | Purple background, white text, 48px minimum preferred height, 6–8px radius |
| Secondary button | White or transparent with purple border and text |
| Accent button | Orange background with dark text; use sparingly |
| Text link | Purple text, arrow where useful, underline on hover and focus |
| Service showcase | Icon or image, heading, concise description, relevant CTA; four services share one brand palette |
| Program showcase | Course title, short description, verified duration, enquiry link; no shopping or checkout UI |
| Leadership profile | Approved portrait, name, designation and verified biography |
| Case study | Optional verified project, challenge, approach, outcome; hide if unavailable |
| Statistics | Optional verified figures only; no invented counters |
| Partner logos | Optional approved assets and permission; hide if unavailable |
| Testimonials | Optional authentic approved quotes; hide if unavailable |
| Process timeline | Numbered steps, clear titles and descriptions; stack vertically on mobile |
| FAQ | Accessible accordion with visible focus and expanded state |
| Forms | Persistent labels, required markers, help text, inline errors, consent, loading and success states |
| File upload | Resume uploads where required; show allowed formats/size based on backend policy; validate server-side |
| CTA banner | Deep purple surface, white heading, orange accent, high-contrast action |
| Footer | Deep purple, company identity, service links, resources, contact and legal links |

### Interaction states

Every interactive component supports default, hover, focus-visible, active and disabled states as applicable. Buttons must show loading without shifting layout and prevent duplicate submissions. Use a visible 3px focus outline with offset and a contrasting outline on dark surfaces. Errors must include text, not just a red border. Preserve form values on recoverable errors. Do not show success until the backend confirms submission.

## 7. Website information architecture

Main navigation: **Home | About | Services | Careers | Contact**.

Services dropdown:
- Product Development: Web Applications, Websites, Mobile Apps, Custom Software, Maintenance.
- Trainings: Engineering, Sciences, Courses, Internships, Projects.
- Placements: IT, Non-IT, Candidate Registration, Employer Enquiry.
- HR Services: Recruitment, Staffing, HR Consulting.

Resources, FAQs, Privacy Policy, Terms, Refund Policy and Cookie Policy belong in the footer. Study abroad and visa services are excluded.

## 8. Page design blueprints

### Home `/`

Header → corporate hero → company introduction → four service showcases → featured programs/capabilities → leadership → how to get started → consultation CTA → footer. Optional verified differentiators, industries and case studies may be added only with approved content. Primary CTA: Explore Our Services; secondary: Contact Us.

### About `/about`

Inner hero → who we are → vision and mission → leadership profiles → values → work with us CTA. Use approved director portraits and biographies.

### Product Development `/services/product-development`

Hero → web applications, websites, mobile apps, custom software and maintenance showcases → development process → FAQ → project consultation form. Avoid unverified technology partnerships or project outcomes.

### Trainings `/services/trainings`

Hero → engineering and sciences → professional program showcase → internships and projects → learning process → FAQ → register interest. Display the eight documented programs with their listed 3–4 month duration, subject to confirmation. No course cart, LMS or student dashboard.

### Placements `/services/placements`

Hero → IT and non-IT capability sections → career preparation → placement process → opportunities notice → candidate registration and employer enquiry. No employment guarantees or unverified vacancies.

### HR Services `/services/hr-services`

Hero → recruitment, staffing and HR consulting → working process → FAQ → business enquiry. Keep commercial terms subject to agreed scope.

### Careers `/careers`

Company introduction → confirmed openings or honest empty state → application form. No invented job listings.

### Contact `/contact`

Contact details → enquiry form → optional verified map → response guidance. Use the approved company contact information from the content documentation.

### Resources and policy pages

Resources: editorial article cards, events when confirmed, FAQs. Policies: restrained reading layout, clear headings and effective date only when approved. Do not publish placeholder legal drafts as final policies.

## 9. Photography and iconography

Use authentic corporate, technology, engineering, education and workplace photography. Prefer approved company images over stock. Do not imply stock models are actual employees. Use consistent natural lighting and neutral color grading. Hero images may use 4:3 or 3:4 crops; service images 16:9 or 4:3; portraits 4:5. Provide meaningful alt text; decorative images use empty alt text.

Use Lucide React outline icons with consistent 1.5–2px stroke, 16px inline, 20–24px controls and 32–40px service icons. Avoid emoji as interface icons, excessive gradients, glassmorphism, neon, and decorative dashboard widgets.

## 10. Motion

| Interaction | Duration | Behavior |
|---|---:|---|
| Button/link hover | 150–200ms | Color transition |
| Card hover | 200ms | Up to 4px lift, subtle border/shadow |
| Dropdown | 180ms | Fade and small translation |
| Mobile drawer | 250ms | Slide |
| Accordion | 250ms | Expand/collapse |
| Hero entry | 400–500ms | Subtle fade/translate |
| Section reveal | 300–400ms | Optional once-only reveal |

Use CSS transitions by default and GSAP only for selected editorial motion. Avoid scroll hijacking, parallax-heavy effects and blocking intro animations. Respect `prefers-reduced-motion`; content must remain visible without JavaScript animation.

## 11. Accessibility and quality

Target WCAG 2.2 AA. Validate actual rendered contrast (4.5:1 normal text, 3:1 large text and relevant UI boundaries), keyboard navigation, focus visibility, zoom/reflow and screen reader labels. Use semantic landmarks, skip link, meaningful links and accessible dialogs. Prefer 44px touch targets. Ensure status announcements and error summaries where appropriate. Test at 320, 375, 768, 1024, 1440 and 1920px. Verify all links, form states and navigation paths. Optimize images, avoid layout shifts and lazy-load below-fold assets. Accessibility compliance is a target, not a verified result.

## 12. Implementation — Next.js and Tailwind CSS v4

Required stack: Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui, Radix UI, Base UI, Lucide React, GSAP with ScrollTrigger, React Hook Form and Zod. Motion is optional for layout transitions. Style shadcn components to match the corporate design rather than using default dashboard aesthetics.

### `app/layout.tsx`

```tsx
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable} antialiased`}>{children}</body>
    </html>
  );
}
```

### `app/globals.css`

```css
@import "tailwindcss";
:root {
  --background: #ffffff;
  --foreground: #171329;
  --primary: #19006c;
  --primary-foreground: #ffffff;
  --primary-hover: #32127d;
  --secondary: #dd8540;
  --secondary-foreground: #171329;
  --brand-deep: #100047;
  --brand-accent-text: #a65318;
  --surface: #f8f7fc;
  --surface-accent: #f5f2fc;
  --muted: #f8f7fc;
  --muted-foreground: #555467;
  --card: #ffffff;
  --card-foreground: #171329;
  --popover: #ffffff;
  --popover-foreground: #171329;
  --accent: #f5f2fc;
  --accent-foreground: #19006c;
  --border: #e5e1ee;
  --input: #827c90;
  --ring: #19006c;
  --destructive: #b91c1c;
  --success: #15803d;
  --warning: #b45309;
  --info: #1d4ed8;
  --radius: 0.5rem;
  --container-max: 1440px;
  --section-space: clamp(56px, 8vw, 120px);
  --page-gutter: clamp(20px, 4vw, 48px);
}
@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-hover: var(--primary-hover);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-destructive: var(--destructive);
  --color-brand-deep: var(--brand-deep);
  --color-brand-accent-text: var(--brand-accent-text);
  --color-surface: var(--surface);
  --color-surface-accent: var(--surface-accent);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-info: var(--info);
  --radius-sm: calc(var(--radius) - 2px);
  --radius-md: var(--radius);
  --radius-lg: calc(var(--radius) + 4px);
}
body { font-family: var(--font-geist-sans), sans-serif; background: var(--background); color: var(--foreground); }
h1,h2,h3,h4,h5,h6 { font-weight: 600; line-height: 1.15; letter-spacing: -0.03em; }
p { line-height: 1.7; }
.site-container { width: 100%; max-width: var(--container-max); margin-inline: auto; padding-inline: var(--page-gutter); }
.site-section { padding-block: var(--section-space); }
.display-heading { font-size: clamp(40px, 5.5vw, 72px); font-weight: 700; letter-spacing: -0.05em; line-height: 1.08; }
:focus-visible { outline: 3px solid var(--ring); outline-offset: 3px; }
.brand-dark { --ring: #f0b98c; background: var(--brand-deep); color: white; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

### Suggested component organization

```text
components/
  ui/                 # Accessible primitives
  layout/             # Header, mega menu, mobile nav, footer
  sections/           # Hero, overview, expertise, leadership, CTA
  services/           # Service and program showcases, process
  forms/              # Enquiry, candidate, employer, career forms
  shared/             # Section heading, breadcrumb, image, FAQ
app/
  layout.tsx
  globals.css
  page.tsx
  about/page.tsx
  services/[slug]/page.tsx
  careers/page.tsx
  contact/page.tsx
  resources/page.tsx
```

## 13. Acceptance checklist

- [ ] Original logo and purple/orange identity retained.
- [ ] Geist Sans and Geist Mono loaded consistently.
- [ ] Corporate portfolio presentation across all pages.
- [ ] Four service categories and five main navigation items retained.
- [ ] Shared tokens used instead of arbitrary component colors and spacing.
- [ ] Responsive navigation, forms and page sections tested.
- [ ] Keyboard, contrast and reduced-motion checks completed.
- [ ] Company facts, images, statistics and policies approved before publication.
- [ ] No fake testimonials, vacancies, client logos or guarantees.
- [ ] Production form delivery and error handling verified.

## 14. Design governance

This document is the proposed implementation source of truth for visual design. Keep content governed by the supplied website content documentation and management approval. Update shared tokens before introducing local exceptions. New components must reuse the existing typography, spacing and color system. The website has not yet been implemented or tested as part of this document.


## 15. Required component and motion architecture (v1.1)

- shadcn/ui is the primary styled component layer. Use Radix UI for accessible navigation menus, dialogs, accordions, tabs and tooltips where appropriate; use Base UI for advanced controls such as comboboxes, selects and popovers where appropriate. Select one primitive implementation per component; do not nest competing focus managers or duplicate libraries for the same interaction.
- Wrap primitives in `components/ui/` with shared Qspire tokens, typed props and consistent focus, disabled, error and loading states. Keep corporate sections in `components/sections/`. Preserve keyboard navigation, accessible names, focus restoration and portal layering.
- GSAP and ScrollTrigger are the primary advanced animation tools. Use scoped client components, `useGSAP` or context cleanup, and remove triggers on unmount. Use CSS for hover/focus and Motion optionally for layout transitions; never animate the same property with two engines.
- Hero: staggered text/image reveal; services and leadership: subtle scroll reveal; images: mask reveal; navigation: short dropdown transitions; mobile drawer: slide/fade; FAQs: smooth expansion; verified statistics only: counters. Typical duration 150–600ms. Avoid scroll hijacking, blocking loaders and excessive parallax. Respect reduced motion and keep content visible without animation. Prefer transforms and opacity.
- Acceptance: test keyboard and touch interactions, focus trapping/restoration, reduced motion, responsive layouts, hydration and cleanup; verify no duplicated component implementations or animation conflicts. Target WCAG 2.2 AA and good Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile when field data is available).
- Terminology: Radix UI is assumed to be the intended meaning of “Redux UI”; Redux state management is not required for this public portfolio.
