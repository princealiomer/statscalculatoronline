import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { apHub, calculators, categories } from "@/lib/calculators/registry";

/** Stable dates only — bump CATALOG_BASE when a broad calculator rewrite ships. */
const SITE_LAUNCH = new Date("2026-11-10T00:00:00.000Z");
const CATALOG_BASE = new Date(`${siteConfig.contentUpdated}T00:00:00.000Z`);

/** Only canonical, indexable HTML URLs — no redirects, no plain-text assets. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: SITE_LAUNCH, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/calculators`, lastModified: CATALOG_BASE, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/resources`, lastModified: CATALOG_BASE, changeFrequency: "monthly", priority: 0.85 },
    {
      url: `${base}/resources/statistical-tables`,
      lastModified: CATALOG_BASE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/resources/statistical-tables/z-table`,
      lastModified: CATALOG_BASE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/resources/statistical-tables/t-table`,
      lastModified: CATALOG_BASE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/resources/statistical-tables/chi-square-table`,
      lastModified: CATALOG_BASE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/resources/statistical-tables/f-table`,
      lastModified: CATALOG_BASE,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    { url: `${base}/about`, lastModified: SITE_LAUNCH, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/methodology`, lastModified: CATALOG_BASE, changeFrequency: "monthly", priority: 0.55 },
    { url: `${base}/contact`, lastModified: SITE_LAUNCH, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy`, lastModified: SITE_LAUNCH, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: SITE_LAUNCH, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/accessibility`, lastModified: SITE_LAUNCH, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/sitemap`, lastModified: CATALOG_BASE, changeFrequency: "weekly", priority: 0.9 },
  ];

  const cats: MetadataRoute.Sitemap = [...categories.map((c) => c.id), apHub.category].map((id) => ({
    url: `${base}/calculators/${id}`,
    lastModified: CATALOG_BASE,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const calcs: MetadataRoute.Sitemap = calculators
    .filter((c) => !c.noIndex)
    .map((c) => ({
      url: `${base}/calculators/${c.category}/${c.slug}`,
      lastModified: CATALOG_BASE,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...cats, ...calcs];
}
