import { getDb, isMongoConfigured } from "@/lib/db/mongodb";
import { deleteResumeFromS3 } from "@/lib/storage/s3";
import { CONTACT_DETAILS, SITE_META } from "@/lib/content/site";
import { HOME_CONTENT } from "@/lib/content/home";
import { ABOUT_CONTENT } from "@/lib/content/about";
import { CAREERS_CONTENT } from "@/lib/content/pages";
import type {
  BlogPost,
  FormSubmission,
  HeroSlideItem,
  JobOpening,
  LeadershipMember,
  PageContentData,
  SiteSettingsData,
  SubmissionFormSlug,
  SubmissionStatus,
} from "@/lib/cms/types";

export * from "@/lib/cms/types";

export function getDefaultSettings(): SiteSettingsData {
  return {
    companyName: SITE_META.companyName,
    shortName: SITE_META.shortName,
    tagline: SITE_META.tagline,
    footerTagline: SITE_META.footerTagline,
    copyright: SITE_META.copyright,
    url: SITE_META.url,
    email: CONTACT_DETAILS.email,
    phone: CONTACT_DETAILS.phone,
    phoneHref: CONTACT_DETAILS.phoneHref,
    address: CONTACT_DETAILS.address,
  };
}

export function getDefaultPageContent(): PageContentData {
  return {
    homeHeroEyebrow: HOME_CONTENT.hero.eyebrow,
    homeHeroHeading: HOME_CONTENT.hero.heading,
    homeHeroDescription: HOME_CONTENT.hero.description,
    aboutHeroEyebrow: ABOUT_CONTENT.hero.eyebrow,
    aboutHeroHeading: ABOUT_CONTENT.hero.heading,
    aboutHeroDescription: ABOUT_CONTENT.hero.description,
    aboutWhoWeAre: ABOUT_CONTENT.whoWeAre.description,
    aboutVision: ABOUT_CONTENT.visionMission.vision.description,
    aboutMission: ABOUT_CONTENT.visionMission.mission.description,
    aboutCtaHeading: ABOUT_CONTENT.workWithUs.heading,
    aboutCtaDescription: ABOUT_CONTENT.workWithUs.description,
    careersOpeningsNotice: CAREERS_CONTENT.openings.description,
  };
}

const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "how-to-choose-a-course",
    title: "How to Choose a Practical Training Course",
    category: "Trainings",
    author: "Qspire Editorial Team",
    excerpt:
      "A practical guide to evaluating engineering and sciences programs based on your background, interests and career goals.",
    content:
      "Choosing the right training program starts with understanding your current academic background and the skills used in your target industry.\n\nBefore enrolling, review the program focus—whether Engineering (such as Cloud Computing, Revit Architecture BIM, Construction Management, or Industrial Automation and VLSI) or Sciences (such as Data Science, Medical Terminology and Clinical Research, or Healthcare Management).\n\nDiscuss eligibility, schedules, delivery modes, and project expectations with our team so you can commit to hands-on practice.",
    published: true,
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
  },
  {
    id: "post-2",
    slug: "preparing-your-first-resume",
    title: "Preparing Your First Resume for IT and Non-IT Roles",
    category: "Placements",
    author: "Qspire Placement Team",
    excerpt:
      "Key principles for presenting your education, projects, and practical skills clearly when applying for your next opportunity.",
    content:
      "A clear, honest resume helps employers understand your qualifications and readiness within seconds.\n\nFocus on accurate academic details, practical projects you actively participated in, and specific tools or workflows you know. Keep formatting clean and concise, and prepare to discuss every item on your resume during interviews.",
    published: true,
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
  },
  {
    id: "post-3",
    slug: "planning-a-web-application",
    title: "Planning a Web Application Around Real Business Workflows",
    category: "Product Development",
    author: "Qspire Engineering Team",
    excerpt:
      "Start with users, daily tasks, and data requirements before choosing technology for your custom web application.",
    content:
      "A useful digital product solves a real operational problem. Before development begins, identify who will use the application, what daily tasks they perform, and what information needs to be tracked.\n\nAt Qspire, we begin every engagement with a structured requirements discussion, followed by scope and design, development, testing, and delivery.",
    published: true,
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-25",
  },
];

