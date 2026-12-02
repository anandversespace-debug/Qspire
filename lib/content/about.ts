export const ABOUT_CONTENT = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ],
  hero: {
    eyebrow: "About Us",
    heading: "Connecting technology, learning and workforce support",
    description:
      "Qspire Techno Solutions Pvt. Ltd. connects technical education and professional development with the needs of businesses and learners.",
  },
  whoWeAre: {
    index: "01",
    heading: "Who We Are",
    description:
      "Qspire Techno Solutions Pvt. Ltd. connects technical education and professional development with the needs of businesses and learners. Through our four service areas — Product Development, Trainings, Placements and HR Services — we bring technology, learning and workforce support together.",
  },
  visionMission: {
    index: "02",
    heading: "Vision & Mission",
    vision: {
      title: "Our Vision",
      description:
        "We aim to help people and organizations grow through practical knowledge, useful technology and meaningful career opportunities.",
    },
    mission: {
      title: "Our Mission",
      description:
        "Our goal is to make learning relevant, support career preparation and help organizations find solutions that meet their needs.",
    },
  },
  leadership: {
    index: "03",
    heading: "Our Leadership",
    directors: [
      {
        name: "Dr. Srinivasa Rao Naraganti",
        role: "Director",
        bio: "He studied at NITK Surathkal and earned a master's degree in the United States. His background includes industrial experience, academic advisory work and support for skill development.",
      },
      {
        name: "Dr. Sujatha Naraganti",
        role: "Director",
        bio: "Her experience includes IT, mentoring learners and advising educational institutions. She received a Women Scientist Award from India's Department of Science and Technology, according to the existing company website.",
      },
    ],
  },
  values: {
    index: "04",
    heading: "Our Values",
    description:
      "We value practical learning, clear communication, responsible work and continuous improvement.",
    items: [
      "Practical learning",
      "Clear communication",
      "Responsible work",
      "Continuous improvement",
    ],
  },
  workWithUs: {
    heading: "Work With Us",
    description:
      "Whether you are a learner, employer or business owner, explore our Services, check our Careers page or contact us to discuss your goals.",
    buttons: [
      { label: "Explore Services", href: "/services", variant: "primary" as const },
      { label: "Careers", href: "/careers", variant: "secondary" as const },
      { label: "Contact Us", href: "/contact", variant: "secondary" as const },
    ],
  },
} as const;
