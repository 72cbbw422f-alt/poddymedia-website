import type { MetadataRoute } from "next";

import { apps, getPublishedNews } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://poddymedia.app";
  const staticRoutes = ["", "/apps", "/poddy", "/news", "/about", "/support", "/privacy"];
  const appRoutes = apps.map((app) => `/${app.slug}`);
  const newsRoutes = getPublishedNews().map((article) => `/news/${article.slug}`);
  return [...new Set([...staticRoutes, ...appRoutes, ...newsRoutes])].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date()
  }));
}
