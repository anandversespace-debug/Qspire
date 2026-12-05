export const PRODUCT_DEVELOPMENT_CONTENT = {
  slug: "product-development",
  title: "Product Development",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Product Development", href: "/services/product-development" },
  ],
  hero: {
    eyebrow: "Services · Product Development",
    heading: "Digital products built around your needs",
    description:
      "A useful digital product should solve a real problem. We help you define your requirements and explore a solution that is easy to use and maintain.",
  },
  offerings: [
    {
      id: "web-applications",
      title: "Web Applications",
      description:
        "Manage business activities through browser-based tools such as customer portals, dashboards and internal management systems. Start by identifying users, daily tasks and the information your application needs to handle.",
      extendedDescription:
        "We design and build structured web applications tailored to how your team actually works—centralizing data entry, approvals, reporting, and customer interactions in a single secure interface accessible from any modern browser.",
      highlights: [
        "Role-based portals for customers, staff, and administrators",
        "Operational dashboards with structured search, filtering, and status tracking",
        "Form workflows, document uploads, and database-backed record management",
        "Responsive layouts built for desktop and mobile browser access",
      ],
      whoItIsFor:
        "Organizations replacing scattered spreadsheets or manual registers with a centralized, reliable web platform.",
      engagementNote:
        "Engagements begin with a requirements discussion to map user roles, workflows, and data models.",
    },
    {
      id: "websites",
      title: "Websites",
      description:
        "Build a clear online presence that explains your services, helps visitors find information and makes it easy to contact your business.",
      extendedDescription:
        "A corporate website should communicate credibility within seconds. We structure your pages around clear service hierarchies, fast page loads, accessible navigation, and conversion-ready enquiry forms so prospective clients can reach the right team effortlessly.",
      highlights: [
        "Clean information architecture tailored to your services and audience",
        "Mobile-first responsive design with accessible keyboard and screen-reader support",
        "Search-friendly metadata, structured schema, and clear call-to-action flows",
        "Optional CMS integration so your team can update copy, events, or openings",
      ],
      whoItIsFor:
        "Businesses, institutions, and growing teams launching a new digital presence or modernizing an outdated site.",
      engagementNote:
        "Share your existing site (if any), target audience, and key pages needed to get started.",
    },
    {
      id: "mobile-apps",
      title: "Mobile Apps",
      description:
        "Explore mobile solutions for customers, employees or everyday business activities. Discuss your target devices, required features and user experience before development begins.",
      extendedDescription:
        "Whether you need a customer-facing companion app or an internal field-operations tool, we help define the core user journeys, offline or notification needs, and device targets before writing code so the final product stays focused and maintainable.",
      highlights: [
        "Discovery and scoping around Android, iOS, or cross-platform requirements",
        "Streamlined mobile user interfaces designed for touch ergonomics",
        "Secure API integration with your existing web backend or database",
        "Testing across target screen sizes and device capabilities prior to release",
      ],
      whoItIsFor:
        "Businesses looking to put customer services, bookings, or workforce workflows directly in users' hands.",
      engagementNote:
        "We review target platforms, core features, and timeline expectations during initial discovery.",
    },
    {
      id: "custom-software",
      title: "Custom Software",
      description:
        "When existing tools do not meet your needs, consider a tailored application that supports your specific workflow.",
      extendedDescription:
        "Off-the-shelf software often forces teams to adapt their operations to rigid templates. Custom software is engineered around your exact business rules, approval chains, reporting formats, and integration requirements.",
      highlights: [
        "Workflow automation tailored to your internal processes and business rules",
        "Custom data models, validation, and role-based access controls",
        "Integration with existing storage, email, or third-party service APIs",
        "Modular architecture designed for future feature expansion",
      ],
      whoItIsFor:
        "Organizations with specialized operational workflows, compliance tracking, or multi-step internal processes.",
      engagementNote:
        "Scope, deliverables, and milestones are documented and agreed upon before development begins.",
    },
    {
      id: "maintenance",
      title: "Maintenance",
      description:
        "Keep your website and digital products useful through content updates, issue resolution and agreed maintenance activities.",
      extendedDescription:
        "Launching a digital product is only the first step. Ongoing maintenance keeps your site accurate, resolves bugs promptly, applies routine dependency or security updates, and ensures your forms and integrations continue running smoothly.",
      highlights: [
        "Scheduled content, service page, and media updates",
        "Bug investigation, issue resolution, and functional fixes",
        "Routine health checks for forms, links, and server/database connectivity",
        "Incremental UI or feature enhancements under agreed scope",
      ],
      whoItIsFor:
        "Businesses with live websites or web applications that need dependable post-launch care without a full-time in-house team.",
      engagementNote:
        "Maintenance arrangements and response expectations are discussed and agreed separately.",
    },
  ],
  process: {
    heading: "Development Process",
    description:
      "We begin with a requirements discussion, followed by scope and design, development, testing and delivery. Maintenance arrangements can be discussed separately.",
    steps: [
      { step: "01", title: "Requirements Discussion", description: "Understand users, daily tasks and business objectives." },
      { step: "02", title: "Scope & Design", description: "Define deliverables, architecture and user experience." },
      { step: "03", title: "Development", description: "Build the application around agreed specifications." },
      { step: "04", title: "Testing & Delivery", description: "Verify functionality and deploy the completed solution." },
      { step: "05", title: "Ongoing Maintenance", description: "Optional content updates and issue resolution discussed separately." },
    ],
  },
  faqs: [
    {
      question: "How much does a project cost?",
      answer: "Pricing depends on the scope, features, and technical requirements agreed during discovery.",
    },
    {
      question: "Can I request updates to an existing website?",
      answer:
        "Yes. Share its current setup and the changes you need so the team can assess the work.",
    },
    {
      question: "What types of digital products do you build?",
      answer:
        "We work on browser-based web applications, corporate websites, mobile apps, custom workflow software, and ongoing maintenance.",
    },
    {
      question: "How does a typical project start?",
      answer:
        "Every engagement begins with a requirements discussion to understand your users, daily tasks, and goals, followed by scope definition and design.",
    },
    {
      question: "Do you provide post-delivery maintenance?",
      answer:
        "Yes. Content updates, issue resolution, and ongoing maintenance arrangements can be discussed and agreed separately.",
    },
    {
      question: "What details should I share in a project enquiry?",
      answer:
        "Share your business name, contact details, project goals, preferred timeline, and estimated budget range using the form below.",
    },
  ],
  enquiry: {
    heading: "Discuss Your Project",
    description:
      "Tell us your business name, contact details, project goals, preferred timeline and budget range.",
    buttonLabel: "Request a Project Consultation",
  },
} as const;

