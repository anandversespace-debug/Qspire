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
    },
    {
      id: "websites",
      title: "Websites",
      description:
        "Build a clear online presence that explains your services, helps visitors find information and makes it easy to contact your business.",
    },
    {
      id: "mobile-apps",
      title: "Mobile Apps",
      description:
        "Explore mobile solutions for customers, employees or everyday business activities. Discuss your target devices, required features and user experience before development begins.",
    },
    {
      id: "custom-software",
      title: "Custom Software",
      description:
        "When existing tools do not meet your needs, consider a tailored application that supports your specific workflow.",
    },
    {
      id: "maintenance",
      title: "Maintenance",
      description:
        "Keep your website and digital products useful through content updates, issue resolution and agreed maintenance activities.",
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
      title: "Engineering",
      description:
        "Explore software, construction, architecture, electronics and automation-related learning paths. Programs help learners understand tools and concepts used in professional environments.",
    },
    {
      id: "sciences",
      title: "Sciences",
      description:
        "Explore data, clinical research and healthcare-related subjects. Develop foundational knowledge and understand how it applies to real situations.",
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
      id: "internships",
      title: "Internships",
      description:
        "Apply your learning in a practical setting. Ask about available internship fields, eligibility, tasks and mentoring arrangements.",
    },
    {
      id: "projects",
      title: "Projects",
      description:
        "Discuss your academic or practical project idea and explore guidance for planning, implementation and presentation. Learners should understand and participate in their own project work.",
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
      question: "Do trainings include practical exercises or projects?",
      answer:
        "Yes. Programs focus on practical learning, guided exercises, and project work where learners actively participate in their own implementation and presentation.",
    },
    {
      question: "Are internships available separately from courses?",
      answer:
        "Yes. You can enquire about available internship fields, eligibility, tasks, and mentoring arrangements through the registration form.",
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
      title: "IT",
      description:
        "Explore career paths in software development, testing, data, technical support and related technology roles. These are illustrative job categories, not confirmed vacancies.",
    },
    {
      id: "non-it",
      title: "Non-IT",
      description:
        "Explore roles in operations, administration, sales, customer service and other business functions according to current employer requirements.",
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
    },
    {
      id: "staffing",
      title: "Staffing",
      description:
        "Discuss permanent, temporary or project-based workforce requirements. The appropriate arrangement depends on your business needs and applicable rules.",
    },
    {
      id: "hr-consulting",
      title: "HR Consulting",
      description:
        "Explore support for hiring plans, role definitions, onboarding and workforce processes. Agree on the scope before work begins.",
    },
  ],
  process: {
    heading: "How We Work",
    description:
      "Share your requirements, agree on the service scope, review suitable candidate profiles and coordinate selection and onboarding where applicable.",
    steps: [
      { step: "01", title: "Share Requirements", description: "Outline open roles, qualifications and hiring timeline." },
      { step: "02", title: "Agree on Scope", description: "Define recruitment, staffing or consulting terms." },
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
      question: "Do you support role definitions and onboarding?",
      answer:
        "Yes. Our HR Consulting offering covers hiring plans, role definitions, onboarding, and workforce processes once the scope is agreed.",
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
