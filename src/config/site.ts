export const siteConfig = {
  /** Full brand name — keep intact for SEO keywords */
  name: "Stats Calculator Online",
  /** Compact mark for tight UI only (logo glyph / abbreviated labels) */
  shortName: "SCO",
  domain: "statscalculatoronline.com",
  tagline: "Free statistics calculator online — formulas, steps, and branded PDF reports",
  /** Long marketing blurb (pages, JSON-LD). Prefer metaDescription for <meta> tags. */
  description:
    "Stats Calculator Online is a free statistics calculator and math toolkit with step-by-step solutions, textbook formulas, APA write-ups, and free branded PDF reports that include your inputs, formulas applied, worked steps, and final results (plus Word/CSV). Hypothesis tests, descriptive statistics, probability, regression, algebra, finance, and more.",
  /** Keep ≤155 chars for SEO crawlers */
  metaDescription:
    "Free statistics calculator online for t-tests, SD, mean median mode, probability, and 200+ tools. Instant formulas, steps, and PDF export — no signup.",
  /**
   * 40–60 word answer block for “What is Stats Calculator Online?” (AI extractability).
   * Keep self-contained so AI systems can cite it without surrounding context.
   */
  definitionAnswer:
    "Stats Calculator Online is a free statistics and math calculator site: pick a tool, enter data, and read the formula, worked steps, and exportable result. Core coverage includes t-tests, descriptive stats, probability, regression, algebra, and finance—no install or account required.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://statscalculatoronline.com",
  locale: "en_US",
  author: "Stats Calculator Online",
  /** Named editor/reviewer shown on tool guides (E-E-A-T). */
  editor: "Stats Calculator Online editorial team",
  twitter: "@statscalculatoronline",
  contactEmail: "hello@statscalculatoronline.com",
  /**
   * Stable site-level content date (do not bump on routine deploys).
   * Update only when homepage / about / catalog copy meaningfully changes.
   */
  contentUpdated: "2026-12-02",
  /** Search Console HTML-tag verification content */
  googleSiteVerification: "JGq8tz4ab7qaJgvaz0TguRXWR33ow1K7Q1J6DvLq4qI",
  /** Google Tag Manager container */
  gtmId: "GTM-NCQ3LNDD",
  /** Google AdSense publisher client */
  adsenseClient: "ca-pub-9457208945905981",
  keywords: [
    "Stats Calculator Online",
    "statistics calculator",
    "stats calculator",
    "stat calculator",
    "statistic calculator",
    "statistical calculator",
    "statistics calculator online",
    "online statistics calculator",
    "free statistics calculator",
    "statistics calculators",
    "statistical calculators",
    "stats calc",
    "standard deviation calculator",
    "t-test calculator",
    "percentage increase calculator",
    "percent difference calculator",
    "descriptive statistics calculator",
    "probability calculator",
    "math calculator online",
  ],
} as const;
