import type { MetadataRoute } from "next";

import { SITE } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name}: ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#05060f",
    theme_color: "#05060f",
    categories: ["productivity", "utilities"],
    icons: [
      {
        src: "/opt/icon-512.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}
