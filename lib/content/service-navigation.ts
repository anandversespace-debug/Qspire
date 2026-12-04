export type ServiceCategorySlug =
  | "trainings"
  | "placements"
  | "hr-services"
  | "product-development";

export interface ServiceNavItem {
  label: string;
  href: string;
  description: string;
  eyebrow?: string;
  imageSrc?: string;
}

export interface ServiceNavGroup {
  groupLabel?: string;
  items: ServiceNavItem[];
}

export interface ServiceCategoryConfig {
  slug: ServiceCategorySlug;
  title: string;
  sidebarHeading: string;
  basePath: string;
  overview: ServiceNavItem;
  groups: ServiceNavGroup[];
}

export const SERVICE_NAVIGATION_CONFIG: Record<
  ServiceCategorySlug,
  ServiceCategoryConfig
> = {
  trainings: {
    slug: "trainings",
    title: "Trainings",
    sidebarHeading: "Trainings Index",
    basePath: "/services/trainings",
    overview: {
      label: "Overview",
      href: "/services/trainings",
      eyebrow: "Services · Trainings",
      description:
        "Build your knowledge through practical learning, guided exercises and structured programs across engineering and sciences.",
    },
    groups: [
      {
        groupLabel: "Learning Tracks",
        items: [
          {
            label: "Engineering",
            href: "/services/trainings/engineering",
            eyebrow: "Trainings · Learning Tracks",
            imageSrc: "/services/trainings/engineering.png",
            description:
              "Software, construction, architecture, electronics and automation-related learning paths.",
          },
          {
            label: "Sciences",
            href: "/services/trainings/sciences",
            eyebrow: "Trainings · Learning Tracks",
            imageSrc: "/services/trainings/sciences.png",
            description:
              "Data science, clinical research and healthcare-related foundational programs.",
          },
          {
            label: "Courses",
            href: "/services/trainings/courses",
            eyebrow: "Trainings · Curriculum",
            imageSrc: "/services/trainings/courses.png",
            description:
              "Explore all eight documented three-to-four-month training programs across engineering and sciences.",
          },
        ],
      },
      {
        groupLabel: "Practical Programs",
        items: [
          {
            label: "On Job Training",
            href: "/services/trainings/on-job-training",
            eyebrow: "Trainings · Practical Programs",
            imageSrc: "/services/trainings/on-job-training.png",
            description:
              "Hands-on workplace exposure applying technical and operational skills in real workflows.",
          },
          {
            label: "Skill Based Courses",
            href: "/services/trainings/skill-based-courses",
            eyebrow: "Trainings · Practical Programs",
            imageSrc: "/services/trainings/skill-based-courses.png",
            description:
              "Focused, job-relevant modules designed to build competence in high-demand tools and practices.",
          },
          {
            label: "Apprenticeship",
            href: "/services/trainings/apprenticeship",
            eyebrow: "Trainings · Practical Programs",
            imageSrc: "/services/trainings/apprenticeship.png",
            description:
              "Structured apprenticeship pathways combining mentored practice and workplace readiness.",
          },
        ],
      },
      {
        groupLabel: "Getting Started",
        items: [
          {
            label: "Process & FAQs",
            href: "/services/trainings/process",
            eyebrow: "Trainings · Process & FAQs",
            description:
              "How enrollment works from program selection to practice, plus answers to common questions.",
          },
          {
            label: "Register Interest",
            href: "/services/trainings/register",
            eyebrow: "Trainings · Registration",
            description:
              "Share your qualification, preferred course and learning goals to connect with our team.",
          },
        ],
      },
    ],
  },
  placements: {
    slug: "placements",
    title: "Placements",
    sidebarHeading: "Placements Index",
    basePath: "/services/placements",
    overview: {
      label: "Overview",
      href: "/services/placements",
      eyebrow: "Services · Placements",
      description:
        "Explore career opportunities matching your education, interests and skills across IT Jobs, Non-IT Jobs, career guidance and international placements.",
    },
    groups: [
      {
        groupLabel: "Career Pathways",
        items: [
          {
            label: "IT Jobs",
            href: "/services/placements/it",
            eyebrow: "Placements · Career Pathways",
            imageSrc: "/services/placements/it-jobs.png",
            description:
              "Career preparation across software development, testing, data and technical support roles.",
          },
          {
            label: "Non-IT Jobs",
            href: "/services/placements/non-it",
            eyebrow: "Placements · Career Pathways",
            imageSrc: "/services/placements/non-it-jobs.png",
            description:
              "Opportunities across operations, administration, sales, customer service and business functions.",
          },
          {
            label: "Career Guidance",
            href: "/services/placements/career-guidance",
            eyebrow: "Placements · Support",
            imageSrc: "/services/placements/career-guidance.png",
            description:
              "Structured guidance on career pathways, role alignment, resume presentation and interview readiness.",
          },
          {
            label: "Placement Abroad",
            href: "/services/placements/placement-abroad",
            eyebrow: "Placements · International",
            imageSrc: "/services/placements/placement-abroad.png",
            description:
              "Employer-aligned placement support for candidates seeking international opportunities.",
          },
        ],
      },
      {
        groupLabel: "Process & Registration",
        items: [
          {
            label: "Process & FAQs",
            href: "/services/placements/process",
            eyebrow: "Placements · Process & FAQs",
            description:
              "Step-by-step placement workflow, eligibility expectations and frequently asked questions.",
          },
          {
            label: "Candidate Registration",
            href: "/services/placements/candidate-registration",
            eyebrow: "Placements · Candidates",
            description:
              "Submit your profile, skills, preferred location and resume for placement support.",
          },
          {
            label: "Employer Enquiry",
            href: "/services/placements/employer-enquiry",
            eyebrow: "Placements · Employers",
            description:
              "Share open roles, required skills and hiring timelines with our placement team.",
          },
        ],
      },
    ],
  },
  "hr-services": {
    slug: "hr-services",
    title: "HR Services",
    sidebarHeading: "HR Services Index",
    basePath: "/services/hr-services",
    overview: {
      label: "Overview",
      href: "/services/hr-services",
      eyebrow: "Services · HR Services",
      description:
        "Workforce solutions tailored to your organization across recruitment, staffing and payroll administration.",
    },
    groups: [
      {
        groupLabel: "Capabilities",
        items: [
          {
            label: "Recruitment",
            href: "/services/hr-services/recruitment",
            eyebrow: "HR Services · Capabilities",
            imageSrc: "/services/hr-services/recruitment.png",
            description:
              "Structured candidate identification, shortlisting and interview coordination for your roles.",
          },
          {
            label: "Staffing",
            href: "/services/hr-services/staffing",
            eyebrow: "HR Services · Capabilities",
            imageSrc: "/services/hr-services/staffing.png",
            description:
              "Permanent, temporary or project-based workforce arrangements aligned with your business needs.",
          },
          {
            label: "Payroll",
            href: "/services/hr-services/payroll",
            eyebrow: "HR Services · Capabilities",
            imageSrc: "/services/hr-services/payroll.png",
            description:
              "Salary processing, statutory deductions, payslip management and compliance-ready payroll support.",
          },
        ],
      },
      {
        groupLabel: "Engagement",
        items: [
          {
            label: "Process & FAQs",
            href: "/services/hr-services/process",
            eyebrow: "HR Services · Process & FAQs",
            description:
              "How we scope and deliver HR engagements, plus answers to common business questions.",
          },
          {
            label: "Business Enquiry",
            href: "/services/hr-services/enquiry",
            eyebrow: "HR Services · Enquiry",
            description:
              "Submit your role requirements, staffing quantity and expected timeline.",
          },
        ],
      },
    ],
  },
  "product-development": {
    slug: "product-development",
    title: "Product Development",
    sidebarHeading: "Product Development Index",
    basePath: "/services/product-development",
    overview: {
      label: "Overview",
      href: "/services/product-development",
      eyebrow: "Services · Product Development",
      description:
        "Digital products built around your business workflows—from web applications and websites to mobile apps, custom software and maintenance.",
    },
    groups: [
      {
        groupLabel: "Capabilities",
        items: [
          {
            label: "Web Applications",
            href: "/services/product-development/web-applications",
            eyebrow: "Product Development · Capabilities",
            imageSrc: "/services/product-development/web-applications.png",
            description:
              "Browser-based customer portals, dashboards and internal management systems.",
          },
          {
            label: "Websites",
            href: "/services/product-development/websites",
            eyebrow: "Product Development · Capabilities",
            imageSrc: "/services/product-development/websites.png",
            description:
              "Clear, accessible corporate websites that explain your services and drive enquiries.",
          },
          {
            label: "Mobile Apps",
            href: "/services/product-development/mobile-apps",
            eyebrow: "Product Development · Capabilities",
            imageSrc: "/services/product-development/mobile-apps.png",
            description:
              "Mobile solutions designed for customers, employees and everyday business workflows.",
          },
          {
            label: "Custom Software",
            href: "/services/product-development/custom-software",
            eyebrow: "Product Development · Capabilities",
            imageSrc: "/services/product-development/custom-software.png",
            description:
              "Tailored applications built when off-the-shelf tools do not fit your operations.",
          },
          {
            label: "Maintenance",
            href: "/services/product-development/maintenance",
            eyebrow: "Product Development · Capabilities",
            imageSrc: "/services/product-development/maintenance.png",
            description:
              "Ongoing content updates, issue resolution and agreed maintenance support.",
          },
        ],
      },
      {
        groupLabel: "Delivery & Enquiry",
        items: [
          {
            label: "Process & FAQs",
            href: "/services/product-development/process",
            eyebrow: "Product Development · Process & FAQs",
            description:
              "Our five-stage delivery lifecycle from discovery to maintenance, plus common questions.",
          },
          {
            label: "Discuss Your Project",
            href: "/services/product-development/enquiry",
            eyebrow: "Product Development · Enquiry",
            description:
              "Share your project goals, preferred timeline and budget range for a consultation.",
          },
        ],
      },
    ],
  },
};

