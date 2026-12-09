import type { MetadataRoute } from "next";
import { services, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...services.map((s) => ({ url: `${site.url}/${s.slug}`, lastModified: now, priority: 0.9 })),
    { url: `${site.url}/boeken`, lastModified: now, priority: 0.8 },
  ];
}
