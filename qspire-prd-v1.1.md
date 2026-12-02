# Qspire Techno Solutions — Website Rebuild PRD

Version 1.1 | Corporate portfolio | Proposed implementation requirements

## Product goals and scope

Present the company, its four service verticals and leadership; generate qualified enquiries and career applications. Not an LMS, job marketplace or e-commerce site. Preserve the supplied navigation, logo and content scope. No study abroad or visa services. Management must approve factual claims and policies before launch.

## Design and technical requirements

Use Premium Minimal Corporate Editorial styling with Geist Sans and Geist Mono, logo-matching purple #19006C and orange #DD8540, white backgrounds and deep-purple sections. Use responsive layouts, generous whitespace and accessible controls. Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui, Radix UI, Base UI, GSAP/ScrollTrigger, Lucide React, React Hook Form and Zod are required. Motion is optional. See companion design-system-v1.1.md for detailed tokens and layouts.

## Required component and motion architecture (v1.1)

- shadcn/ui is the primary styled component layer. Use Radix UI for accessible navigation menus, dialogs, accordions, tabs and tooltips where appropriate; use Base UI for advanced controls such as comboboxes, selects and popovers where appropriate. Select one primitive implementation per component; do not nest competing focus managers or duplicate libraries for the same interaction.
- Wrap primitives in `components/ui/` with shared Qspire tokens, typed props and consistent focus, disabled, error and loading states. Keep corporate sections in `components/sections/`. Preserve keyboard navigation, accessible names, focus restoration and portal layering.
- GSAP and ScrollTrigger are the primary advanced animation tools. Use scoped client components, `useGSAP` or context cleanup, and remove triggers on unmount. Use CSS for hover/focus and Motion optionally for layout transitions; never animate the same property with two engines.
- Hero: staggered text/image reveal; services and leadership: subtle scroll reveal; images: mask reveal; navigation: short dropdown transitions; mobile drawer: slide/fade; FAQs: smooth expansion; verified statistics only: counters. Typical duration 150–600ms. Avoid scroll hijacking, blocking loaders and excessive parallax. Respect reduced motion and keep content visible without animation. Prefer transforms and opacity.
- Acceptance: test keyboard and touch interactions, focus trapping/restoration, reduced motion, responsive layouts, hydration and cleanup; verify no duplicated component implementations or animation conflicts. Target WCAG 2.2 AA and good Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile when field data is available).
- Terminology: Radix UI is assumed to be the intended meaning of “Redux UI”; Redux state management is not required for this public portfolio.

## Functional and non-functional acceptance

All navigation links and service routes must work. Forms must validate on client and server, show accessible errors, loading and success states, protect against spam and handle personal data securely. Resume uploads require server-side file type and size checks and private storage. Do not claim submission success before server confirmation. Implement metadata, canonical URLs, sitemap, robots configuration and meaningful semantic headings. Test mobile, tablet and desktop, keyboard navigation and reduced motion. Backend delivery/storage and retention arrangements require company approval; do not publish draft legal policies or unverified vacancies, fees or claims.

## Source content and page requirements

# Qspire Techno Solutions Pvt. Ltd. — Website Content Documentation

> **Scope:** Complete public website content pack structured around five main navigation items (`Home | About | Services | Careers | Contact`), with four core service categories under the **Services** dropdown (**Product Development**, **Trainings**, **Placements**, and **HR Services**). **Resources** and **Policy Pages** are linked from the footer. Study abroad and visa services are excluded.
>
> **Review Note:** Existing company facts and course names are based on https://qspiretechno.com/. Expanded service descriptions are proposed copy for the redesigned website. Management must confirm new capabilities, policies, fees, schedules, and availability before publishing.

---

## Table of Contents

