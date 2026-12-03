import type { CalculatorDef } from "@/lib/calculators/types";
import { fieldsForEngine } from "@/lib/calculators/fields";
import { categoryGuides } from "./byCategory";
import { engineGuides } from "./byEngine";
import { engineExtras } from "./engineExtras";
import { clusterEngineGuides } from "./clusterRemediation";
import { fallbackEngineGuides } from "./fallbackRemediation";
import { getSlugGuide } from "./bySlug";
import { domainFor } from "./domains";
import { buildOutline } from "./outline";
import type { CalculatorGuideContent, CalculatorOutline, FormulaBlock } from "./types";

export type { CalculatorGuideContent, CalculatorOutline, FormulaBlock } from "./types";
export { getSlugGuide } from "./bySlug";

/**
 * Formula-only aliases for engines that truly share the same math.
 * Overview / example / whenToUse NEVER come from an alias — only from
 * bySlug → engineExtras → engineGuides[own key] → fallback.
 */
const FORMULA_ALIASES: Record<string, string> = {
  // True shared compute families (formulas only)
  "basic-stats": "descriptive",
  "descriptive-full": "descriptive",
  "stddev-only": "standard-deviation",
  "variance-only": "standard-deviation",
  "range-var-sd": "standard-deviation",
  quartile: "five-number",
  "iqr-only": "five-number",
  midhinge: "five-number",
  zscore: "z-score",
  "dist-normal": "normal-distribution",
  "dist-binom": "binomial",
  "dist-pois": "poisson",
  "ci-mean": "confidence-mean",
  "ci-prop": "confidence-proportion",
  "linear-reg": "linear-regression",
  "simple-regression": "linear-regression",
  "multiple-reg": "multiple-regression",
  "multi-regression": "multiple-regression",
  "logistic-reg": "logistic-regression",
  "partial-regression": "multiple-regression",
  kruskal: "kruskal-wallis",
  wilcoxon: "wilcoxon-signed",
  "one-way-anova": "anova",
  "chi-gof": "chi-square",
  "chi-ind": "chi-square",
  "sample-size-fpc": "sample-size",
  // stratified-n is survey-n + FPC — own formulas in engineExtras (do not alias sample-size)
  "compound-interest": "compound",
  "loan-payment": "loan",
  amortization: "loan",
  mortgage: "loan",
  "percent-of": "percentage",
  pythagoras: "pythagorean",
  "right-triangle": "pythagorean",
  circle: "area-circle",
  sphere: "volume-sphere",
  "geo-sphere": "volume-sphere",
  convert: "unit-convert",
  "unit-conversion": "unit-convert",
  // key mismatch: registry engine "percentile" vs guide "percentiles"
  percentile: "percentiles",
};

function mergeGuide(
  base: Partial<CalculatorGuideContent>,
  extra: Partial<CalculatorGuideContent>,
): Partial<CalculatorGuideContent> {
  return {
    overview: extra.overview ?? base.overview,
    whenToUse: extra.whenToUse ?? base.whenToUse,
    example: extra.example ?? base.example,
    howTo: extra.howTo?.length ? extra.howTo : base.howTo,
    formulas: extra.formulas?.length ? extra.formulas : base.formulas,
    interpretation: extra.interpretation?.length ? extra.interpretation : base.interpretation,
    tips: [...(base.tips ?? []), ...(extra.tips ?? [])].filter(
      (t, i, arr) => arr.indexOf(t) === i,
    ),
    faq: extra.faq?.length ? extra.faq : base.faq,
  };
}

/** Own-key guides only — never pull overview from a different engine. */
function ownEngineGuide(engine: string): Partial<CalculatorGuideContent> {
  // fallbackRemediation is weakest; engineExtras / cluster win when present.
  return {
    ...(fallbackEngineGuides[engine] ?? {}),
    ...(engineGuides[engine] ?? {}),
    ...(engineExtras[engine] ?? {}),
    ...(clusterEngineGuides[engine] ?? {}),
  };
}

function formulasForEngine(engine: string, title: string): FormulaBlock[] {
  const own = ownEngineGuide(engine).formulas;
  if (own?.length) return own;

  const alias = FORMULA_ALIASES[engine];
  if (alias) {
    const fromAlias =
      engineExtras[alias]?.formulas ??
      engineGuides[alias]?.formulas ??
      engineExtras[engine]?.formulas;
    if (fromAlias?.length) return fromAlias;
  }

  // No fuzzy title/engine matching — wrong formula cards caused "formula of another tool".
  void title;
  return [];
}

