import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  const lastModified = new Date("2026-12-11T00:00:00.000Z");

  const routes: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/chrome-screen-recorder", priority: 0.9, changeFrequency: "weekly" },
    { path: "/free-screen-recorder", priority: 0.9, changeFrequency: "weekly" },
    { path: "/screen-recorder-for-mac", priority: 0.9, changeFrequency: "weekly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/loomless-studio-privacy-policy", priority: 0.5, changeFrequency: "monthly" },
  ];

  return routes.map((route) => ({
    url: route.path === "/" ? origin : `${origin}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
