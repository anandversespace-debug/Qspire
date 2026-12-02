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
      {
        question: "What services does Qspire Techno Solutions provide?",
        answer:
          "Qspire operates across four core verticals: Product Development, Trainings, Placements, and HR Services.",
      },
      {
        question: "Do you offer study abroad or visa services?",
        answer:
          "No. Study abroad and visa services are not offered by Qspire Techno Solutions.",
      },
      {
        question: "What resume formats are accepted for Placements and Careers?",
        answer:
          "Resume uploads accept PDF, DOC, and DOCX files up to 5 MB and are stored in private access-controlled storage.",
      },
      {
        question: "How can businesses request a consultation or staffing support?",
        answer:
          "Businesses can submit requirements on the Product Development, HR Services, or Contact pages so the appropriate team can follow up.",
      },
      {
        question: "Where is Qspire Techno Solutions located?",
        answer:
          "Our office is located at House No. 1-255/A, First Floor, Sri Suhanya Hill View Abode, Perumallapalle, Tirupati–Chandragiri Road, Tirupati, Andhra Pradesh 517501, India.",
      },
    ],
  },
} as const;

export interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyDocument {
  title: string;
  slug: string;
  subtitle: string;
  sections: PolicySection[];
}

export const POLICY_PAGES = {
  draftNotice:
    "Draft for legal and management review — Confirm effective dates, retention periods, fees, and legal terms before final publication.",
  privacy: {
    title: "Privacy Policy",
    slug: "/privacy-policy",
    subtitle:
      "How Qspire Techno Solutions Pvt. Ltd. collects, uses, stores, and protects information submitted through this website.",
    sections: [
      {
        heading: "1. Overview and Scope",
        paragraphs: [
          "Qspire Techno Solutions Pvt. Ltd. respects your privacy and handles personal information submitted through our public website (including enquiry, consultation, training registration, placement, HR, and career application forms) in a responsible manner.",
        ],
      },
      {
        heading: "2. Information We Collect",
        paragraphs: [
          "We collect only the information you voluntarily provide when submitting forms or contacting our team:",
        ],
        bullets: [
          "Contact details: full name, email address, phone number, and business or company name where applicable.",
          "Service & project enquiries: service of interest, project goals, timelines, budget range, or staffing requirements.",
          "Training & placement details: educational qualifications, skills, experience, preferred courses, preferred location, and learning goals.",
          "Uploaded documents: resumes submitted in PDF, DOC, or DOCX format (maximum 5 MB) for Placements and Careers.",
        ],
      },
      {
        heading: "3. How We Use Your Information",
        paragraphs: [
          "Information submitted through this website is used solely to:",
        ],
        bullets: [
          "Respond to your enquiries, consultation requests, and support questions.",
          "Assess training eligibility, batch availability, and project requirements.",
          "Review candidate profiles and career applications for relevant opportunities.",
          "Coordinate employer and HR Services discussions when requested.",
          "Protect our forms against automated spam and abuse.",
        ],
      },
      {
        heading: "4. Resume Storage and Data Security",
        paragraphs: [
          "Uploaded resumes are validated for allowed file types and size on both client and server and are stored in private, non-public object storage accessible only to authorized administrators.",
          "We do not sell personal data or publish candidate resumes publicly.",
        ],
      },
      {
        heading: "5. Data Sharing and Retention",
        paragraphs: [
          "Information may be shared internally with the relevant Qspire team (Product Development, Trainings, Placements, or HR Services) and with prospective employers only in connection with placement or recruitment requests you have submitted.",
          "Before final publication, management will confirm specific data retention periods and third-party processor details.",
        ],
      },
      {
        heading: "6. Your Rights and Contact",
        paragraphs: [
          "To request access, correction, or deletion of information you have submitted, contact us at techno.contact@qspire.in or +91 8712418101, or write to our Tirupati office.",
        ],
      },
    ],
  } satisfies PolicyDocument,
  terms: {
    title: "Terms and Conditions",
    slug: "/terms",
    subtitle:
      "General terms governing the use of the Qspire Techno Solutions Pvt. Ltd. website and service enquiries.",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By accessing and using this website, you agree to comply with these Terms and Conditions and applicable laws. If you do not agree, please discontinue use of the site.",
        ],
      },
      {
        heading: "2. Scope of Website and Services",
        paragraphs: [
          "This website presents corporate information about Qspire Techno Solutions Pvt. Ltd. and our four service verticals: Product Development, Trainings, Placements, and HR Services.",
          "This site is an informational corporate portfolio and enquiry platform. It is not an online learning management system (LMS), e-commerce checkout, or automated job marketplace, and we do not provide study abroad or visa services.",
        ],
      },
      {
        heading: "3. Written Agreements and Commercial Terms",
        paragraphs: [
          "Submitting an enquiry or registration form on this website does not create a binding contract. Service scope, fees, deliverables, timelines, and responsibilities must be agreed in writing before an engagement begins.",
        ],
      },
      {
        heading: "4. Training Programs and Projects",
        paragraphs: [
          "Course summaries and listed durations (such as three to four months) are introductory and subject to batch confirmation. Learners participating in guided projects are expected to actively understand and contribute to their own work.",
        ],
      },
      {
        heading: "5. Placements and Employment Disclaimer",
        paragraphs: [
          "Training participation and placement assistance do not guarantee employment. Final hiring decisions depend solely on employer requirements, eligibility criteria, and candidate performance.",
        ],
      },
      {
        heading: "6. Intellectual Property and Acceptable Use",
        paragraphs: [
          "All Qspire brand marks, logos, text, and layout elements on this site belong to Qspire Techno Solutions Pvt. Ltd. and may not be reproduced or misused without prior written permission. You agree not to submit false information, malicious files, or automated spam through our forms.",
        ],
      },
      {
        heading: "7. Governing Law and Contact",
        paragraphs: [
          "These terms are governed by the laws of India. For questions, contact techno.contact@qspire.in.",
        ],
      },
    ],
  } satisfies PolicyDocument,
  refund: {
    title: "Refund Policy",
    slug: "/refund-policy",
    subtitle:
      "Guidelines regarding cancellations, fee adjustments, and refund requests across Qspire services.",
    sections: [
      {
        heading: "1. General Principle",
        paragraphs: [
          "Qspire Techno Solutions Pvt. Ltd. does not process online payments directly through this website. All commercial fees, schedules, and cancellation terms are communicated and agreed in writing prior to payment.",
          "No specific refund entitlement is represented by this draft until formally approved and dated by management.",
        ],
      },
      {
        heading: "2. Trainings and Workshops",
        paragraphs: [
          "Refund eligibility, batch transfer options, cancellation deadlines, and administrative deductions for training programs or workshops depend on the specific program terms communicated at the time of enrollment.",
        ],
      },
      {
        heading: "3. Product Development and HR Services",
        paragraphs: [
          "Commercial engagements for Product Development (web applications, websites, mobile apps, custom software, maintenance) and HR Services (recruitment, staffing, consulting) are governed by the milestone, retainer, or service agreement executed between Qspire and the client.",
        ],
      },
      {
        heading: "4. How to Request a Review",
        paragraphs: [
          "If you believe a refund or fee adjustment applies to your engagement, please submit a written request with your payment reference and reason to techno.contact@qspire.in or call +91 8712418101.",
        ],
      },
    ],
  } satisfies PolicyDocument,
  cookie: {
    title: "Cookie Policy",
    slug: "/cookie-policy",
    subtitle:
      "Information on how cookies and session storage are used on the Qspire Techno Solutions website.",
    sections: [
      {
        heading: "1. What Are Cookies?",
        paragraphs: [
          "Cookies are small text files placed on your device by a web browser to support essential site functionality, security, and user preferences.",
        ],
      },
      {
        heading: "2. Cookies Used on This Website",
        paragraphs: [
          "We keep cookie usage minimal:",
        ],
        bullets: [
          "Strictly Necessary Authentication Cookie (qspire_admin_session): An HttpOnly session cookie used exclusively when authorized administrators or editors sign in to the /admin CMS. Public website visitors do not receive authentication cookies.",
          "Analytics & Third-Party Tools: Any future analytics or embedded third-party tools and their consent controls will be documented here prior to activation.",
        ],
      },
      {
        heading: "3. Managing Cookie Preferences",
        paragraphs: [
          "You can inspect, block, or delete cookies at any time through your browser settings. Blocking strictly necessary cookies will prevent signing in to the /admin CMS.",
        ],
      },
      {
        heading: "4. Contact",
        paragraphs: [
          "For questions about this Cookie Policy, reach us at techno.contact@qspire.in.",
        ],
      },
    ],
  } satisfies PolicyDocument,
} as const;
