import { isOptional } from "@/lib/calculators/fieldHelpers";
import type { FieldDef } from "@/lib/calculators/fields";

/**
 * Engine-aware Sample data for CalculatorRunner.
 * Matrix / paired tools must not reuse the univariate list — parseMatrix
 * treats a single comma line as one row.
 */

const UNI = "12, 15, 14, 18, 21, 19, 16, 14, 22, 17, 15, 20";

/** Non-overlapping ranks → Mann–Whitney U = 0 (exact p ≈ 0.0022 for n=6,6). */
const TWO_GROUPS = `Group A: 1, 2, 3, 4, 5, 6
Group B: 10, 11, 12, 13, 14, 15`;

const THREE_GROUPS = `Group A: 10, 12, 14, 15, 16, 18
Group B: 8, 9, 11, 12, 13, 14
Group C: 22, 24, 25, 26, 28, 30`;

const XY = `1, 2
2, 3
3, 5
4, 7
5, 8`;

const XYZ = `1, 2, 3
2, 3, 4
3, 5, 5
4, 7, 6
5, 8, 7`;

const PCA_LIKE = `1.0, 1.05, 0.95
2.0, 1.95, 2.05
3.0, 3.1, 2.9
4.0, 3.9, 4.1
5.0, 5.05, 4.95
1.5, 1.45, 1.55
2.5, 2.55, 2.45
3.5, 3.45, 3.55
4.5, 4.55, 4.45
5.5, 5.4, 5.6`;

const EFA = `0.62, 0.78, 0.64
0.37, 0.23, 0.06
0.29, 0.45, 0.4
0.72, 0.7, 0.72
1.63, 1.42, 1.61
1.09, 1.39, 1.28
1.1, 1.1, 1.12
1.46, 1.15, 1.32
1.66, 1.67, 1.7
1.43, 1.72, 1.52
0.93, 1.23, 1.02
0.7, 0.73, 0.64`;

const CCA = `3.74, 1.57, 3.29, 3.05
4.12, 0.48, 3.05, 2.27
1.49, 3.66, 2.74, 3.18
0.94, 4.45, 2.82, 3.32
4.17, 2.99, 4.43, 4.16
2.39, 3.16, 3.41, 3.46
3.24, 3.33, 3.82, 3.73
2.07, 3.04, 3.05, 3.14
4.84, 2.75, 4.75, 4.31
4.47, 1.37, 3.55, 3.23`;

const LDA = `1.2, 3.4, 0
2.1, 2.8, 0
1.5, 3.1, 0
1.8, 2.9, 0
4.5, 1.1, 1
4.2, 1.4, 1
4.8, 0.9, 1
4.0, 1.2, 1`;

const MLR = `5, 1, 2
7, 2, 3
8, 3, 3
10, 4, 5
12, 5, 6`;

const TOBIT = `0, 1
0, 0.5
0, 0.2
1.2, 1.5
2.5, 2.0
3.1, 2.5
0, 0.8
4.0, 3.0
2.0, 1.8
0, 0.3`;

const CRONBACH = `4, 5, 4
3, 4, 3
5, 5, 4
2, 3, 2
4, 4, 5`;

const FRIEDMAN = `1, 2, 3
2, 3, 4
3, 1, 2
4, 3, 5
2, 2, 3`;

const PAIRED = `10,8
12,9
14,11
15,12
16,13`;

const SURVIVAL = `12,1
18,0
25,1
30,1
40,0`;

/** Balanced 2×2 with 3 replicates per cell (y, A, B). */
const TWO_WAY = `10, A, X
12, A, X
11, A, X
20, A, Y
22, A, Y
21, A, Y
14, B, X
15, B, X
13, B, X
30, B, Y
32, B, Y
31, B, Y`;

/** Balanced 2×2×2 with 2 replicates per cell (y, A, B, C). */
const THREE_WAY = `10, A, X, L
11, A, X, L
14, A, X, H
15, A, X, H
12, A, Y, L
13, A, Y, L
16, A, Y, H
17, A, Y, H
20, B, X, L
21, B, X, L
18, B, X, H
19, B, X, H
22, B, Y, L
23, B, Y, L
28, B, Y, H
29, B, Y, H`;

const ANCOVA = `12, A, 40
14, A, 42
13, A, 41
16, B, 38
18, B, 41
17, B, 39
15, C, 39
17, C, 43
16, C, 40`;

/** 3 groups × 3 obs × 2 outcomes for Rao F checks. */
const MANOVA = `A, 2.1, 3.2
A, 2.3, 3.4
A, 2.0, 3.1
B, 4.5, 5.1
B, 4.8, 5.3
B, 4.6, 5.0
C, 3.0, 4.0
C, 3.2, 4.2
C, 2.9, 3.9`;

