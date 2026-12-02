import type { CalculatorGuideContent } from "./types";

/**
 * Category tips/interpretation only.
 * Do not put shared whenToUse/overview here — that stamped identical
 * "problem solved" copy onto every page in the category.
 */
export const categoryGuides: Record<
  string,
  Partial<CalculatorGuideContent> & { interpretation?: string[] }
> = {
  "descriptive-statistics": {
    tips: ["Paste numbers separated by commas, spaces, or new lines."],
  },
  "hypothesis-testing": {
    tips: ["State H₀ and H₁ before looking at the p-value."],
  },
  probability: {
    tips: ["Confirm whether you need P(X = x), P(X ≤ x), or a critical value."],
  },
  "confidence-interval": {
    tips: [
      "A 95% CI does not mean the parameter has a 95% probability of lying inside this realized interval.",
    ],
  },
  "regression-analysis": {
    tips: ["Do not extrapolate far outside the observed predictor range."],
  },
  correlation: {
    tips: ["Pearson assumes roughly linear association; use Spearman for ordinal/monotonic data."],
  },
  "experimental-design": {
    tips: ["Fix your primary endpoint before computing n."],
  },
  finance: {
    tips: ["Results are educational estimates, not personalized financial advice."],
  },
  percentages: {
    tips: ["Percent change uses the starting value in the denominator."],
  },
  algebra: {
    tips: ["Check domain restrictions (even roots of negatives, logs of non-positives)."],
  },
  "geometry-plane": {
    tips: ["Keep units consistent across all inputs."],
    interpretation: [
      "Area results are in square units of your length unit.",
      "Coordinate tools assume a flat Cartesian plane.",
    ],
  },
  "geometry-solids": {
    tips: [
      "Use perpendicular (vertical) height for volume—not slant height along a face.",
      "Keep every length in the same unit before multiplying.",
      "Distinguish lateral area from total surface area when both are shown.",
    ],
    interpretation: [
      "Volume is in cubic units of your length unit.",
      "A pyramid or cone holds one-third the volume of a prism or cylinder with the same base and height.",
    ],
  },
  conversions: {
    tips: [
      "Match the from-unit to the number you already have, then convert.",
      "For temperature, remember C↔F needs an offset—not only a scale factor.",
    ],
    interpretation: [
      "Read the output unit on the result row before using the number downstream.",
    ],
  },
  chart: {
    tips: ["Paste the series or pairs the chart asks for, then download PNG/SVG from the chart panel when needed."],
  },
  physics: {
    tips: ["SI units are assumed unless noted."],
  },
  health: {
    interpretation: [
      "Results are educational estimates only.",
      "Clinical decisions need a qualified clinician.",
    ],
    tips: ["Outputs are educational only and not medical advice.", "Prefer YYYY-MM-DD for date fields."],
  },
  time: {
    tips: ["Prefer ISO dates YYYY-MM-DD to avoid day/month ambiguity."],
  },
  "matrix-algebra": {
    tips: ["Determinant is defined only for square matrices.", "Inner dimensions must agree for multiplication."],
  },
  "cluster-analysis": {
    tips: ["Standardize variables on different scales before clustering.", "Try several k and inspect silhouette/elbow qualitatively."],
  },
  "reliability-analysis": {
    tips: ["Cronbach’s α rises with more items; high α ≠ unidimensionality.", "Kappa accounts for chance agreement."],
  },
  "multivariate-analysis": {
    tips: [
      "PCA/EFA/CFA expect rows = observations and columns = variables.",
      "For LDA, put the numeric group code in the last column.",
      "For CCA, set nX to the width of the first variable set; remaining columns are set Y.",
      "Interpret loadings and canonical correlations with subject-matter context—not just magnitude.",
    ],
  },
  "survival-analysis": {
    tips: ["Do not treat censored times as events.", "Check proportional-hazards assumptions for Cox models."],
  },
  "causal-inference": {
    tips: ["Estimators do not create identification—design assumptions do.", "Report robustness checks."],
  },
  "credit-analysis": {
    tips: ["Align cohort definitions before comparing vintages."],
  },
  "academic-grades": {
    tips: ["Confirm your syllabus weights before trusting the target score."],
  },
  "random-tools": {
    tips: ["Not for cryptographic passwords unless the page says otherwise."],
  },
  "text-tools": {
    tips: ["Counting rules (spaces, punctuation) vary—check the result definition."],
  },
  "discrete-mathematics": {
    tips: ["nPr and nCr require 0 ≤ r ≤ n for standard definitions."],
  },
  trigonometry: {
    tips: ["Confirm degrees vs radians before interpreting results."],
  },
  construction: {
    tips: ["Add waste factors from your local practice.", "Keep length units consistent."],
  },
  technology: {
    tips: ["Diagonal size and resolution both affect PPI."],
  },
  fractions: {
    tips: ["Results are reduced to lowest terms when possible."],
  },
  "general-math": {
    tips: ["GCF/LCM of many numbers reduce pairwise."],
  },
  chemistry: {
    tips: ["Check chemical formulas for element symbols and subscripts."],
  },
  games: {
    tips: ["Educational or demo tools only—not official scorers or betting advice."],
  },
  "measurement-systems": {
    tips: ["Include enough parts and operators for stable variance components."],
  },
};