export function resolveServicePageMeta(
  category: ServiceCategorySlug,
  pathname: string
): {
  title: string;
  eyebrow: string;
  description: string;
  breadcrumbs: { label: string; href: string }[];
  isOverview: boolean;
} {
  const config = SERVICE_NAVIGATION_CONFIG[category];
  const normalized = pathname.replace(/\/+$/, "") || "/";

  const baseCrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: config.title, href: config.basePath },
  ];

  if (normalized === config.basePath) {
    return {
      title: config.title,
      eyebrow: config.overview.eyebrow || `Services · ${config.title}`,
      description: config.overview.description,
      breadcrumbs: baseCrumbs,
      isOverview: true,
    };
  }

  for (const group of config.groups) {
    const match = group.items.find((item) => item.href === normalized);
    if (match) {
      return {
        title: match.label,
        eyebrow: match.eyebrow || `${config.title} · ${match.label}`,
        description: match.description,
        breadcrumbs: [...baseCrumbs, { label: match.label, href: match.href }],
        isOverview: false,
      };
    }
  }

  return {
    title: config.title,
    eyebrow: config.overview.eyebrow || `Services · ${config.title}`,
    description: config.overview.description,
    breadcrumbs: baseCrumbs,
    isOverview: true,
  };
}

export function getAllServiceRoutes(): string[] {
  const routes: string[] = [];
  for (const config of Object.values(SERVICE_NAVIGATION_CONFIG)) {
    routes.push(config.basePath);
    for (const group of config.groups) {
      for (const item of group.items) {
        routes.push(item.href);
      }
    }
  }
  return routes;
}

export function getAdjacentServicePages(
  category: ServiceCategorySlug,
  pathname: string
): {
  prev: ServiceNavItem | null;
  next: ServiceNavItem | null;
} {
  const config = SERVICE_NAVIGATION_CONFIG[category];
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const ordered: ServiceNavItem[] = [
    config.overview,
    ...config.groups.flatMap((group) => group.items),
  ];

  const index = ordered.findIndex((item) => item.href === normalized);
  if (index === -1) {
    return { prev: null, next: ordered[1] ?? null };
  }

  return {
    prev: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  };
}
