export type CategoryDef = {
  id: string;
  name: string;
  description: string;
};

export type CalculatorDef = {
  category: string;
  slug: string;
  title: string;
  description: string;
  /** Engine key used by CalculatorRunner */
  engine: string;
  formula?: string;
  keywords?: string[];
  /** Optional SERP/H1 override (already includes words like Calculator/Checker) */
  metaTitle?: string;
  /** When true: robots noindex and omit from XML sitemap until the tool PASSes QA */
  noIndex?: boolean;
};
