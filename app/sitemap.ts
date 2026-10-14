import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { navigation } from "@/lib/navigation";
import { portfolioProjects } from "@/lib/portfolio-projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map((item) => item.href),
    ...portfolioProjects.map((p) => `/projects/${p.slug}`),
  ].map((route) => ({
    url: `${siteConfig.url}${route === "/" ? "" : route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
