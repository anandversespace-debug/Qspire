export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceDropdownCategory {
  title: string;
  slug: string;
  href: string;
  description: string;
  subItems: { label: string; href: string }[];
}

export const SITE_META = {
  companyName: "Qspire Techno Solutions Pvt. Ltd.",
  shortName: "QSpire Techno",
  tagline: "Empowering Skills. Enriching Careers.",
  footerTagline:
    "Qspire Techno Solutions Pvt. Ltd. — Connecting technology, learning and career opportunities.",
  copyright: "Qspire Techno Solutions Pvt. Ltd. All rights reserved.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://qspiretechno.com",
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Events", href: "/events" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_DROPDOWN: NavItem[] = [
  { label: "Who We Are", href: "/about/who-we-are" },
  { label: "Directors", href: "/about/directors" },
  { label: "Our Team", href: "/about/our-team" },
  { label: "Vision and Mission", href: "/about/vision-mission" },
];

export const SERVICES_DROPDOWN: ServiceDropdownCategory[] = [
  {
    title: "Trainings",
    slug: "trainings",
    href: "/services/trainings",
    description:
      "Engineering, science, management and commerce courses, on-job training, skill-based courses and apprenticeships.",
    subItems: [
      { label: "Engineering Courses", href: "/services/trainings/engineering" },
      { label: "Science Courses", href: "/services/trainings/sciences" },
      { label: "Management Courses", href: "/services/trainings/management-courses" },
      { label: "Commerce Courses", href: "/services/trainings/commerce-courses" },
      { label: "On Job Training", href: "/services/trainings/on-job-training" },
      { label: "Skill Based Courses", href: "/services/trainings/skill-based-courses" },
      { label: "Apprenticeship", href: "/services/trainings/apprenticeship" },
    ],
  },
  {
    title: "Placements",
    slug: "placements",
    href: "/services/placements",
    description:
      "Career guidance, IT Jobs and Non-IT Jobs, placement abroad, candidate registration and employer enquiry.",
    subItems: [
      { label: "IT Jobs", href: "/services/placements/it" },
      { label: "Non-IT Jobs", href: "/services/placements/non-it" },
      { label: "Career Guidance", href: "/services/placements/career-guidance" },
      { label: "Placement Abroad", href: "/services/placements/placement-abroad" },
      { label: "Candidate Registration", href: "/services/placements/candidate-registration" },
      { label: "Employer Enquiry", href: "/services/placements/employer-enquiry" },
    ],
  },
  {
    title: "HR Services",
    slug: "hr-services",
    href: "/services/hr-services",
    description: "Recruitment, staffing and payroll solutions tailored to your organization.",
    subItems: [
      { label: "Recruitment", href: "/services/hr-services/recruitment" },
      { label: "Staffing", href: "/services/hr-services/staffing" },
      { label: "Payroll", href: "/services/hr-services/payroll" },
    ],
  },
  {
    title: "Product Development",
    slug: "product-development",
    href: "/services/product-development",
    description:
      "Web applications, websites, mobile apps, custom software and ongoing maintenance.",
    subItems: [
      { label: "Web Applications", href: "/services/product-development/web-applications" },
      { label: "Websites", href: "/services/product-development/websites" },
      { label: "Mobile Apps", href: "/services/product-development/mobile-apps" },
      { label: "Custom Software", href: "/services/product-development/custom-software" },
      { label: "Maintenance", href: "/services/product-development/maintenance" },
    ],
  },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SUPPORT_LINKS: NavItem[] = [
  { label: "FAQs", href: "/resources#faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export const CONTACT_DETAILS = {
  email: "techno.contact@qspire.in",
  phone: "+91 8712418101",
  phoneHref: "tel:+918712418101",
  address:
    "House No. 1-255/A, First Floor, Sri Suhanya Hill View Abode, Perumallapalle, Tirupati–Chandragiri Road, Tirupati, Andhra Pradesh 517501, India.",
} as const;
