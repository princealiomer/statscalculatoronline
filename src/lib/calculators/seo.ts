import type { Metadata } from "next";
import type { CalculatorDef } from "@/lib/calculators/types";
import { getCategory } from "@/lib/calculators/registry";
import { getCalculatorGuide, getCalculatorOutline, getSlugGuide } from "@/lib/calculators/explain";
import { seoBySlug } from "@/lib/calculators/seoTargeting";
import { categorySeo } from "@/lib/calculators/categorySeo";
import { calculatorDisplayTitle } from "@/lib/calculators/displayTitle";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, seoDescription } from "@/lib/seo/meta";

export { calculatorDisplayTitle } from "@/lib/calculators/displayTitle";

const STATS_CATEGORIES = new Set([
  "descriptive-statistics",
  "hypothesis-testing",
  "probability",
  "confidence-interval",
  "regression-analysis",
  "correlation",
  "multivariate-analysis",
  "survival-analysis",
  "experimental-design",
  "causal-inference",
  "reliability-analysis",
  "cluster-analysis",
  "measurement-systems",
  "matrix-algebra",
]);

export function calculatorKeywords(calc: CalculatorDef): string[] {
  const cat = getCategory(calc.category);
  const display = calculatorDisplayTitle(calc);
  const targeted = seoBySlug[calc.slug]?.keywords ?? [];
  const base = [
    display,
    calc.title,
    `${calc.title} calculator`,
    `free ${display.toLowerCase()}`,
    "online calculator",
    "free online calculator",
    "step by step",
    "formulas",
    siteConfig.name,
    siteConfig.domain,
  ];
  // Only attach brand stats queries on actual stats tools — keeps math pages topically clean
  if (STATS_CATEGORIES.has(calc.category)) {
    base.push("statistics calculator", "stats calculator");
  }
  if (cat) base.push(cat.name, `${cat.name} calculator`);
  if (calc.keywords?.length) base.push(...calc.keywords);
  base.push(...targeted);
  return [...new Set(base.map((k) => k.trim()).filter(Boolean))];
}

export function calculatorMetaDescription(calc: CalculatorDef): string {
  const slugGuide = getSlugGuide(calc.slug);
  const blurb = seoBySlug[calc.slug]?.blurb?.trim();
  // Prefer hand-written slug meta, then seoTargeting blurb — never concatenate description + overview.
  const raw =
    slugGuide?.metaDescription?.trim() ||
    blurb ||
    (() => {
      const guide = getCalculatorGuide(calc);
      const title = calc.title.replace(/\s+calculator$/i, "").trim();
      // Hand-sized fallback — avoid repeating title+description and avoid mid-sentence …
      const one = `${title}: ${calc.description.replace(/\.*$/, "")}. Free formulas and steps on ${siteConfig.name}.`;
      return one.length <= 155 ? one : `${title} — ${calc.description.replace(/\.*$/, "")}. Free online.`;
    })();
  return seoDescription(raw);
}

export function buildCalculatorMetadata(calc: CalculatorDef): Metadata {
  const path = `/calculators/${calc.category}/${calc.slug}`;
  const targeted = seoBySlug[calc.slug];
  const display = calculatorDisplayTitle(calc);
  // H1 and <title> share the same left side; serpTitle only when it still starts with the H1 stem.
  const serp = targeted?.serpTitle?.trim();
  const titleLeft =
    serp && (serp === display || serp.startsWith(display.replace(/\s+Calculator$/i, "")))
      ? serp
      : display;
  return buildPageMetadata({
    title: titleLeft,
    description: calculatorMetaDescription(calc),
    path,
    keywords: calculatorKeywords(calc),
    type: "article",
    brandMode: targeted?.brandMode ?? "full",
    noIndex: calc.noIndex === true,
  });
}

/** Self-contained lead answer for AI citation / featured snippets — single source, no double description. */
export function calculatorAnswerBlock(calc: CalculatorDef): string {
  const slugGuide = getSlugGuide(calc.slug);
  const outline = getCalculatorOutline(calc);
  const fromSlug = slugGuide?.lead?.replace(/\s+/g, " ").trim();
  if (fromSlug) {
    return fromSlug.length <= 320
      ? fromSlug
      : `${fromSlug.slice(0, 317).replace(/\s+\S*$/, "").trimEnd()}…`;
  }
  const definition = (outline.lead || outline.whatIs.definition).replace(/\s+/g, " ").trim();
  if (definition.length <= 320) return definition;
  return `${definition.slice(0, 317).replace(/\s+\S*$/, "").trimEnd()}…`;
}

/** ItemList + BreadcrumbList for category hub pages (`/calculators/[category]`). */
export function buildCategoryJsonLd(opts: {
  categoryId: string;
  title: string;
  description: string;
  items: CalculatorDef[];
}) {
  const { categoryId, title, description, items } = opts;
  const pageName = /calculators?$/i.test(title) ? title : `${title} Calculators`;
  const url = `${siteConfig.url}/calculators/${categoryId}`;
  const targeted = categorySeo[categoryId];
  const pageDescription =
    targeted?.description ??
    `${description} Free ${title.toLowerCase()} calculators with formulas, steps, and PDF exports.`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: pageName,
        description: pageDescription,
        url,
        isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
        mainEntity: { "@id": `${url}#itemlist` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#itemlist`,
        name: pageName,
        description: pageDescription,
        numberOfItems: items.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: items.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: calculatorDisplayTitle(c),
          url: `${siteConfig.url}/calculators/${c.category}/${c.slug}`,
          description: c.description,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Calculators",
            item: `${siteConfig.url}/calculators`,
          },
          { "@type": "ListItem", position: 3, name: pageName, item: url },
        ],
      },
    ],
  };
}

export function buildCalculatorJsonLd(calc: CalculatorDef) {
  const cat = getCategory(calc.category);
  const url = `${siteConfig.url}/calculators/${calc.category}/${calc.slug}`;
  const pageName = calculatorDisplayTitle(calc);

  // Keep BreadcrumbList + WebApplication only. FAQPage/HowTo were mismatched with on-page copy
  // and dateModified was identical across every tool (fake freshness).
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Calculators",
            item: `${siteConfig.url}/calculators`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: cat?.name ?? calc.category,
            item: `${siteConfig.url}/calculators/${calc.category}`,
          },
          { "@type": "ListItem", position: 4, name: pageName, item: url },
        ],
      },
      {
        "@type": ["WebApplication", "SoftwareApplication"],
        name: pageName,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript. Core formulas and guides are in HTML.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        description: calculatorMetaDescription(calc),
        url,
        isAccessibleForFree: true,
        featureList: [
          "Formulas with notation",
          "Worked steps",
          "Free report exports where available",
          "Similar calculator widgets",
        ],
        provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      },
    ],
  };
}