export async function getSiteSettings(): Promise<SiteSettingsData> {
  if (!isMongoConfigured()) return getDefaultSettings();
  try {
    const db = await getDb();
    const doc = await db
      .collection<{ _id: string } & SiteSettingsData>("settings")
      .findOne({ _id: "site_settings" });
    if (!doc) return getDefaultSettings();
    const { _id: _omit, ...rest } = doc;
    void _omit;
    return rest;
  } catch {
    return getDefaultSettings();
  }
}

export async function saveSiteSettings(settings: SiteSettingsData): Promise<SiteSettingsData> {
  const db = await getDb();
  await db
    .collection<{ _id: string } & SiteSettingsData>("settings")
    .updateOne(
      { _id: "site_settings" },
      { $set: { ...settings } },
      { upsert: true }
    );
  return settings;
}

export async function getPageContent(): Promise<PageContentData> {
  if (!isMongoConfigured()) return getDefaultPageContent();
  try {
    const db = await getDb();
    const doc = await db
      .collection<{ _id: string } & PageContentData>("pages")
      .findOne({ _id: "page_content" });
    if (!doc) return getDefaultPageContent();
    const { _id: _omit, ...rest } = doc;
    void _omit;
    return { ...getDefaultPageContent(), ...rest };
  } catch {
    return getDefaultPageContent();
  }
}

export async function savePageContent(content: PageContentData): Promise<PageContentData> {
  const db = await getDb();
  await db
    .collection<{ _id: string } & PageContentData>("pages")
    .updateOne(
      { _id: "page_content" },
      { $set: { ...content } },
      { upsert: true }
    );
  return content;
}

