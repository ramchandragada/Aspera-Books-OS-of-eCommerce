import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { allPosts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "",
    "/pricing",
    "/rescue",
    "/filing",
    "/books",
    "/premium",
    "/ca-support",
    "/about",
    "/contact",
    "/resources",
  ];
  const posts = allPosts().map((p) => ({
    url: `${site.url}/resources/${p.slug}`,
    lastModified: p.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [
    ...staticPaths.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/pricing" || path === "/rescue" ? 0.9 : 0.7,
    })),
    ...posts,
  ];
}