export const TRAININGS_CONTENT = {
  slug: "trainings",
  title: "Trainings",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Trainings", href: "/services/trainings" },
  ],
  hero: {
    eyebrow: "Services · Trainings",
    heading: "Learn skills that make a difference",
    description:
      "Build your knowledge through practical learning, guided exercises and project work. Explore programs across engineering and sciences based on your interests and career goals.",
  },
  tracks: [
    {
      id: "engineering",
      title: "Engineering Courses",
      description:
        "Explore software, construction, architecture, electronics and automation-related learning paths. Programs help learners understand tools and concepts used in professional environments.",
      extendedDescription:
        "Our Engineering Courses bridge academic theory and practical industry workflows. Learners work through structured concepts in cloud infrastructure, building information modeling (BIM), construction coordination, and industrial automation/VLSI so they can speak confidently about real tools and project deliverables.",
      highlights: [
        "Hands-on exposure to industry-relevant software, workflows, and terminology",
        "Structured guidance from fundamentals to applied case scenarios",
        "Alignment with engineering disciplines including Cloud, Civil/BIM, and Electronics",
        "Progress reviews and practical exercises to build technical confidence",
      ],
      whoItIsFor:
        "Engineering students, recent graduates, and technical learners seeking structured, practice-oriented skill development.",
    },
    {
      id: "sciences",
      title: "Science Courses",
      description:
        "Explore data, clinical research and healthcare-related subjects. Develop foundational knowledge and understand how it applies to real situations.",
      extendedDescription:
        "Our Science Courses are designed for learners interested in data analysis, clinical research documentation, medical terminology, and healthcare operations. Each program emphasizes clarity, ethical awareness, and practical understanding of how scientific and healthcare teams operate.",
      highlights: [
        "Foundational training in Data Science, Medical Terminology, and Clinical Research",
        "Practical exercises focused on organizing, interpreting, and documenting information",
        "Clear orientation on clinical research workflows and healthcare data",
        "Supportive mentoring to help science graduates transition into industry roles",
      ],
      whoItIsFor:
        "Life sciences, pharmacy, healthcare, and analytical graduates preparing for data or scientific-sector careers.",
    },
    {
      id: "management-courses",
      title: "Management Courses",
      description:
        "Build practical management and coordination capabilities across healthcare administration, construction planning, and business operations.",
      extendedDescription:
        "Our Management Courses focus on real-world operational coordination, resource planning, and service delivery management. Learners develop structured thinking around scheduling, team coordination, documentation, and organizational workflows.",
      highlights: [
        "Practical grounding in Healthcare Management and Construction Management",
        "Resource planning, scheduling, and cross-team coordination workflows",
        "Case-based exercises reflecting real operational decision-making",
        "Preparation for supervisory, coordinator, and management-trainee roles",
      ],
      whoItIsFor:
        "Graduates, aspiring coordinators, and working professionals seeking structured management and operational skills.",
    },
    {
      id: "commerce-courses",
      title: "Commerce Courses",
      description:
        "Develop job-ready accounting, GST compliance, and financial record-keeping skills for modern business and finance teams.",
      extendedDescription:
        "Our Commerce Courses equip learners with practical accounting and taxation workflows used daily by businesses—covering Tally with GST, ledger management, invoicing, and statutory record-keeping.",
      highlights: [
        "Hands-on accounting workflows with Tally and GST record-keeping",
        "Practical training on invoicing, ledgers, reconciliation, and tax compliance",
        "Clear understanding of day-to-day commercial and finance documentation",
        "Guided exercises designed for accounts, billing, and finance support roles",
      ],
      whoItIsFor:
        "Commerce graduates, accounting aspirants, and business learners preparing for finance and accounts roles.",
    },
  ],
  coursesNote:
    "The current website lists the following programs with a duration of three to four months each. The descriptions below are introductory summaries, not verified syllabi.",
  courses: [
    {
      title: "Data Science",
      summary: "Learn how data can be organized, explored and used to answer practical questions.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Medical Terminology and Clinical Research",
      summary: "Understand common medical language and the basic purpose of clinical research.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Revit Architecture BIM",
      summary: "Explore digital building models and how they support architectural planning.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Industrial Automation and Consumer Electronics–VLSI",
      summary: "Explore automation, electronic systems and integrated circuit design concepts.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Construction Management",
      summary: "Understand planning, coordination and resource management in construction projects.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Cloud Computing",
      summary: "Explore how computing resources and applications can be delivered through cloud services.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Healthcare Management",
      summary: "Learn about the organization and management of healthcare services.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
    {
      title: "Tally with GST",
      summary: "Explore accounting workflows and GST-related record keeping.",
      duration: "3–4 months",
      ctaLabel: "Enquire About This Course",
    },
  ],
  practical: [
    {
      id: "on-job-training",
      title: "On Job Training",
      description:
        "Gain hands-on workplace exposure by applying technical and operational skills directly in real-world workflows under guided supervision.",
      extendedDescription:
        "On Job Training helps bridge the gap between classroom concepts and day-to-day professional execution. Participants observe and contribute to structured tasks, learn workplace communication norms, and build practical familiarity with real tools and deadlines.",
      highlights: [
        "Supervised exposure to live operational or technical workflows",
        "Practical application of concepts learned in foundational courses",
        "Guidance on workplace documentation, collaboration, and quality standards",
        "Regular feedback to help learners identify strengths and areas to improve",
      ],
      whoItIsFor:
        "Graduates and trainees who want structured, supervised workplace practice before stepping into full-time roles.",
      engagementNote:
        "Availability, duration, and eligibility depend on current program schedules and domain requirements.",
    },
    {
      id: "skill-based-courses",
      title: "Skill Based Courses",
      description:
        "Focused, job-relevant training modules designed to build practical competence in high-demand tools, technologies and industry practices.",
      extendedDescription:
        "Our skill-based courses focus on specific competencies employers look for—whether in cloud computing, data science, architectural BIM, accounting with GST, or healthcare management—using guided exercises and structured practice rather than rote theory.",
      highlights: [
        "Targeted curriculum aligned with specific technical or functional roles",
        "Guided hands-on exercises to reinforce each core concept",
        "Flexible alignment across Engineering, Sciences, and business workflows",
        "Clear explanation of prerequisites, schedules, and delivery modes before enrollment",
      ],
      whoItIsFor:
        "Students, job seekers, and working professionals looking to upskill or reskill in a focused domain.",
      engagementNote:
        "Contact our team to confirm current batch dates, delivery mode, and program details.",
    },
    {
      id: "apprenticeship",
      title: "Apprenticeship",
      description:
        "Structured apprenticeship pathways combining mentored practice and workplace readiness to help learners transition smoothly into industry roles.",
      extendedDescription:
        "Apprenticeship pathways provide longer-horizon, mentored learning where participants build consistency, technical discipline, and domain readiness through sustained practice alongside experienced guides.",
      highlights: [
        "Mentored progression from foundational tasks to independent execution",
        "Emphasis on professional habits, accountability, and problem-solving",
        "Domain-aligned practice across technical and operational tracks",
        "Periodic progress check-ins to support career readiness",
      ],
      whoItIsFor:
        "Early-career learners seeking structured, mentored workplace preparation over an extended learning cycle.",
      engagementNote:
        "Eligibility, track availability, and mentoring arrangements are confirmed upon enquiry.",
    },
  ],
  process: {
    heading: "Learning Process",
    description:
      "Choose a program, discuss eligibility and schedules, attend learning sessions, practice your skills and review your progress.",
    steps: [
      { step: "01", title: "Choose a Program", description: "Select a course or track aligned with your goals." },
      { step: "02", title: "Eligibility & Schedules", description: "Discuss prerequisites, batch timing and delivery mode." },
      { step: "03", title: "Learning Sessions", description: "Attend structured classes and guided exercises." },
      { step: "04", title: "Practice & Review", description: "Apply your skills through projects and review progress." },
    ],
  },
  faqs: [
    {
      question: "What are the fees, batch dates, delivery modes and certification details?",
      answer:
        "Fees, batch dates, delivery modes and certification details depend on the program. Contact the team for current information.",
    },
    {
      question: "What is the typical duration of the listed courses?",
      answer:
        "The eight documented courses (including Data Science, Cloud Computing, Revit Architecture BIM, Construction Management, Medical Terminology and Clinical Research, Healthcare Management, Industrial Automation and Consumer Electronics–VLSI, and Tally with GST) are listed at three to four months each, subject to confirmation.",
    },
    {
      question: "Who can apply for Engineering and Sciences programs?",
      answer:
        "Students, graduates, and working professionals interested in building practical skills can register their interest and discuss eligibility with our team.",
    },
    {
      question: "Do trainings include practical exercises or on-job training?",
      answer:
        "Yes. Programs focus on practical learning, skill-based courses, on-job training and apprenticeship pathways where learners actively build workplace readiness.",
    },
    {
      question: "Are apprenticeships and on-job training available separately from courses?",
      answer:
        "Yes. You can enquire about available on-job training, skill-based courses and apprenticeship opportunities through the registration form.",
    },
    {
      question: "Does completing a training program guarantee a job?",
      answer:
        "No. Training programs focus on skill development and practical readiness; employment is not guaranteed.",
    },
  ],
  enquiry: {
    heading: "Register Your Interest",
    description:
      "Provide your name, contact details, qualification, preferred course and learning goals.",
    buttonLabel: "Register Interest",
  },
} as const;