const CONTINGENCY = `10, 5
3, 12`;

const GAGE = `10, 11, 10
12, 12, 13
9, 10, 9
15, 14, 15`;

/** Per-engine overrides (merged onto defaults / field defaults). */
export const SAMPLE_BY_ENGINE: Record<string, Record<string, string>> = {
  // Charts / paired
  "chart-scatter": { data: XY },
  "chart-ba": { data: XY },
  "chart-slope": { data: XY },
  "chart-bubble": { data: XYZ },
  "chart-heatmap": { data: CONTINGENCY },
  "chart-radar": { data: PCA_LIKE },
  "chart-bell": { mean: "0", sd: "1", x: "0" },
  "chart-bar": { data: UNI },
  "chart-hist": { data: UNI },
  "chart-pie": { data: UNI },
  "chart-box": { data: UNI },
  "chart-line": { data: UNI },
  "chart-area": { data: UNI },
  "chart-density": { data: UNI },
  "chart-dot": { data: UNI },
  "chart-violin": {
    data: `Group A: 10, 11, 12, 12, 13, 14, 15, 16
Group B: 18, 19, 20, 20, 21, 22, 23, 24
Group C: 8, 9, 9, 10, 11, 12, 13, 14`,
  },
  "chart-forest": {
    data: "0.42, 0.21, 0.63\n0.15, -0.05, 0.35\n0.55, 0.30, 0.80\n0.28, 0.05, 0.51",
  },
  "chart-roc": {
    data: "0.1,0\n0.25,0\n0.4,0\n0.35,1\n0.55,0\n0.6,1\n0.75,1\n0.85,1\n0.2,0\n0.9,1",
  },
  "chart-sankey": {
    data: "0,1,40\n0,2,25\n1,3,30\n1,4,10\n2,3,20\n2,4,5",
  },
  "chart-venn": { data: "40, 35, 12" },
  "chart-qq": { data: UNI },
  "chart-pareto": { data: UNI },
  "chart-lollipop": { data: UNI },
  "chart-control": { data: UNI },
  "chart-waterfall": { data: "10, -3, 5, -2, 8, -4, 6" },
  "chart-funnel": { data: "100, 80, 50, 20, 5" },
  "chart-builder": { data: UNI },
  "chart-ai": { data: UNI },
  "molar-mass": { formula: "Ca(OH)2" },
  "factorial-design": { n: "3", k: "3" },

  // Bivariate
  correlation: { data: XY },
  covariance: { data: XY },
  "ci-corr": { data: XY },
  slr: { data: XY },
  "quad-reg": { data: XY },
  "exp-reg": { data: "1,2\n2,4\n3,8\n4,16\n5,32" },
  "poly-reg": { data: "1,1\n2,4\n3,9\n4,16\n5,25", degree: "2" },
  "point-biserial": { data: "0,10\n0,12\n0,11\n1,15\n1,14\n1,16\n0,13\n1,17" },
  logrank: { data: "12,1,A\n18,0,A\n25,1,A\n14,1,B\n22,0,B\n30,1,B" },
  cox: { data: "12,1,A\n18,0,A\n25,1,A\n14,1,B\n22,0,B\n30,1,B" },
  iv: { data: "10,2,5\n12,3,6\n9,1,4\n11,2.5,5.5\n13,3.2,7\n14,4.1,7.5\n10.5,1.8,4.8" },
  rdd: {
    data: "10,-2\n11,-0.5\n14,0.2\n13,1.5\n16,2.0\n9,-1.5\n15,0.8",
    cutoff: "0",
  },
  panel: { data: "1,2,1\n2.4,3,1\n2.9,4,1\n5,6,2\n4.2,5,2\n6.1,7,2\n3,2,3\n4.1,3,3\n4.8,4,3" },
  crossover: { data: "1,10,12,AB\n2,9,11,BA\n3,10,13,AB\n4,8,10,BA" },
  vintage: { data: "2020,1,0.02\n2020,2,0.03\n2020,3,0.04\n2021,1,0.015\n2021,2,0.025" },
  "partial-corr": { data: "2, 4, 1\n3, 5, 3\n5, 9, 2\n6, 8, 5\n8, 13, 4\n9, 12, 6" },

  // Matrix / multivariate
  contingency: { data: CONTINGENCY },
  "chi-ind": { data: CONTINGENCY },
  fisher: { data: CONTINGENCY },
  mcnemar: { data: CONTINGENCY },
  "chi-gof": { data: "10, 20, 30", expected: "15, 20, 25" },
  cronbach: { data: CRONBACH },
  friedman: { data: FRIEDMAN },
  pca: { data: PCA_LIKE },
  efa: { data: EFA },
  cfa: { data: PCA_LIKE },
  lda: { data: LDA },
  cca: { data: CCA, nX: "2" },
  mlr: { data: "12, 2, 5\n15, 3, 6\n14, 4, 4\n20, 5, 8\n19, 6, 6\n25, 7, 9\n24, 8, 7\n29, 9, 10" },
  "log-reg": { data: "0, 1.0\n0, 1.5\n0, 2.0\n1, 2.2\n0, 2.8\n1, 3.0\n0, 3.3\n1, 3.7\n1, 4.2\n1, 5.0" },
  tobit: { data: TOBIT, limit: "0" },

  // Adv
  "gage-rr": { data: GAGE },
  "process-cap-nonnormal": { data: UNI, lsl: "8", usl: "28" },
  "process-cap": { data: UNI, lsl: "8", usl: "28" },
  // Multi-row matrix (single comma line is one observation — clustering needs ≥2 rows)
  "hierarchical-cluster": {
    data: "1,2\n1.5,1.8\n5,8\n8,8\n1,0.6\n9,11",
    k: "2",
  },
  kmeans: {
    data: "1,2\n1.5,1.8\n5,8\n8,8\n1,0.6\n9,11",
    k: "2",
  },

  // Grades
  gpa: { data: "A, 3\nB+, 4\nA-, 3" },
  "grade-weighted": { data: "92, 20\n85, 30\n88, 50" },

  // Two-group hypothesis tools (blank-line / labeled groups — not a flat list)
  "two-sample-t": { data: TWO_GROUPS, equalVar: "false" },
  "mann-whitney": { data: TWO_GROUPS },
  permutation: { data: TWO_GROUPS },
  "ci-diff-means": { data: TWO_GROUPS },
  levene: { data: "Group A: 10, 12, 14, 15, 16, 18\nGroup B: 4, 9, 13, 18, 22, 27" },

  // Multi-group
  kruskal: { data: THREE_GROUPS },
  "one-way-anova": { data: THREE_GROUPS },
  "welch-anova": { data: THREE_GROUPS },
  tukey: { data: THREE_GROUPS },
  scheffe: { data: THREE_GROUPS },
  dunnett: { data: THREE_GROUPS },
  "games-howell": { data: THREE_GROUPS },
  dunn: { data: THREE_GROUPS },
  "two-way-anova": { data: TWO_WAY },
  "three-way-anova": { data: THREE_WAY },
  "rm-anova": { data: FRIEDMAN },
  ancova: { data: ANCOVA },
  manova: { data: MANOVA },
  "paired-t": { data: PAIRED },
  wilcoxon: { data: PAIRED },
  km: { data: SURVIVAL },

  // Count / proportion
  "binomial-test": { successes: "60", n: "100", p0: "0.5" },
  "one-prop-z": { successes: "60", n: "100", p0: "0.5" },
  "two-prop-z": { x1: "45", n1: "100", x2: "30", n2: "100" },
  "ab-test": { x1: "45", n1: "100", x2: "30", n2: "100" },

  "two-sample-z": {
    dataA: "10, 12, 14, 15, 16, 18",
    dataB: "8, 9, 11, 12, 13, 20",
    sigma1: "3",
    sigma2: "3",
  },
  "effect-size": {
    design: "two",
    dataA: "10, 12, 14, 15, 16, 18",
    dataB: "8, 9, 11, 12, 13, 14",
  },

  zscore: { data: UNI },
  critical: { distribution: "t", df: "10", alpha: "0.05", alternative: "two-sided" },
  "sample-size": { kind: "mean", sd: "1", delta: "0.5", power: "0.8", alpha: "0.05" },
  "odds-convert": { a: "5", b: "2" },
  "dist-binom": { k: "3", n: "10", p: "0.4" },
  "dist-hyper": { k: "2", N: "50", K: "10", n: "5" },

  // Sample buttons that previously fell back to UNI / empty fields
  mediator: { data: "10,2,3\n12,3,5\n9,1,2\n15,5,6\n11,2,4\n14,4,4\n16,5,7\n13,4,6" },
  moderator: { data: "10,2,1\n12,3,2\n9,1,1\n17,5,3\n11,2,2\n14,4,1\n16,4,3\n10,1,3\n13,3,3" },
  "response-rate": { responses: "72", invited: "100" },
  "vote-percent": { data: "120, 95, 40" },
  bartlett: { data: "1,2,3,4\n\n5,6,7,9\n\n2,3,3,4" },
  "hartley-fmax": { data: "1,2,3,4\n\n5,6,7,9\n\n2,3,3,4" },
  bonferroni: { pvalues: "0.01, 0.04, 0.20", alpha: "0.05" },
  "chi-homogeneity": { data: "20,30,25\n18,22,40" },
  "one-sample-z": { data: UNI, mu0: "16", sigma: "3" },
  "roc-auc": {
    data: "0.1,0\n0.4,0\n0.35,1\n0.8,1\n0.6,1\n0.2,0",
    threshold: "0.5",
  },
  "basic-prob": { pA: "0.3", pB: "0.4", pAandB: "0.1" },
  "expected-value": { values: "1,2,3,4", probs: "0.1,0.2,0.3,0.4" },
  multinomial: { n: "10", probs: "0.2,0.3,0.5", counts: "2,3,5" },
  vif: { data: "1,2,3\n2,3,1\n3,3,6\n4,5,2\n5,5,9\n6,7,4\n7,6,8" },
  "fleiss-kappa": { data: "0,0,5\n0,4,1\n5,0,0\n1,4,0\n0,1,4\n5,0,0" },
  "one-sample-t": { data: UNI, mu0: "16" },
  spearman: { data: "1, 2\n2, 4\n3, 5\n4, 4\n5, 7\n6, 9" },
  kendall: { data: "1, 2\n2, 4\n3, 5\n4, 4\n5, 7\n6, 9" },
  "slope-test": { data: "1, 2\n2, 4\n3, 5\n4, 4\n5, 7\n6, 9" },
  irr: { data: "1, 1\n2, 2\n1, 1\n3, 2\n2, 2\n3, 3\n1, 2\n3, 3" },
  likert: { data: "4, 5, 3, 4, 2, 5, 4, 3, 4, 5, 1, 4" },
  tost: { data: "0.1, -0.2, 0.05, 0.0, -0.1, 0.15, 0.02", low: "-0.5", high: "0.5" },
  pvalue: { statistic: "2.1", distribution: "z", alternative: "two-sided" },
  npv: { rate: "10", cashflows: "-1000, 300, 400, 500" },
  did: { treatPre: "20", treatPost: "30", ctrlPre: "18", ctrlPost: "22" },
  "ci-diff-props": { x1: "45", n1: "100", x2: "30", n2: "100" },
  "dist-t": { x: "2.1", df: "10" },
  "dist-chi": { x: "9.5", df: "5" },
  "dist-f": { x: "3.2", df1: "3", df2: "20" },
  "dist-pois": { k: "2", lambda: "3" },
  "dist-geom": { k: "3", p: "0.4" },
  "dist-nbinom": { k: "6", r: "3", p: "0.5" },
  "dist-exp": { x: "1.5", rate: "1" },
  "dist-gamma": { x: "2.5", shape: "2", scale: "1" },
  "dist-beta": { x: "0.6", alpha: "2", beta: "2" },
  "dist-unif": { x: "0.3", a: "0", b: "1" },
  "dist-weibull": { x: "1.2", scale: "1", shape: "1.5" },
  "dist-lognorm": { x: "1.8", mean: "0", sd: "1" },
  "dist-logistic": { x: "0.8", mean: "0", scale: "1" },
  "final-grade": { current: "86", desired: "88", finalWeight: "30" },
  moe: { kind: "proportion", n: "100", p: "0.5", level: "0.95" },
};

