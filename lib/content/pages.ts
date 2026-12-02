export const CAREERS_CONTENT = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Careers", href: "/careers" },
  ],
  hero: {
    eyebrow: "Careers",
    heading: "Work With Qspire",
    description:
      "Interested in contributing to Product Development, Trainings, Placements or HR Services? Tell us about your experience and the kind of work you are seeking.",
  },
  openings: {
    heading: "Current Openings",
    description:
      "Contact our team for confirmed vacancies and application requirements.",
  },
  application: {
    heading: "Application",
    description:
      "Share your name, email, phone, preferred role, experience and resume.",
    buttonLabel: "Submit Application",
  },
} as const;

export const CONTACT_CONTENT = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    eyebrow: "Contact",
    heading: "Let's Talk",
    description:
      "Get in touch to discuss Product Development, Trainings, Placements or HR Services requirements. Select the service category that best matches your needs so your enquiry reaches the appropriate team.",
  },
  form: {
    heading: "Enquiry Form",
    description:
      "Share your details and select your service of interest so our team can respond.",
    buttonLabel: "Send Enquiry",
    serviceOptions: [
      "Product Development",
      "Trainings",
      "Placements",
      "HR Services",
      "General Enquiry",
    ] as const,
  },
} as const;

export const RESOURCES_CONTENT = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Resources", href: "/resources" },
  ],
  hero: {
    eyebrow: "Resources",
    heading: "Learning and Career Insights",
    description:
      "Explore practical guidance across our Services — including choosing a training program, preparing for placements, planning a digital product and understanding HR recruitment.",
  },
  articleTopics: {
    heading: "Suggested Article Topics",
    items: [
      {
        title: "How to choose a course",
        category: "Trainings",
        href: "/services/trainings",
      },
      {
        title: "Preparing your first resume",
        category: "Placements",
        href: "/services/placements",
      },
      {
        title: "Planning a web application",
        category: "Product Development",
        href: "/services/product-development",
      },
      {
        title: "Understanding recruitment requirements",
        category: "HR Services",
        href: "/services/hr-services",
      },
    ],
  },
  events: {
    heading: "Events",
    description:
      "Find upcoming workshops and learning sessions when schedules are announced. Contact us for information about future events.",
  },
  faqs: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "Who can enquire?",
        answer: "Students, professionals, institutions and businesses.",
      },
      {
        question: "How can I apply?",
        answer:
          "Select the relevant service under Services (Product Development, Trainings, Placements or HR Services) and submit its enquiry form, or reach us via Contact.",
      },
      {
        question: "Are jobs guaranteed?",
        answer: "No. Selection depends on employer requirements and candidate performance.",
      },
    ],
  },
} as const;

export const POLICY_PAGES = {
  draftNotice:
    "Draft for legal and management review — This page is a placeholder summary pending formal management and legal approval before final publication.",
  privacy: {
    title: "Privacy Policy",
    slug: "/privacy-policy",
    body: "We use information submitted through enquiry and application forms to respond to requests and assess relevant service requirements. Before publication, confirm the actual data collection, recipients, retention periods, security practices, user rights and contact process. Do not publish this draft as a final policy.",
  },
  terms: {
    title: "Terms and Conditions",
    slug: "/terms",
    body: "Service scope, fees, delivery timelines and responsibilities should be agreed in writing before an engagement begins. Training participation and placement assistance do not guarantee employment. Confirm all contractual terms and applicable legal requirements before publication.",
  },
  refund: {
    title: "Refund Policy",
    slug: "/refund-policy",
    body: "Refund eligibility, cancellation deadlines, processing timelines and exceptions must be established by management and communicated before payment. No specific refund entitlement is represented by this draft.",
  },
  cookie: {
    title: "Cookie Policy",
    slug: "/cookie-policy",
    body: "Document the cookies and analytics tools actually used by the website, their purposes and the available consent controls before publishing.",
  },
} as const;