export async function getBlogPosts(onlyPublished = false): Promise<BlogPost[]> {
  if (!isMongoConfigured()) {
    return onlyPublished
      ? DEFAULT_BLOG_POSTS.filter((p) => p.published)
      : DEFAULT_BLOG_POSTS;
  }
  try {
    const db = await getDb();
    const col = db.collection<BlogPost>("blog_posts");
    const count = await col.countDocuments();
    if (count === 0) {
      await col.bulkWrite(
        DEFAULT_BLOG_POSTS.map((p) => ({
          updateOne: {
            filter: { id: p.id },
            update: { $setOnInsert: { ...p } },
            upsert: true,
          },
        }))
      );
    }
    const query = onlyPublished ? { published: true } : {};
    const docs = await col
      .find(query, { projection: { _id: 0 } })
      .sort({ publishedAt: -1 })
      .toArray();
    return Array.from(new Map(docs.map((d) => [d.id, d])).values());
  } catch {
    return onlyPublished
      ? DEFAULT_BLOG_POSTS.filter((p) => p.published)
      : DEFAULT_BLOG_POSTS;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  if (!isMongoConfigured()) {
    return DEFAULT_BLOG_POSTS.find((p) => p.slug === slug);
  }
  try {
    const db = await getDb();
    const doc = await db
      .collection<BlogPost>("blog_posts")
      .findOne({ slug }, { projection: { _id: 0 } });
    return doc ?? undefined;
  } catch {
    return DEFAULT_BLOG_POSTS.find((p) => p.slug === slug);
  }
}

export async function createBlogPost(post: BlogPost): Promise<BlogPost> {
  const db = await getDb();
  await db.collection<BlogPost>("blog_posts").insertOne({ ...post });
  return post;
}

export async function updateBlogPost(post: BlogPost): Promise<BlogPost | null> {
  const db = await getDb();
  const res = await db
    .collection<BlogPost>("blog_posts")
    .updateOne({ id: post.id }, { $set: { ...post } });
  return res.matchedCount > 0 ? post : null;
}

export async function deleteBlogPost(id: string): Promise<BlogPost | null> {
  const db = await getDb();
  const col = db.collection<BlogPost>("blog_posts");
  const existing = await col.findOne({ id }, { projection: { _id: 0 } });
  if (!existing) return null;
  await col.deleteOne({ id });
  return existing;
}

export async function getSubmissions(formType?: SubmissionFormSlug): Promise<FormSubmission[]> {
  if (!isMongoConfigured()) return [];
  try {
    const db = await getDb();
    const query = formType ? { formType } : {};
    return await db
      .collection<FormSubmission>("submissions")
      .find(query, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
  } catch {
    return [];
  }
}

export async function addSubmission(
  submission: Omit<FormSubmission, "id" | "status" | "createdAt">
): Promise<FormSubmission> {
  const db = await getDb();
  const entry: FormSubmission = {
    id: crypto.randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
    ...submission,
  };
  await db.collection<FormSubmission>("submissions").insertOne({ ...entry });
  return entry;
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus
): Promise<FormSubmission | null> {
  const db = await getDb();
  const col = db.collection<FormSubmission>("submissions");
  const res = await col.findOneAndUpdate(
    { id },
    { $set: { status } },
    { returnDocument: "after", projection: { _id: 0 } }
  );
  return res ?? null;
}

export async function deleteSubmission(id: string): Promise<boolean> {
  const db = await getDb();
  const col = db.collection<FormSubmission>("submissions");
  const existing = await col.findOne({ id }, { projection: { _id: 0 } });
  if (!existing) return false;

  if (existing.resumeFile?.s3Key) {
    try {
      await deleteResumeFromS3(existing.resumeFile.s3Key);
    } catch {
      // Proceed with DB deletion even if S3 object was already removed
    }
  }

  const res = await col.deleteOne({ id });
  return res.deletedCount > 0;
}

const DEFAULT_LEADERSHIP_IMAGES: Record<string, string> = {
  "leader-1": "/leadership/dr-srinivasa-rao-naraganti.png",
  "leader-2": "/leadership/dr-sujatha-naraganti.png",
};

const DEFAULT_LEADERSHIP: LeadershipMember[] = ABOUT_CONTENT.leadership.directors.map(
  (d, idx) => {
    const id = `leader-${idx + 1}`;
    return {
      id,
      name: d.name,
      role: d.role,
      bio: d.bio,
      category: "director",
      order: idx + 1,
      imageUrl: DEFAULT_LEADERSHIP_IMAGES[id],
      updatedAt: "2026-11-01",
    };
  }
);

export async function getLeadershipMembers(): Promise<LeadershipMember[]> {
  if (!isMongoConfigured()) return DEFAULT_LEADERSHIP;
  try {
    const db = await getDb();
    const col = db.collection<LeadershipMember>("leadership");
    const count = await col.countDocuments();
    if (count === 0) {
      await col.bulkWrite(
        DEFAULT_LEADERSHIP.map((m) => ({
          updateOne: {
            filter: { id: m.id },
            update: { $setOnInsert: { ...m } },
            upsert: true,
          },
        }))
      );
    }
    const docs = await col
      .find({}, { projection: { _id: 0 } })
      .sort({ order: 1, name: 1 })
      .toArray();
    const deduped = Array.from(new Map(docs.map((d) => [d.id, d])).values());
    return deduped.map((d) => ({
      ...d,
      category: d.category ?? "director",
      imageUrl: d.imageUrl || DEFAULT_LEADERSHIP_IMAGES[d.id],
    }));
  } catch {
    return DEFAULT_LEADERSHIP;
  }
}

export async function createLeadershipMember(
  member: LeadershipMember
): Promise<LeadershipMember> {
  const db = await getDb();
  await db.collection<LeadershipMember>("leadership").insertOne({ ...member });
  return member;
}

export async function updateLeadershipMember(
  member: LeadershipMember
): Promise<LeadershipMember | null> {
  const db = await getDb();
  const res = await db
    .collection<LeadershipMember>("leadership")
    .updateOne({ id: member.id }, { $set: { ...member } });
  return res.matchedCount > 0 ? member : null;
}

export async function deleteLeadershipMember(id: string): Promise<LeadershipMember | null> {
  const db = await getDb();
  const col = db.collection<LeadershipMember>("leadership");
  const existing = await col.findOne({ id }, { projection: { _id: 0 } });
  if (!existing) return null;

  if (existing.imageKey) {
    try {
      await deleteResumeFromS3(existing.imageKey);
    } catch {
      // Proceed even if S3 object was already removed
    }
  }

  await col.deleteOne({ id });
  return existing;
}

const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "hero-slide-1",
    caption: "QSpire Innovation & Training Campus",
    alt: "Corporate technology and training campus building",
    order: 1,
    imageUrl: "/hero/building-1.svg",
    updatedAt: "2026-12-05",
  },
  {
    id: "hero-slide-2",
    caption: "Skill Development & Placement Center",
    alt: "Modern glass-front corporate center",
    order: 2,
    imageUrl: "/hero/building-2.svg",
    updatedAt: "2026-12-05",
  },
  {
    id: "hero-slide-3",
    caption: "Enterprise Product & HR Solutions Hub",
    alt: "Multi-tower business and technology complex",
    order: 3,
    imageUrl: "/hero/building-3.svg",
    updatedAt: "2026-12-05",
  },
];

