import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllWork, getAllPosts, getAllLife } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const staticRoutes = ["", "/work", "/writing", "/lab", "/life", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const workRoutes = getAllWork().map((w) => ({
    url: `${base}/work/${w.slug}`,
    lastModified: new Date(),
  }));

  const postRoutes = getAllPosts().map((p) => ({
    url: `${base}/writing/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  const lifeRoutes = getAllLife().map((s) => ({
    url: `${base}/life/${s.slug}`,
    lastModified: new Date(s.date),
  }));

  return [...staticRoutes, ...workRoutes, ...postRoutes, ...lifeRoutes];
}
