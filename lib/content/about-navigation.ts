export interface AboutNavItem {
  label: string;
  href: string;
  eyebrow: string;
  description: string;
}

export const ABOUT_NAV_ITEMS: AboutNavItem[] = [
  {
    label: "Who We Are",
    href: "/about/who-we-are",
    eyebrow: "About · Who We Are",
    description:
      "How QSpire Techno connects technical education, professional development, and business technology solutions.",
  },
  {
    label: "Directors",
    href: "/about/directors",
    eyebrow: "About · Leadership",
    description:
      "Meet the directors guiding QSpire Techno across industry, technology, and education.",
  },
  {
    label: "Our Team",
    href: "/about/our-team",
    eyebrow: "About · People",
    description:
      "Dedicated professionals supporting our training, placement, HR, and product development initiatives.",
  },
  {
    label: "Vision and Mission",
    href: "/about/vision-mission",
    eyebrow: "About · Purpose",
    description:
      "Our long-term vision, daily mission, and core values guiding every engagement.",
  },
];

export function resolveAboutPageMeta(pathname: string): {
  title: string;
  eyebrow: string;
  description: string;
  breadcrumbs: { label: string; href: string }[];
} {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const baseCrumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/who-we-are" },
  ];

  const match = ABOUT_NAV_ITEMS.find((item) => item.href === normalized) ?? ABOUT_NAV_ITEMS[0];
  return {
    title: match.label,
    eyebrow: match.eyebrow,
    description: match.description,
    breadcrumbs: [...baseCrumbs, { label: match.label, href: match.href }],
  };
}

export function getAdjacentAboutPages(pathname: string): {
  prev: AboutNavItem | null;
  next: AboutNavItem | null;
} {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const ordered = ABOUT_NAV_ITEMS;
  const index = ordered.findIndex((item) => item.href === normalized);
  if (index === -1) {
    return { prev: null, next: ordered[1] ?? null };
  }
  return {
    prev: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  };
}

export function getAllAboutRoutes(): string[] {
  return ABOUT_NAV_ITEMS.map((item) => item.href);
}
