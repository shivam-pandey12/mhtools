import type { MetadataRoute } from "next";
import { getGuidePaths } from "@/lib/guides";
import { categories } from "@/lib/tools/categories";
import { getCollectionPaths } from "@/lib/tools/collections";
import { siteConfig } from "@/lib/site-config";
import { tools } from "@/lib/tools/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/tools", "/categories", "/popular", "/new", "/guides", "/request-tool", "/about", "/privacy", "/terms", "/contact"].map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" as const : "weekly" as const,
    priority: route === "" ? 1 : route === "/tools" ? 0.95 : 0.7
  }));

  const toolRoutes = tools.map((tool) => ({
    url: `${siteConfig.siteUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: tool.isPopular || tool.isFeatured ? 0.85 : 0.72
  }));

  const categoryRoutes = categories.map((category) => ({
    url: `${siteConfig.siteUrl}/categories/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.78
  }));

  const collectionRoutes = getCollectionPaths().map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.76
  }));

  const guideRoutes = getGuidePaths().map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.66
  }));

  return [...staticRoutes, ...toolRoutes, ...categoryRoutes, ...collectionRoutes, ...guideRoutes];
}
