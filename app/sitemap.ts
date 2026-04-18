import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site-data";

const routes = ["", "/services", "/pricing", "/portfolio", "/request-project", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