export const PLACEMENTS_CONTENT = {
  slug: "placements",
  title: "Placements",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Placements", href: "/services/placements" },
  ],
  hero: {
    eyebrow: "Services · Placements",
    heading: "Prepare for your next career opportunity",
    description:
      "Explore career opportunities that match your education, interests and skills. Placement support connects career preparation with the requirements of employers.",
  },
  categories: [
    {
      id: "it",
      title: "IT Jobs",
      description:
        "Explore career paths in software development, testing, data, technical support and related technology roles. These are illustrative job categories, not confirmed vacancies.",
      extendedDescription:
        "Technology employers look for candidates who can clearly explain their technical foundations, projects, and problem-solving approach. Our IT placement support helps candidates align their resumes and preparation with current hiring expectations across software and data teams.",
      highlights: [
        "Support for roles spanning software development, QA testing, data, and IT support",
        "Resume structuring focused on verifiable skills, tools, and project work",
        "Orientation on technical screening and interview expectations",
        "Alignment with current employer requirements when openings arise",
      ],
      whoItIsFor:
        "Computer science, IT, and engineering graduates or trained candidates seeking technology roles.",
      engagementNote:
        "Note: Employment is not guaranteed; selection depends on employer requirements and candidate performance.",
    },
    {
      id: "non-it",
      title: "Non-IT Jobs",
      description:
        "Explore roles in operations, administration, sales, customer service and other business functions according to current employer requirements.",
      extendedDescription:
        "Businesses across healthcare, construction, finance, and services rely on dependable operational and client-facing professionals. We help Non-IT candidates present their qualifications, communication strengths, and domain readiness clearly to hiring organizations.",
      highlights: [
        "Coverage across operations, administration, coordination, sales, and customer support",
        "Guidance on highlighting domain knowledge, reliability, and communication skills",
        "Matching candidate profiles with location preferences and employer criteria",
        "Transparent communication on role expectations and selection steps",
      ],
      whoItIsFor:
        "Graduates and experienced professionals from business, sciences, commerce, and operational backgrounds.",
      engagementNote:
        "Note: Employment is not guaranteed; opportunities depend on active employer demand.",
    },
    {
      id: "career-guidance",
      title: "Career Guidance",
      description:
        "Receive structured guidance on career pathways, role alignment, resume presentation and interview readiness tailored to your background and goals.",
      extendedDescription:
        "Choosing the right role is just as important as preparing for interviews. Our Career Guidance sessions help candidates evaluate their academic background, identify skill gaps, target realistic job families, and communicate their strengths clearly to employers.",
      highlights: [
        "One-on-one review of academic background, skills, and career interests",
        "Practical feedback on resume clarity, formatting, and project descriptions",
        "Interview preparation covering common behavioral and role-specific questions",
        "Actionable recommendations on skill-building where gaps are identified",
      ],
      whoItIsFor:
        "Fresh graduates, career switchers, and job seekers looking for clear direction before applying.",
      engagementNote:
        "Register your candidate profile to schedule a career guidance discussion with our team.",
    },
    {
      id: "placement-abroad",
      title: "Placement Abroad",
      description:
        "Explore international career opportunities and employer-aligned placement support for candidates seeking roles outside India, subject to employer requirements and eligibility.",
      extendedDescription:
        "Candidates interested in international careers need profiles that meet global employer standards and clear role criteria. We assist with profile evaluation, role alignment, and coordination with international employer requirements where available.",
      highlights: [
        "Profile readiness review against international employer expectations",
        "Role-aligned resume preparation for overseas hiring processes",
        "Guidance on matching qualifications and experience to available international openings",
        "Clear, transparent communication on eligibility and selection criteria",
      ],
      whoItIsFor:
        "Qualified candidates with relevant skills and experience exploring overseas employment opportunities.",
      engagementNote:
        "Note: Qspire does not offer study abroad or visa services; placement support is strictly subject to employer requirements and candidate eligibility.",
    },
  ],
  preparation: {
    heading: "Career Preparation",
    description:
      "Prepare a clear resume, review role requirements and practice communicating your skills during interviews.",
  },
  process: {
    heading: "Placement Process",
    description:
      "Register your interest, share your qualifications and preferences, discuss suitable opportunities and participate in the employer's selection process.",
    steps: [
      { step: "01", title: "Register Interest", description: "Submit your profile, qualifications and preferences." },
      { step: "02", title: "Career Preparation", description: "Prepare your resume and review role expectations." },
      { step: "03", title: "Discuss Opportunities", description: "Explore openings aligned with your skills and location." },
      { step: "04", title: "Employer Selection", description: "Participate in the employer's interview and selection process." },
    ],
  },
  opportunities: {
    heading: "Opportunities",
    description:
      "Contact the team for current vacancies, eligibility criteria and application instructions. Employment is not guaranteed.",
  },
  faqs: [
    {
      question: "Are jobs or placements guaranteed after registration?",
      answer:
        "No. Employment is not guaranteed. Selection depends on employer requirements and candidate performance.",
    },
    {
      question: "What types of roles are covered under Placements?",
      answer:
        "We support career preparation across illustrative IT categories (software development, testing, data, technical support) and Non-IT functions (operations, administration, sales, customer service) based on current employer requirements.",
    },
    {
      question: "What resume file formats are accepted?",
      answer:
        "You can upload your resume in PDF, DOC, or DOCX format (maximum file size 5 MB).",
    },
    {
      question: "How can employers submit hiring requirements?",
      answer:
        "Employers can use the Employer Enquiry form on this page to share open roles, required skills, and hiring timelines.",
    },
  ],
  candidateRegistration: {
    id: "candidate-registration",
    heading: "Candidate Registration",
    description:
      "Share your name, contact details, education, skills, experience, preferred location and resume.",
    buttonLabel: "Register as a Candidate",
  },
  employerEnquiry: {
    id: "employer-enquiry",
    heading: "Employer Enquiry",
    description: "Tell us about your open roles, required skills and hiring timeline.",
    buttonLabel: "Submit Employer Enquiry",
  },
} as const;