function howToFromFields(calc: CalculatorDef): string[] {
  const fields = fieldsForEngine(calc.engine);
  if (!fields.length) {
    return [
      "Fill each required field with the values matching the labels.",
      "Click Calculate to see the result and any step-by-step working.",
      "Re-run when an input changes.",
    ];
  }

  const labels = fields.slice(0, 4).map((f) => f.label);
  const hasSample = fields.some((f) => f.name === "sampleType");
  const hasAlpha = fields.some((f) => f.name === "alpha" || f.name === "alternative");
  const hasLevel = fields.some((f) => f.name === "level");
  const hasData = fields.some((f) => f.type === "textarea" || f.name === "data");

  const steps: string[] = [];
  if (hasData) {
    steps.push(
      `Enter ${labels[0] ?? "your data"} as labeled (lists accept commas, spaces, or new lines).`,
    );
  } else {
    steps.push(`Fill ${labels.join(", ")}${fields.length > 4 ? ", and the remaining fields" : ""}.`);
  }
  if (hasSample) steps.push("Choose Sample vs Population when that option appears.");
  else if (hasAlpha) steps.push("Set α and the alternative hypothesis if those controls are shown.");
  else if (hasLevel) steps.push("Set the confidence level if that field is shown.");
  else if (labels[1]) steps.push(`Confirm ${labels[1]} matches your problem units and format.`);
  steps.push("Click Calculate, then read the primary result and the steps.");
  return steps.slice(0, 4);
}

function interpretationForDomain(
  domain: ReturnType<typeof domainFor>,
  category: string,
  catInterpretation: string[] | undefined,
): string[] {
  const extra = catInterpretation ?? [];
  switch (domain) {
    case "health":
      return [
        "Read the primary estimate first.",
        "Outputs are educational only and do not replace clinical care.",
        ...extra,
      ];
    case "chart":
      return [
        "The chart should reflect the numbers you entered.",
        "Empty or flat charts usually mean missing or non-numeric data.",
        ...extra,
      ];
    case "stats":
      if (category === "descriptive-statistics") {
        return [
          "Read the primary summary first.",
          "Report the sample size with every summary.",
          ...extra,
        ];
      }
      return [
        "Read the primary statistic first, then secondary outputs.",
        "Statistical significance is not the same as practical importance.",
        ...extra,
      ];
    case "finance":
      return [
        "Read the primary money result first.",
        "Educational estimate only—not a lender quote.",
        ...extra,
      ];
    case "geometry":
      return [
        "Area is in square units and volume in cubic units of your length unit.",
        ...extra,
      ];
    default:
      return [
        "Read the primary result first, then any secondary outputs.",
        "Match units and assumptions to your problem before using the number.",
        ...extra,
      ];
  }
}

function cleanDescription(desc: string): string {
  return desc
    .replace(/\.*$/, "")
    .replace(
      /^(compute|calculates?|convert|find|get|generate|plan|assess|compare|pick|draw|plot|test|evaluate|solve|return)\s+/i,
      "",
    )
    .trim();
}

function buildFallback(calc: CalculatorDef): CalculatorGuideContent {
  const cat = categoryGuides[calc.category] ?? {};
  const domain = domainFor(calc.category);
  const title = calc.title.replace(/\s+calculator$/i, "").trim();
  const topic = (() => {
    const d = cleanDescription(calc.description);
    return d ? d.charAt(0).toLowerCase() + d.slice(1) : title.toLowerCase();
  })();

  // Prefer a short definitional overview over the old “reports … from labeled inputs” template.
  const overview = `${title} is a free online calculator for ${topic}. Enter the labeled inputs, click Calculate, and read the primary result with transparent working steps.`;

  return {
    overview,
    whenToUse:
      cat.whenToUse ??
      `Use this ${title} tool when you specifically need ${topic} rather than a related calculator.`,
    howTo: howToFromFields(calc),
    formulas: formulasForEngine(calc.engine, calc.title),
    interpretation: interpretationForDomain(domain, calc.category, cat.interpretation),
    tips: [...(cat.tips ?? []).slice(0, 2)],
  };
}

export function getCalculatorGuide(calc: CalculatorDef): CalculatorGuideContent {
  const fromSlug = getSlugGuide(calc.slug) ?? {};
  const fromOwnEngine = ownEngineGuide(calc.engine);
  const fromCategory = categoryGuides[calc.category] ?? {};
  const fallback = buildFallback(calc);

  // Layer order: fallback → category (tips only via merge) → own engine → slug wins
  // Category must NOT overwrite overview when it has none; mergeGuide already uses ??
  const merged = mergeGuide(
    mergeGuide(mergeGuide(fallback, fromCategory), fromOwnEngine),
    fromSlug,
  );

  // If formulas still empty, try formula alias as last resort (never for overview)
  let formulas = merged.formulas ?? fallback.formulas;
  if (!formulas?.length) {
    formulas = formulasForEngine(calc.engine, calc.title);
  }

  return {
    overview: merged.overview ?? fallback.overview,
    whenToUse: merged.whenToUse,
    howTo: merged.howTo ?? fallback.howTo,
    formulas: formulas ?? [],
    interpretation: merged.interpretation ?? fallback.interpretation,
    tips: merged.tips ?? fallback.tips,
    example: merged.example,
    faq: merged.faq,
  };
}

/** Full Understanding & Using outline for every calculator page */
export function getCalculatorOutline(calc: CalculatorDef): CalculatorOutline {
  return buildOutline(calc, getCalculatorGuide(calc));
}