export async function getHeroSlides(): Promise<HeroSlideItem[]> {
  if (!isMongoConfigured()) return DEFAULT_HERO_SLIDES;
  try {
    const db = await getDb();
    const col = db.collection<HeroSlideItem>("hero_slides");
    const count = await col.countDocuments();
    if (count === 0) {
      await col.bulkWrite(
        DEFAULT_HERO_SLIDES.map((slide) => ({
          updateOne: {
            filter: { id: slide.id },
            update: { $setOnInsert: { ...slide } },
            upsert: true,
          },
        }))
      );
    }
    const docs = await col
      .find({}, { projection: { _id: 0 } })
      .sort({ order: 1, caption: 1 })
      .toArray();
    const deduped = Array.from(new Map(docs.map((d) => [d.id, d])).values());
    const defaultsById = new Map(DEFAULT_HERO_SLIDES.map((s) => [s.id, s.imageUrl]));
    return deduped.map((d) => ({
      ...d,
      imageUrl: d.imageUrl || defaultsById.get(d.id),
    }));
  } catch {
    return DEFAULT_HERO_SLIDES;
  }
}

export async function createHeroSlide(slide: HeroSlideItem): Promise<HeroSlideItem> {
  const db = await getDb();
  await db.collection<HeroSlideItem>("hero_slides").insertOne({ ...slide });
  return slide;
}

export async function updateHeroSlide(slide: HeroSlideItem): Promise<HeroSlideItem | null> {
  const db = await getDb();
  const res = await db
    .collection<HeroSlideItem>("hero_slides")
    .updateOne({ id: slide.id }, { $set: { ...slide } });
  return res.matchedCount > 0 ? slide : null;
}

export async function deleteHeroSlide(id: string): Promise<HeroSlideItem | null> {
  const db = await getDb();
  const col = db.collection<HeroSlideItem>("hero_slides");
  const existing = await col.findOne({ id }, { projection: { _id: 0 } });
  if (!existing) return null;

  if (existing.imageKey) {
    try {
      await deleteResumeFromS3(existing.imageKey);
    } catch {
      // Proceed even if S3 object was already removed
    }
  }

  await col.deleteOne({ id });
  return existing;
}

export async function getOpenings(onlyActive = false): Promise<JobOpening[]> {
  if (!isMongoConfigured()) return [];
  try {
    const db = await getDb();
    const query = onlyActive ? { active: true } : {};
    return await db
      .collection<JobOpening>("openings")
      .find(query, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
  } catch {
    return [];
  }
}

export async function createOpening(opening: JobOpening): Promise<JobOpening> {
  const db = await getDb();
  await db.collection<JobOpening>("openings").insertOne({ ...opening });
  return opening;
}

export async function updateOpening(opening: JobOpening): Promise<JobOpening | null> {
  const db = await getDb();
  const res = await db
    .collection<JobOpening>("openings")
    .updateOne({ id: opening.id }, { $set: { ...opening } });
  return res.matchedCount > 0 ? opening : null;
}

export async function deleteOpening(id: string): Promise<JobOpening | null> {
  const db = await getDb();
  const col = db.collection<JobOpening>("openings");
  const existing = await col.findOne({ id }, { projection: { _id: 0 } });
  if (!existing) return null;
  await col.deleteOne({ id });
  return existing;
}
