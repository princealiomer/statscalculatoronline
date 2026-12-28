import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { calculators } from "@/lib/calculators/registry";
import { calcHref } from "@/lib/calculators/related";

function shortcut(slug: string, name: string) {
  const calc = calculators.find((c) => c.slug === slug);
  return {
    name,
    short_name: name,
    url: calc ? calcHref(calc) : "/calculators",
    icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  };
}

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: siteConfig.name,
    short_name: "Stats Calc",
    description: siteConfig.metaDescription,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#e5e7eb",
    theme_color: "#0d7377",
    lang: "en",
    categories: ["education", "productivity", "utilities"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      shortcut("sample-standard-deviation-calculator", "Standard deviation"),
      shortcut("one-sample-t-test-calculator", "One-sample t-test"),
      {
        name: "All calculators",
        short_name: "Catalog",
        url: "/calculators",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
