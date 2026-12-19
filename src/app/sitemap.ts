import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mbc-atlas.org";

  const routes = [
    "",
    "/subtypes",
    "/cure-research",
    "/trials",
    "/biomarkers",
    "/glossary",
    "/roadmap",
    "/support",
    "/take-action",
    "/share",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-19"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