const FIELD_FALLBACKS: Record<string, string> = {
  data: UNI,
  experimental: "48.2",
  theoretical: "50",
  oddsFor: "3",
  oddsAgainst: "2",
  text: "Stats Calculator Online makes free reports easy. Stats Calculator Online helps students write results.",
  names: "Ada\nGrace\nAlan\nKatherine\nDorothy",
  current: "85",
  desired: "90",
  finalWeight: "20",
  successes: "60",
  n: "100",
  p0: "0.5",
  a: "5",
  b: "2",
};

/**
 * Build sample form values for an engine given its field list.
 * Keeps prior values (usually field defaults), then fills from engine map / fallbacks.
 */
export function sampleValuesFor(
  engine: string,
  fields: FieldDef[],
  prev: Record<string, string>,
): Record<string, string> {
  const next = { ...prev };
  const byEngine = SAMPLE_BY_ENGINE[engine] ?? {};

  for (const f of fields) {
    if (byEngine[f.name] != null) next[f.name] = byEngine[f.name];
    else if (f.defaultValue != null && f.defaultValue !== "") next[f.name] = f.defaultValue;
    else if (f.type === "textarea" && /^[-\d]/.test(f.placeholder ?? "")) next[f.name] = f.placeholder!;
    else if (!isOptional(f) && FIELD_FALLBACKS[f.name] != null) next[f.name] = FIELD_FALLBACKS[f.name];
    else if (f.type === "textarea" && f.placeholder && !isOptional(f)) next[f.name] = f.placeholder;
  }

  return next;
}
