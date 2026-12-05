import type { MetadataRoute } from "next";
import { SITE_META } from "@/lib/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_META.companyName,
    short_name: SITE_META.shortName,
    description:
      "Qspire Techno Solutions brings technology, education and career support together across Product Development, Trainings, Placements and HR Services.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#19006C",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
