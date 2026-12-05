export const HOME_CONTENT = {
  hero: {
    eyebrow: "Qspire Techno Solutions Pvt. Ltd.",
    heading: "Build better technology. Learn practical skills. Find new opportunities.",
    description:
      "Qspire Techno Solutions brings technology, education and career support together. We help businesses develop digital products, learners build practical skills and employers connect with suitable talent.",
    primaryCta: { label: "Explore Our Services", href: "#services" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
  servicesSection: {
    index: "01",
    heading: "Our Services",
    subtitle: "Explore our four service categories:",
    items: [
      {
        title: "Trainings",
        description:
          "Develop practical knowledge through engineering, science, management and commerce courses, on-job training and apprenticeships.",
        offerings: [
          "Engineering Courses",
          "Science Courses",
          "Management Courses",
          "Commerce Courses",
          "On Job Training",
        ],
        ctaLabel: "Explore Trainings",
        href: "/services/trainings",
        imageSrc: "/services/training.png",
        imageAlt: "Qspire Trainings programs",
      },
      {
        title: "Placements",
        description:
          "Prepare for your next career opportunity across IT Jobs and Non-IT Jobs, with career guidance, placement abroad support, candidate registration and employer enquiry.",
        offerings: ["IT Jobs", "Non-IT Jobs", "Career Guidance", "Placement Abroad", "Candidate Registration"],
        ctaLabel: "Explore Placements",
        href: "/services/placements",
        imageSrc: "/services/placements.jpg",
        imageAlt: "Qspire Placements support",
      },
      {
        title: "HR Services",
        description:
          "Find a workforce solution that fits your organization. Discuss recruitment, staffing and payroll requirements with our team.",
        offerings: ["Recruitment", "Staffing", "Payroll"],
        ctaLabel: "Explore HR Services",
        href: "/services/hr-services",
        imageSrc: "/services/hr.png",
        imageAlt: "Qspire HR Services",
      },
      {
        title: "Product Development",
        description:
          "Turn your ideas into useful digital products. From web applications and websites to mobile apps, custom software and ongoing maintenance, we help you plan solutions around your users and business needs.",
        offerings: ["Web Applications", "Websites", "Mobile Apps", "Custom Software", "Maintenance"],
        ctaLabel: "Explore Product Development",
        href: "/services/product-development",
        imageSrc: "/services/product-development.jpg",
        imageAlt: "Qspire Product Development services",
      },
    ],
  },
  featuredCourses: {
    index: "02",
    heading: "Featured Courses",
    description:
      "Explore Data Science, Cloud Computing, Revit Architecture BIM, Construction Management, Medical Terminology and Clinical Research, Healthcare Management, Industrial Automation and Consumer Electronics–VLSI, and Tally with GST. The existing website lists each program as three to four months.",
    ctaLabel: "View All Courses",
    href: "/services/trainings#courses",
    courses: [
      "Data Science",
      "Cloud Computing",
      "Revit Architecture BIM",
      "Construction Management",
      "Medical Terminology and Clinical Research",
      "Healthcare Management",
      "Industrial Automation and Consumer Electronics–VLSI",
      "Tally with GST",
    ],
  },
  leadership: {
    index: "03",
    heading: "Meet Our Leadership",
    description:
      "Our directors, Dr. Srinivasa Rao Naraganti and Dr. Sujatha Naraganti, bring experience in industry, technology and education.",
    ctaLabel: "About Us",
    href: "/about",
  },
  howToGetStarted: {
    index: "04",
    heading: "How to Get Started",
    description:
      "Tell us your goal, discuss suitable options with our team, and agree on the next steps for your project, training, placement or HR requirement.",
    steps: [
      {
        step: "01",
        title: "Tell us your goal",
        description:
          "Share your project, training, placement or HR requirement with our team.",
      },
      {
        step: "02",
        title: "Discuss suitable options",
        description:
          "Review programs, scope, eligibility or hiring plans tailored to your needs.",
      },
      {
        step: "03",
        title: "Agree on the next steps",
        description:
          "Confirm timelines, deliverables or schedules and begin working together.",
      },
    ],
  },
  consultation: {
    heading: "Request a Consultation",
    description:
      "Have a question? Share your name, email, phone number and service of interest (Product Development, Trainings, Placements or HR Services) so our team can contact you.",
    ctaLabel: "Request a Call Back",
  },
} as const;
