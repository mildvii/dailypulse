import type { MetadataRoute } from "next";
import { categories, site } from "@/config/site";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.date ?? "2026-12-04";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: latest, changeFrequency: "daily", priority: 1 },
    { url: `${site.url}/about`, lastModified: latest, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contact`, lastModified: latest, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/tags`, lastModified: latest, changeFrequency: "weekly", priority: 0.5 },
    { url: `${site.url}/search`, lastModified: latest, changeFrequency: "weekly", priority: 0.4 },
    { url: `${site.url}/tools`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/tools/car-tax`, lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/tools/pension-limit`, lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/tools/basic-pension`, lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacy`, lastModified: latest, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified: latest, changeFrequency: "yearly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${site.url}/category/${c.slug}`,
    lastModified: latest,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${site.url}/posts/${p.slug}`,
    lastModified: p.updated ?? p.date,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}