export const HR_SERVICES_CONTENT = {
  slug: "hr-services",
  title: "HR Services",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "HR Services", href: "/services/hr-services" },
  ],
  hero: {
    eyebrow: "Services · HR Services",
    heading: "Connect your business with the right talent",
    description:
      "Discuss your workforce needs with Qspire. Our proposed HR service offering focuses on helping organizations identify candidates and manage hiring requirements.",
  },
  offerings: [
    {
      id: "recruitment",
      title: "Recruitment",
      description:
        "Define the role, required qualifications and experience. A structured recruitment process can help employers identify suitable candidates and coordinate interviews.",
      extendedDescription:
        "Hiring the right person starts with a clear job brief. We work with your hiring managers to understand role responsibilities, must-have skills, and timeline expectations—then source, screen, and shortlist candidates so your team spends time only with qualified applicants.",
      highlights: [
        "Role intake and qualification criteria alignment with hiring managers",
        "Candidate sourcing and initial screening against technical or functional requirements",
        "Shortlist presentation with clear candidate summaries",
        "Interview scheduling and feedback coordination through offer stage",
      ],
      whoItIsFor:
        "Growing businesses and HR teams looking for structured, reliable candidate shortlisting.",
      engagementNote:
        "Commercial terms and recruitment scope are agreed upon before sourcing begins.",
    },
    {
      id: "staffing",
      title: "Staffing",
      description:
        "Discuss permanent, temporary or project-based workforce requirements. The appropriate arrangement depends on your business needs and applicable rules.",
      extendedDescription:
        "Workforce demand often fluctuates across project cycles, seasonal peaks, and expansion phases. Our Staffing solutions help organizations scale capacity responsibly—whether for permanent hires, fixed-term project teams, or ongoing operational support.",
      highlights: [
        "Support for permanent, temporary, and project-based staffing models",
        "Workforce planning aligned with headcount, timeline, and budget goals",
        "Candidate onboarding coordination and documentation readiness",
        "Flexible scaling as project or operational demands evolve",
      ],
      whoItIsFor:
        "Organizations managing project-driven workloads, multi-role hiring, or rapid team expansion.",
      engagementNote:
        "Arrangements are structured according to your business requirements and applicable regulations.",
    },
    {
      id: "payroll",
      title: "Payroll",
      description:
        "Streamline salary processing, statutory deductions, payslip management and compliance-ready payroll administration tailored to your workforce.",
      extendedDescription:
        "Accurate, timely payroll is essential for employee trust and regulatory compliance. We support organizations with structured payroll administration—helping reduce manual calculation errors, organize attendance and deduction inputs, and maintain clean payroll records.",
      highlights: [
        "Monthly salary calculation, attendance/leave input coordination, and payout summaries",
        "Statutory deduction tracking and compliance-ready payroll documentation",
        "Structured payslip generation and employee payroll query support",
        "Confidential handling of compensation and workforce records",
      ],
      whoItIsFor:
        "Small and mid-sized businesses seeking dependable, organized payroll administration.",
      engagementNote:
        "Share your team size and payroll requirements to agree on a tailored service scope.",
    },
  ],
  process: {
    heading: "How We Work",
    description:
      "Share your requirements, agree on the service scope, review suitable candidate profiles and coordinate selection, onboarding and payroll support where applicable.",
    steps: [
      { step: "01", title: "Share Requirements", description: "Outline open roles, qualifications and hiring timeline." },
      { step: "02", title: "Agree on Scope", description: "Define recruitment, staffing or payroll terms." },
      { step: "03", title: "Review Profiles", description: "Evaluate shortlisted candidates against role criteria." },
      { step: "04", title: "Selection & Onboarding", description: "Coordinate interviews, selection and onboarding support." },
    ],
  },
  faqs: [
    {
      question: "Can businesses request multiple roles?",
      answer: "Yes. Share your complete hiring plan for assessment.",
    },
    {
      question: "What are the fees?",
      answer: "Commercial terms depend on the agreed service scope.",
    },
    {
      question: "What is the difference between Recruitment and Staffing?",
      answer:
        "Recruitment focuses on identifying and shortlisting candidates for your roles, while Staffing addresses permanent, temporary, or project-based workforce requirements depending on business needs and applicable rules.",
    },
    {
      question: "Do you provide payroll management support?",
      answer:
        "Yes. Our Payroll offering supports salary processing, statutory compliance coordination and workforce payroll administration once the scope is agreed.",
    },
    {
      question: "How do we begin an HR Services engagement?",
      answer:
        "Submit the Business Enquiry form below with your company name, contact person, role requirements, staffing quantity, and expected timeline.",
    },
  ],
  enquiry: {
    heading: "Business Enquiry",
    description:
      "Provide company name, contact person, email, phone, role requirements, staffing quantity and expected timeline.",
    buttonLabel: "Submit HR Enquiry",
  },
} as const;