1. [Global Navigation & Footer](#1-global-navigation--footer)
2. [Home](#2-home)
3. [About Us](#3-about-us)
4. [Services](#4-services)
   - [4.1 Product Development](#41-product-development)
   - [4.2 Trainings](#42-trainings)
   - [4.3 Placements](#43-placements)
   - [4.4 HR Services](#44-hr-services)
5. [Careers](#5-careers)
6. [Contact](#6-contact)
7. [Footer Pages](#7-footer-pages)
   - [7.1 Resources](#71-resources)
   - [7.2 Policy Pages (Drafts)](#72-policy-pages-drafts)

---

## 1. Global Navigation & Footer

### Main Navigation
`Home` | `About` | `Services` | `Careers` | `Contact`

### Services Dropdown

| Service Category | Sub-items |
| :--- | :--- |
| **Product Development** | Web Applications · Websites · Mobile Apps · Custom Software · Maintenance |
| **Trainings** | Engineering · Sciences · Courses · Internships · Projects |
| **Placements** | IT · Non-IT · Candidate Registration · Employer Enquiry |
| **HR Services** | Recruitment · Staffing · HR Consulting |

### Footer
- **Tagline:** Qspire Techno Solutions Pvt. Ltd. — Connecting technology, learning and career opportunities.
- **Quick Links:** About · Services · Resources · Careers · Contact
- **Support:** FAQs · Privacy Policy · Terms · Refund Policy · Cookie Policy
- **Copyright:** Qspire Techno Solutions Pvt. Ltd. All rights reserved.

---

## 2. Home

**Navigation Path:** `Home`

### Hero
**Build better technology. Learn practical skills. Find new opportunities.**

Qspire Techno Solutions brings technology, education and career support together. We help businesses develop digital products, learners build practical skills and employers connect with suitable talent.

- **Buttons:** `Explore Our Services` | `Contact Us`

### Our Services
Explore our four service categories:

#### Product Development
Turn your ideas into useful digital products. From web applications and websites to mobile apps, custom software and ongoing maintenance, we help you plan solutions around your users and business needs.
- **Offerings:** Web Applications · Websites · Mobile Apps · Custom Software · Maintenance
- **Button:** `Explore Product Development`

#### Trainings
Develop practical knowledge through engineering and sciences programs, structured courses, internships and guided projects that connect classroom learning with real work.
- **Offerings:** Engineering · Sciences · Courses · Internships · Projects
- **Button:** `Explore Trainings`

#### Placements
Prepare for your next career opportunity across IT and non-IT roles, register as a candidate or connect with our team for employer hiring requirements.
- **Offerings:** IT · Non-IT · Candidate Registration · Employer Enquiry
- **Button:** `Explore Placements`

#### HR Services
Find a workforce solution that fits your organization. Discuss recruitment, staffing and HR consulting requirements with our team.
- **Offerings:** Recruitment · Staffing · HR Consulting
- **Button:** `Explore HR Services`

### Featured Courses
Explore Data Science, Cloud Computing, Revit Architecture BIM, Construction Management, Medical Terminology and Clinical Research, Healthcare Management, Industrial Automation and Consumer Electronics–VLSI, and Tally with GST. The existing website lists each program as three to four months.
- **Button:** `View All Courses`

### Meet Our Leadership
Our directors, Dr. Srinivasa Rao Naraganti and Dr. Sujatha Naraganti, bring experience in industry, technology and education.
- **Button:** `About Us`

### How to Get Started
Tell us your goal, discuss suitable options with our team, and agree on the next steps for your project, training, placement or HR requirement.

### Request a Consultation
Have a question? Share your name, email, phone number and service of interest (Product Development, Trainings, Placements or HR Services) so our team can contact you.
- **Button:** `Request a Call Back`

---

## 3. About Us

**Navigation Path:** `About`

### Who We Are
Qspire Techno Solutions Pvt. Ltd. connects technical education and professional development with the needs of businesses and learners. Through our four service areas — Product Development, Trainings, Placements and HR Services — we bring technology, learning and workforce support together.

### Our Vision
We aim to help people and organizations grow through practical knowledge, useful technology and meaningful career opportunities.

### Our Mission
Our goal is to make learning relevant, support career preparation and help organizations find solutions that meet their needs.

### Our Leadership

#### Dr. Srinivasa Rao Naraganti — Director
He studied at NITK Surathkal and earned a master's degree in the United States. His background includes industrial experience, academic advisory work and support for skill development.

#### Dr. Sujatha Naraganti — Director
Her experience includes IT, mentoring learners and advising educational institutions. She received a Women Scientist Award from India's Department of Science and Technology, according to the existing company website.

### Our Values
We value practical learning, clear communication, responsible work and continuous improvement.

### Work With Us
Whether you are a learner, employer or business owner, explore our Services, check our Careers page or contact us to discuss your goals.
- **Buttons:** `Explore Services` | `Careers` | `Contact Us`

---

## 4. Services

### 4.1 Product Development

**Navigation Path:** `Services > Product Development`

#### Hero
**Digital products built around your needs**

A useful digital product should solve a real problem. We help you define your requirements and explore a solution that is easy to use and maintain.

#### Web Applications
Manage business activities through browser-based tools such as customer portals, dashboards and internal management systems. Start by identifying users, daily tasks and the information your application needs to handle.

#### Websites
Build a clear online presence that explains your services, helps visitors find information and makes it easy to contact your business.

#### Mobile Apps
Explore mobile solutions for customers, employees or everyday business activities. Discuss your target devices, required features and user experience before development begins.

#### Custom Software
When existing tools do not meet your needs, consider a tailored application that supports your specific workflow.

#### Maintenance
Keep your website and digital products useful through content updates, issue resolution and agreed maintenance activities.

#### Development Process
We begin with a requirements discussion, followed by scope and design, development, testing and delivery. Maintenance arrangements can be discussed separately.

#### Frequently Asked Questions
- **How much does a project cost?** Pricing depends on the scope and requirements.
- **Can I request updates to an existing website?** Share its current setup and the changes you need so the team can assess the work.

#### Discuss Your Project
Tell us your business name, contact details, project goals, preferred timeline and budget range.
- **Button:** `Request a Project Consultation`

---

### 4.2 Trainings

**Navigation Path:** `Services > Trainings`

#### Hero
**Learn skills that make a difference**

Build your knowledge through practical learning, guided exercises and project work. Explore programs across engineering and sciences based on your interests and career goals.

#### Engineering
Explore software, construction, architecture, electronics and automation-related learning paths. Programs help learners understand tools and concepts used in professional environments.

#### Sciences
Explore data, clinical research and healthcare-related subjects. Develop foundational knowledge and understand how it applies to real situations.

#### Courses
*The current website lists the following programs with a duration of three to four months each. The descriptions below are introductory summaries, not verified syllabi.*

| Course | Summary | Listed Duration | CTA |
| :--- | :--- | :--- | :--- |
| **Data Science** | Learn how data can be organized, explored and used to answer practical questions. | 3–4 months | `Enquire About This Course` |
| **Medical Terminology and Clinical Research** | Understand common medical language and the basic purpose of clinical research. | 3–4 months | `Enquire About This Course` |
| **Revit Architecture BIM** | Explore digital building models and how they support architectural planning. | 3–4 months | `Enquire About This Course` |
| **Industrial Automation and Consumer Electronics–VLSI** | Explore automation, electronic systems and integrated circuit design concepts. | 3–4 months | `Enquire About This Course` |
| **Construction Management** | Understand planning, coordination and resource management in construction projects. | 3–4 months | `Enquire About This Course` |
| **Cloud Computing** | Explore how computing resources and applications can be delivered through cloud services. | 3–4 months | `Enquire About This Course` |
| **Healthcare Management** | Learn about the organization and management of healthcare services. | 3–4 months | `Enquire About This Course` |
| **Tally with GST** | Explore accounting workflows and GST-related record keeping. | 3–4 months | `Enquire About This Course` |

#### Internships
Apply your learning in a practical setting. Ask about available internship fields, eligibility, tasks and mentoring arrangements.

#### Projects
Discuss your academic or practical project idea and explore guidance for planning, implementation and presentation. Learners should understand and participate in their own project work.

#### Learning Process
Choose a program, discuss eligibility and schedules, attend learning sessions, practice your skills and review your progress.

#### FAQs
Fees, batch dates, delivery modes and certification details depend on the program. Contact the team for current information.

#### Register Your Interest
Provide your name, contact details, qualification, preferred course and learning goals.
- **Button:** `Register Interest`

---

### 4.3 Placements

**Navigation Path:** `Services > Placements`

#### Hero
**Prepare for your next career opportunity**

Explore career opportunities that match your education, interests and skills. Placement support connects career preparation with the requirements of employers.

#### IT
Explore career paths in software development, testing, data, technical support and related technology roles. *These are illustrative job categories, not confirmed vacancies.*

#### Non-IT
Explore roles in operations, administration, sales, customer service and other business functions according to current employer requirements.

#### Career Preparation
Prepare a clear resume, review role requirements and practice communicating your skills during interviews.

#### Placement Process
Register your interest, share your qualifications and preferences, discuss suitable opportunities and participate in the employer's selection process.

#### Opportunities
Contact the team for current vacancies, eligibility criteria and application instructions. **Employment is not guaranteed.**

#### Candidate Registration
Share your name, contact details, education, skills, experience, preferred location and resume.
- **Button:** `Register as a Candidate`

#### Employer Enquiry
Tell us about your open roles, required skills and hiring timeline.
- **Button:** `Submit Employer Enquiry`

---

### 4.4 HR Services

**Navigation Path:** `Services > HR Services`

#### Hero
**Connect your business with the right talent**

Discuss your workforce needs with Qspire. Our proposed HR service offering focuses on helping organizations identify candidates and manage hiring requirements.

#### Recruitment
Define the role, required qualifications and experience. A structured recruitment process can help employers identify suitable candidates and coordinate interviews.

#### Staffing
Discuss permanent, temporary or project-based workforce requirements. The appropriate arrangement depends on your business needs and applicable rules.

#### HR Consulting
Explore support for hiring plans, role definitions, onboarding and workforce processes. Agree on the scope before work begins.

#### How We Work
Share your requirements, agree on the service scope, review suitable candidate profiles and coordinate selection and onboarding where applicable.

#### FAQs
- **Can businesses request multiple roles?** Share your complete hiring plan for assessment.
- **What are the fees?** Commercial terms depend on the agreed service.

#### Business Enquiry
Provide company name, contact person, email, phone, role requirements, staffing quantity and expected timeline.
- **Button:** `Submit HR Enquiry`

---

## 5. Careers

**Navigation Path:** `Careers`

### Work With Qspire
Interested in contributing to Product Development, Trainings, Placements or HR Services? Tell us about your experience and the kind of work you are seeking.

### Current Openings
Contact our team for confirmed vacancies and application requirements.

### Application
Share your name, email, phone, preferred role, experience and resume.
- **Button:** `Submit Application`

---

## 6. Contact

**Navigation Path:** `Contact`

### Let's Talk
Get in touch to discuss Product Development, Trainings, Placements or HR Services requirements. Select the service category that best matches your needs so your enquiry reaches the appropriate team.

### Contact Details
- **Email:** techno.contact@qspire.in
- **Phone:** +91 8712418101
- **Address:** House No. 1-255/A, First Floor, Sri Suhanya Hill View Abode, Perumallapalle, Tirupati–Chandragiri Road, Tirupati, Andhra Pradesh 517501, India.

### Enquiry Form
- **Fields:** Full name, email, phone, service of interest (`Product Development`, `Trainings`, `Placements`, `HR Services`, or `General Enquiry`), message, and consent to contact.
- **Button:** `Send Enquiry`

---

## 7. Footer Pages

### 7.1 Resources

**Navigation Path:** `Footer > Quick links > Resources` *(FAQs also linked under `Footer > Support`)*

#### Learning and Career Insights
Explore practical guidance across our Services — including choosing a training program, preparing for placements, planning a digital product and understanding HR recruitment.

#### Suggested Article Topics
- How to choose a course *(Trainings)*
- Preparing your first resume *(Placements)*
- Planning a web application *(Product Development)*
- Understanding recruitment requirements *(HR Services)*

#### Events
Find upcoming workshops and learning sessions when schedules are announced. Contact us for information about future events.

#### FAQs
- **Who can enquire?** Students, professionals, institutions and businesses.
- **How can I apply?** Select the relevant service under Services (Product Development, Trainings, Placements or HR Services) and submit its enquiry form, or reach us via Contact.
- **Are jobs guaranteed?** No. Selection depends on employer requirements and candidate performance.

---

### 7.2 Policy Pages (Drafts)

**Navigation Path:** `Footer > Support` (`Privacy Policy` · `Terms` · `Refund Policy` · `Cookie Policy`)

> **Important:** The sections below are placeholder drafts for legal and management review. Do not publish them as final legal policies.

#### Privacy Policy
We use information submitted through enquiry and application forms to respond to requests and assess relevant service requirements. Before publication, confirm the actual data collection, recipients, retention periods, security practices, user rights and contact process. Do not publish this draft as a final policy.

#### Terms and Conditions
Service scope, fees, delivery timelines and responsibilities should be agreed in writing before an engagement begins. Training participation and placement assistance do not guarantee employment. Confirm all contractual terms and applicable legal requirements before publication.

#### Refund Policy
Refund eligibility, cancellation deadlines, processing timelines and exceptions must be established by management and communicated before payment. No specific refund entitlement is represented by this draft.

#### Cookie Policy
Document the cookies and analytics tools actually used by the website, their purposes and the available consent controls before publishing.
