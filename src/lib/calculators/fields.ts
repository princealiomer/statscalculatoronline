import { when } from "./fieldHelpers";
import { fieldsExtra } from "./fieldsExtra";
import { fieldsExtra2 } from "./fieldsExtra2";
import { fieldsAdv } from "./fieldsAdv";

export type FieldDef = {
  name: string;
  label: string;
  type?: "textarea" | "text" | "number" | "select";
  placeholder?: string;
  options?: { value: string; label: string }[];
  defaultValue?: string;
  /** Only shown while the named select field has one of these values. */
  showIf?: { field: string; in: string[] };
};

/** Charts whose columns have a fixed meaning: field label and example rows. */
const CHART_FORMATS: Record<string, [label: string, example: string]> = {
  "chart-venn": ["Size of A, size of B, size of the overlap", "40, 35, 12"],
  "chart-forest": ["Rows: estimate, lower limit, upper limit", "0.42, 0.21, 0.63\n0.15, -0.05, 0.35"],
  "chart-roc": ["Rows: score, true label (0 or 1)", "0.1, 0\n0.4, 0\n0.35, 1\n0.8, 1"],
  "chart-sankey": ["Rows: source number, target number, amount", "0, 1, 40\n0, 2, 25"],
  "chart-bubble": ["Rows: x, y, bubble size", "1, 2, 3\n2, 3, 4\n3, 5, 5"],
  "chart-heatmap": ["Grid of numbers, one row per line", "10, 5\n3, 12"],
  "chart-radar": ["Rows: one series per line, same number of axes", "4, 3, 5, 2\n3, 4, 2, 5"],
  "chart-violin": ["Groups, one per line (name: values)", "Group A: 10, 11, 12\nGroup B: 18, 19, 20"],
};

const dataField: FieldDef = {
  name: "data",
  label: "Data",
  type: "textarea",
  placeholder: "Paste numbers separated by commas, spaces, or new lines (spreadsheet paste OK)",
};

const sampleField: FieldDef = {
  name: "sampleType",
  label: "Data type",
  type: "select",
  options: [
    { value: "sample", label: "Sample" },
    { value: "population", label: "Population" },
  ],
  defaultValue: "sample",
};

const pairedField: FieldDef = {
  name: "data",
  label: "Paired / bivariate data",
  type: "textarea",
  placeholder: "One pair per line: x,y",
};

const groupsField: FieldDef = {
  name: "data",
  label: "Groups",
  type: "textarea",
  placeholder: "Group A: 1,2,3\nGroup B: 4,5,6\n\nor blank-line separated groups",
};

const altField: FieldDef = {
  name: "alternative",
  label: "Alternative",
  type: "select",
  options: [
    { value: "two-sided", label: "Two-sided" },
    { value: "less", label: "Less than" },
    { value: "greater", label: "Greater than" },
  ],
  defaultValue: "two-sided",
};

const alphaField: FieldDef = {
  name: "alpha",
  label: "Significance level α",
  type: "number",
  defaultValue: "0.05",
};

const levelField: FieldDef = {
  name: "level",
  label: "Confidence level",
  type: "number",
  defaultValue: "0.95",
};

export function fieldsForEngine(engine: string): FieldDef[] {
  if (
    [
      "descriptive-full",
      "basic-stats",
      "range-var-sd",
      "cv",
      "std-error",
      "skewness",
      "kurtosis",
      "zscore",
    ].includes(engine)
  ) {
    if (engine === "zscore") {
      return [
        dataField,
        sampleField,
        { name: "mean", label: "Mean (optional for single x)", type: "number" },
        { name: "sd", label: "SD (optional for single x)", type: "number" },
      ];
    }
    return [dataField, sampleField];
  }

  if (
    [
      "mean-median-mode",
      "mode-only",
      "midhinge",
      "average",
      "sum",
      "five-number",
      "mad",
      "medad",
      "geomean",
      "harmean",
      "freq-table",
      "likert",
      "chart-bar",
      "chart-pie",
      "chart-hist",
      "chart-box",
      "chart-dot",
      "chart-density",
      "chart-violin",
      "chart-stem",
      "chart-line",
      "chart-area",
      "chart-pareto",
      "chart-lollipop",
      "chart-control",
      "chart-builder",
      "chart-ai",
      "chart-qq",
    ].includes(engine)
  ) {
    return [dataField];
  }

  if (engine === "ci-mean" || engine === "ci-sd") return [dataField, levelField];
  if (engine === "normality" || engine === "outliers") return [dataField, alphaField];

  if (engine === "percent-error") {
    return [
      { name: "experimental", label: "Experimental (measured) value", type: "number" },
      { name: "theoretical", label: "Theoretical (actual) value", type: "number" },
    ];
  }

  if (engine === "odds-prob") {
    return [
      { name: "oddsFor", label: "Odds for (wins)", type: "number", defaultValue: "1" },
      { name: "oddsAgainst", label: "Odds against (losses)", type: "number", defaultValue: "1" },
    ];
  }

  if (engine === "vote-percent") {
    return [
      {
        name: "data",
        label: "Vote counts (2–3 values)",
        type: "textarea",
        placeholder: "e.g. 120, 95, 40",
      },
    ];
  }

  if (engine === "percentile") {
    return [dataField, { name: "percentile", label: "Percentile (0-100)", type: "number", defaultValue: "50" }];
  }
  if (
    ["correlation", "covariance", "slr", "quad-reg", "exp-reg", "chart-scatter", "chart-ba", "chart-slope", "chart-bubble"].includes(
      engine,
    )
  ) {
    return [pairedField];
  }
  const chartFormat = CHART_FORMATS[engine];
  if (chartFormat) return [{ ...dataField, label: chartFormat[0], placeholder: chartFormat[1] }];
  if (engine === "ci-corr") return [pairedField, levelField];
  if (engine === "poly-reg") {
    return [
      {
        ...pairedField,
        defaultValue: "1,1\n2,4\n3,9\n4,16\n5,25",
      },
      {
        name: "degree",
        label: "Polynomial degree",
        type: "number",
        defaultValue: "2",
        placeholder: "2–4",
      },
    ];
  }
  if (engine === "partial-corr") {
    return [{ name: "data", label: "x,y,z rows", type: "textarea", placeholder: "x,y,z per line" }];
  }
  if (["contingency", "chi-ind", "chi-gof", "fisher", "mcnemar", "cronbach", "friedman", "pca", "efa", "cfa", "lda", "cca", "mlr", "log-reg", "tobit", "chart-heatmap", "chart-radar"].includes(engine)) {
    const extra: FieldDef[] = [];
    if (engine === "chi-gof") {
      extra.push({ name: "expected", label: "Expected (optional)", type: "textarea" });
    }
    if (engine === "efa") {
      extra.push({
        name: "nFactors",
        label: "Factors (blank = Kaiser λ>1)",
        type: "number",
        placeholder: "auto",
      });
    }
    if (engine === "cca") {
      extra.push({
        name: "nX",
        label: "# columns in set X (rest = Y)",
        type: "number",
        defaultValue: "2",
      });
    }
    if (engine === "tobit") {
      extra.push({
        name: "limit",
        label: "Left-censor limit",
        type: "number",
        defaultValue: "0",
      });
    }
    const placeholder =
      engine === "lda"
        ? "Predictors…, group  (last column = group code)\n1.2, 3.4, 0\n2.1, 2.8, 0\n4.5, 1.1, 1"
        : engine === "cca"
          ? "X cols then Y cols (set nX below)\n1,2, 5,6\n2,3, 6,7\n3,1, 4,8"
          : engine === "tobit" || engine === "mlr" || engine === "log-reg"
            ? "y, x1, x2, … per row\n0, 1, 0\n2.5, 1, 1\n0, 0, 1"
            : engine === "efa" || engine === "cfa" || engine === "pca"
              ? "Variables in columns, one observation per row\n1.2, 3.1, 2.0\n2.4, 2.8, 3.1\n3.0, 4.2, 2.5"
              : engine === "chi-gof"
                ? "One count per category, e.g. 10, 20, 30"
                : "Rows of numbers (comma or space separated)";
    const label =
      engine === "chi-gof"
        ? "Observed counts"
        : engine === "lda"
        ? "Data (last column = group)"
        : engine === "tobit" || engine === "mlr" || engine === "log-reg"
          ? "Rows: y, predictors"
          : "Matrix / table";
    return [
      {
        name: "data",
        label,
        type: "textarea",
        placeholder,
      },
      ...extra,
      ...(["chi-ind", "chi-gof", "mcnemar", "friedman"].includes(engine) ? [alphaField] : []),
    ];
  }
  if (engine === "one-sample-t") {
    return [dataField, { name: "mu0", label: "Hypothesized mean μ₀", type: "number", defaultValue: "0" }, alphaField, altField];
  }
  if (engine === "one-sample-z") {
    return [
      dataField,
      { name: "mu0", label: "Hypothesized mean μ₀", type: "number", defaultValue: "0" },
      { name: "sigma", label: "Population σ", type: "number" },
      alphaField,
      altField,
    ];
  }
  if (["two-sample-t", "mann-whitney", "permutation", "ci-diff-means", "levene", "kruskal", "one-way-anova", "welch-anova", "tukey", "scheffe", "dunnett", "games-howell", "dunn", "two-way-anova", "three-way-anova", "rm-anova", "ancova", "manova"].includes(engine)) {
    const groupPlaceholders: Record<string, string> = {
      "two-way-anova":
        "y, FactorA, FactorB — one row per observation (replicates per cell)\n10, A, X\n12, A, X\n20, A, Y\n22, A, Y\n14, B, X\n15, B, X\n30, B, Y\n32, B, Y",
      "three-way-anova":
        "y, A, B, C — one row per observation (replicates per cell)\n10, A, X, L\n11, A, X, L\n14, A, X, H\n15, A, X, H\n20, B, Y, L\n21, B, Y, L\n28, B, Y, H\n29, B, Y, H",
      "rm-anova":
        "Subjects × conditions matrix (one row per subject)\n5, 6, 7\n6, 7, 8\n7, 8, 9\n8, 9, 10",
      ancova: "y, group, covariate\n12, A, 40\n14, A, 42\n13, A, 41\n16, B, 38\n18, B, 41\n17, B, 39\n15, C, 39\n17, C, 43\n16, C, 40",
      manova: "group, y1, y2, …\nA, 2.1, 3.2\nA, 2.3, 3.4\nA, 2.0, 3.1\nB, 4.5, 5.1\nB, 4.8, 5.3\nB, 4.6, 5.0\nC, 3.0, 4.0\nC, 3.2, 4.2\nC, 2.9, 3.9",
    };
    const dataFieldForEngine: FieldDef = {
      ...groupsField,
      placeholder: groupPlaceholders[engine] ?? groupsField.placeholder,
    };
    return [
      dataFieldForEngine,
      ...(engine === "two-sample-t" || engine === "ci-diff-means"
        ? [
            {
              name: "equalVar",
              label: "Equal variances",
              type: "select" as const,
              options: [
                { value: "true", label: "Yes (pooled)" },
                { value: "false", label: "No (Welch)" },
              ],
              defaultValue: "true",
            },
          ]
        : []),
      ...(engine === "ci-diff-means"
        ? [levelField]
        : ["two-sample-t", "mann-whitney"].includes(engine)
          ? [alphaField, altField]
          : engine === "permutation"
            ? []
            : [alphaField]),
    ];
  }
  if (engine === "two-sample-z") {
    return [
      { name: "dataA", label: "Sample A", type: "textarea" },
      { name: "dataB", label: "Sample B", type: "textarea" },
      { name: "sigma1", label: "σ₁", type: "number" },
      { name: "sigma2", label: "σ₂", type: "number" },
      alphaField,
      altField,
    ];
  }
  if (["paired-t", "wilcoxon"].includes(engine)) {
    return [pairedField, alphaField, altField];
  }
  if (["one-prop-z", "binomial-test"].includes(engine)) {
    return [
      { name: "successes", label: "Successes", type: "number" },
      { name: "n", label: "n", type: "number" },
      { name: "p0", label: "Null proportion p₀", type: "number", defaultValue: "0.5" },
      alphaField,
      altField,
    ];
  }
  if (["two-prop-z", "ab-test", "ci-diff-props"].includes(engine)) {
    return [
      { name: "x1", label: "Successes group 1", type: "number" },
      { name: "n1", label: "n₁", type: "number" },
      { name: "x2", label: "Successes group 2", type: "number" },
      { name: "n2", label: "n₂", type: "number" },
      ...(engine === "ci-diff-props" ? [levelField] : [alphaField, altField]),
    ];
  }
  if (engine === "ci-prop") {
    return [
      { name: "successes", label: "Successes", type: "number" },
      { name: "n", label: "n", type: "number" },
      levelField,
    ];
  }
  if (engine === "response-rate") {
    return [
      { name: "responses", label: "Responses", type: "number" },
      { name: "invited", label: "Invited", type: "number" },
    ];
  }
  if (engine === "process-cap") {
    return [
      dataField,
      { name: "lsl", label: "LSL", type: "number" },
      { name: "usl", label: "USL", type: "number" },
    ];
  }
  if (engine === "irr") return [pairedField];
  if (engine === "pvalue") {
    return [
      { name: "statistic", label: "Test statistic", type: "number" },
      {
        name: "distribution",
        label: "Distribution",
        type: "select",
        options: [
          { value: "z", label: "Z" },
          { value: "t", label: "t" },
          { value: "chi", label: "Chi-square" },
          { value: "f", label: "F" },
        ],
        defaultValue: "z",
      },
      ...when("distribution", ["t", "chi"], { name: "df", label: "Degrees of freedom", type: "number", defaultValue: "10" }),
      ...when(
        "distribution",
        ["f"],
        { name: "df1", label: "Numerator df₁", type: "number", defaultValue: "3" },
        { name: "df2", label: "Denominator df₂", type: "number", defaultValue: "20" },
      ),
      ...when("distribution", ["z", "t"], altField),
    ];
  }
  if (engine === "critical") {
    return [
      {
        name: "distribution",
        label: "Distribution",
        type: "select",
        options: [
          { value: "z", label: "Z" },
          { value: "t", label: "t" },
          { value: "chi", label: "Chi-square" },
          { value: "f", label: "F" },
        ],
        defaultValue: "z",
      },
      alphaField,
      altField,
      ...when("distribution", ["t", "chi"], { name: "df", label: "Degrees of freedom", type: "number", defaultValue: "10" }),
      ...when(
        "distribution",
        ["f"],
        { name: "df1", label: "Numerator df₁", type: "number", defaultValue: "3" },
        { name: "df2", label: "Denominator df₂", type: "number", defaultValue: "20" },
      ),
    ];
  }
  if (engine === "effect-size") {
    return [
      {
        name: "design",
        label: "Design",
        type: "select",
        options: [
          { value: "two", label: "Two groups" },
          { value: "one", label: "One sample vs a fixed mean" },
        ],
        defaultValue: "two",
      },
      ...when(
        "design",
        ["two"],
        { name: "dataA", label: "Group A", type: "textarea", placeholder: "10, 12, 14, 15" },
        { name: "dataB", label: "Group B", type: "textarea", placeholder: "8, 9, 11, 12" },
      ),
      ...when("design", ["one"], dataField, { name: "mu0", label: "Comparison mean μ₀", type: "number", defaultValue: "0" }),
    ];
  }
  if (["sample-size", "survey-n"].includes(engine)) {
    return [
      {
        name: "kind",
        label: "Type",
        type: "select",
        options: [
          { value: "mean", label: engine === "survey-n" ? "Mean" : "Compare two means (power)" },
          { value: "proportion", label: engine === "survey-n" ? "Proportion" : "Estimate a proportion" },
        ],
        defaultValue: engine === "survey-n" ? "proportion" : "mean",
      },
      ...when("kind", ["mean"], { name: "sd", label: "Standard deviation", type: "number", defaultValue: "1" }),
      ...when("kind", ["proportion"], { name: "p", label: "Expected proportion p", type: "number", defaultValue: "0.5" }),
      ...(engine === "survey-n"
        ? [{ name: "moe", label: "Margin of error", type: "number", defaultValue: "0.05" } as FieldDef]
        : [
            ...when(
              "kind",
              ["mean"],
              { name: "delta", label: "Detectable difference", type: "number", defaultValue: "0.5" },
              { name: "power", label: "Power", type: "number", defaultValue: "0.8" },
            ),
            ...when("kind", ["proportion"], { name: "moe", label: "Margin of error", type: "number", defaultValue: "0.05" }),
          ]),
      engine === "survey-n" ? { ...alphaField, label: "α (0.05 = 95% confidence)" } : alphaField,
    ];
  }
  if (engine === "moe") {
    return [
      {
        name: "kind",
        label: "Type",
        type: "select",
        options: [
          { value: "mean", label: "Mean" },
          { value: "proportion", label: "Proportion" },
        ],
        defaultValue: "proportion",
      },
      { name: "n", label: "Sample size n", type: "number" },
      ...when("kind", ["mean"], { name: "sd", label: "Standard deviation", type: "number", defaultValue: "1" }),
      ...when("kind", ["proportion"], { name: "p", label: "Proportion p", type: "number", defaultValue: "0.5" }),
      levelField,
    ];
  }
  if (engine === "basic-prob") {
    return [
      { name: "pA", label: "P(A)", type: "number" },
      { name: "pB", label: "P(B)", type: "number" },
      { name: "pAandB", label: "P(A∩B) optional", type: "number" },
    ];
  }
  if (engine === "chart-bell" || engine === "dist-normal" || engine === "dist-invnorm") {
    return [
      ...(engine === "dist-normal" ? [{ name: "x", label: "x", type: "number", defaultValue: "1.96" } as FieldDef] : []),
      { name: "mean", label: "Mean", type: "number", defaultValue: "0" },
      { name: "sd", label: "SD", type: "number", defaultValue: "1" },
      ...(engine === "dist-invnorm" ? [{ name: "p", label: "Probability p", type: "number", defaultValue: "0.975" } as FieldDef] : []),
    ];
  }
  if (engine === "dist-t") return [{ name: "x", label: "x", type: "number" }, { name: "df", label: "df", type: "number", defaultValue: "10" }];
  if (engine === "dist-chi") return [{ name: "x", label: "x", type: "number" }, { name: "df", label: "df", type: "number", defaultValue: "5" }];
  if (engine === "dist-f") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "df1", label: "df1", type: "number", defaultValue: "3" },
      { name: "df2", label: "df2", type: "number", defaultValue: "20" },
    ];
  }
  if (engine === "dist-binom") {
    return [
      { name: "k", label: "Successes k", type: "number" },
      { name: "n", label: "Trials n", type: "number" },
      { name: "p", label: "Success probability p", type: "number", defaultValue: "0.5" },
    ];
  }
  if (engine === "dist-pois") {
    return [
      { name: "k", label: "k", type: "number" },
      { name: "lambda", label: "λ", type: "number", defaultValue: "3" },
    ];
  }
  if (engine === "dist-geom") {
    return [
      { name: "k", label: "k (trial of first success)", type: "number" },
      { name: "p", label: "p", type: "number", defaultValue: "0.5" },
    ];
  }
  if (engine === "dist-nbinom") {
    return [
      { name: "k", label: "k (trial of the r-th success)", type: "number" },
      { name: "r", label: "r successes", type: "number", defaultValue: "2" },
      { name: "p", label: "p", type: "number", defaultValue: "0.5" },
    ];
  }
  if (engine === "dist-hyper") {
    return [
      { name: "k", label: "Successes drawn k", type: "number" },
      { name: "N", label: "Population size N", type: "number" },
      { name: "K", label: "Successes in population K", type: "number" },
      { name: "n", label: "Draws n", type: "number" },
    ];
  }
  if (engine === "dist-exp") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "rate", label: "Rate λ", type: "number", defaultValue: "1" },
    ];
  }
  if (engine === "dist-gamma") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "shape", label: "Shape", type: "number", defaultValue: "2" },
      { name: "scale", label: "Scale", type: "number", defaultValue: "1" },
    ];
  }
  if (engine === "dist-beta") {
    return [
      { name: "x", label: "x (0-1)", type: "number" },
      { name: "alpha", label: "α", type: "number", defaultValue: "2" },
      { name: "beta", label: "β", type: "number", defaultValue: "2" },
    ];
  }
  if (engine === "dist-unif") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "a", label: "a", type: "number", defaultValue: "0" },
      { name: "b", label: "b", type: "number", defaultValue: "1" },
    ];
  }
  if (engine === "dist-weibull") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "scale", label: "Scale", type: "number", defaultValue: "1" },
      { name: "shape", label: "Shape", type: "number", defaultValue: "1.5" },
    ];
  }
  if (engine === "dist-lognorm") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "mean", label: "μ (log)", type: "number", defaultValue: "0" },
      { name: "sd", label: "σ (log)", type: "number", defaultValue: "1" },
    ];
  }
  if (engine === "dist-logistic") {
    return [
      { name: "x", label: "x", type: "number" },
      { name: "mean", label: "Mean", type: "number", defaultValue: "0" },
      { name: "scale", label: "Scale", type: "number", defaultValue: "1" },
    ];
  }
  if (engine === "expected-value") {
    return [
      { name: "values", label: "Values", type: "textarea", placeholder: "1,2,3,4" },
      { name: "probs", label: "Probabilities (optional)", type: "textarea", placeholder: "0.1,0.2,0.3,0.4" },
    ];
  }
  if (engine === "rng") {
    return [
      { name: "n", label: "Count", type: "number", defaultValue: "10" },
      {
        name: "distribution",
        label: "Distribution",
        type: "select",
        options: [
          { value: "uniform", label: "Uniform" },
          { value: "normal", label: "Normal" },
        ],
        defaultValue: "uniform",
      },
      ...when(
        "distribution",
        ["uniform"],
        { name: "a", label: "Minimum", type: "number", defaultValue: "0" },
        { name: "b", label: "Maximum", type: "number", defaultValue: "1" },
      ),
      ...when(
        "distribution",
        ["normal"],
        { name: "mean", label: "Mean", type: "number", defaultValue: "0" },
        { name: "sd", label: "SD", type: "number", defaultValue: "1" },
      ),
    ];
  }
  if (["km", "logrank", "cox"].includes(engine)) {
    return [
      {
        name: "data",
        label: "time,event[,group]",
        type: "textarea",
        placeholder:
          engine === "km"
            ? "12,1\n18,0\n25,1"
            : "12,1,A\n18,0,A\n25,1,A\n14,1,B\n22,0,B\n30,1,B",
        defaultValue:
          engine === "logrank" || engine === "cox"
            ? "12,1,A\n18,0,A\n25,1,A\n14,1,B\n22,0,B\n30,1,B"
            : undefined,
      },
    ];
  }
  if (engine === "iv") {
    return [
      {
        name: "data",
        label: "Rows: y, x, z",
        type: "textarea",
        placeholder: "outcome, endogenous, instrument\n10,2,5\n12,3,6\n9,1,4",
      },
    ];
  }
  if (engine === "rdd") {
    return [
      {
        name: "data",
        label: "Rows: y, running variable",
        type: "textarea",
        placeholder: "y,x\n10,-2\n11,-0.5\n14,0.2\n13,1.5\n16,2.0",
      },
      { name: "cutoff", label: "Cutoff c", type: "number", defaultValue: "0" },
      { name: "bandwidth", label: "Bandwidth (blank = SD)", type: "number", placeholder: "auto" },
    ];
  }
  if (engine === "panel") {
    return [
      {
        name: "data",
        label: "Rows: y, x, entity",
        type: "textarea",
        placeholder: "y,x,id\n1,2,1\n2,3,1\n3,4,2\n5,6,2",
      },
    ];
  }
  if (engine === "crossover") {
    return [
      {
        name: "data",
        label: "subject, period1_y, period2_y, sequence",
        type: "textarea",
        placeholder: "id,p1,p2,AB or BA\n1,10,12,AB\n2,9,11,BA",
      },
    ];
  }
  if (engine === "vintage") {
    return [
      {
        name: "data",
        label: "cohort, age, rate",
        type: "textarea",
        placeholder: "2020,1,0.02\n2020,2,0.03\n2021,1,0.015",
      },
    ];
  }
  if (engine === "did") {
    return [
      { name: "treatPre", label: "Treat pre", type: "number" },
      { name: "treatPost", label: "Treat post", type: "number" },
      { name: "ctrlPre", label: "Control pre", type: "number" },
      { name: "ctrlPost", label: "Control post", type: "number" },
    ];
  }
  if (engine === "randomize") {
    return [
      { name: "n", label: "Units", type: "number", defaultValue: "20" },
      { name: "arms", label: "Arms", type: "number", defaultValue: "2" },
    ];
  }
  if (engine === "flow-chart") return [];

  // CalculatorSoup stats extras
  if (["variance-only", "stddev-only"].includes(engine)) return [dataField, sampleField];
  if (["quartile", "iqr-only", "mean-only"].includes(engine)) return [dataField];
  if (engine === "coin-flip") {
    return [{ name: "n", label: "Number of flips", type: "number", defaultValue: "10" }];
  }
  if (engine === "pin-gen") {
    return [
      { name: "digits", label: "Digits", type: "number", defaultValue: "4" },
      { name: "count", label: "How many PINs", type: "number", defaultValue: "1" },
      {
        name: "repeats",
        label: "Allow repeated digits",
        type: "select",
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
        ],
        defaultValue: "yes",
      },
    ];
  }
  if (["rng-range", "rng-1-10", "rng-1-100"].includes(engine)) {
    // The 1–10 and 1–100 tools have a fixed range; only the general tool asks for one.
    const range: FieldDef[] =
      engine === "rng-range"
        ? [
            { name: "min", label: "Minimum", type: "number", defaultValue: "1" },
            { name: "max", label: "Maximum", type: "number", defaultValue: "100" },
          ]
        : [];
    return [
      ...range,
      { name: "n", label: "How many numbers", type: "number", defaultValue: "1" },
      {
        name: "unique",
        label: "Unique values",
        type: "select",
        options: [
          { value: "no", label: "Allow repeats" },
          { value: "yes", label: "Unique only" },
        ],
        defaultValue: "no",
      },
      {
        name: "sort",
        label: "Sort output",
        type: "select",
        options: [
          { value: "no", label: "No" },
          { value: "yes", label: "Yes" },
        ],
        defaultValue: "no",
      },
    ];
  }
  if (engine === "random-names") {
    return [
      { name: "names", label: "Names (one per line or comma-separated)", type: "textarea", placeholder: "Ada\nGrace\nAlan" },
      { name: "picks", label: "How many to pick", type: "number", defaultValue: "1" },
      {
        name: "repeats",
        label: "Allow repeats",
        type: "select",
        options: [
          { value: "no", label: "No" },
          { value: "yes", label: "Yes" },
        ],
        defaultValue: "no",
      },
    ];
  }
  if (engine === "random-cards") {
    return [{ name: "n", label: "Cards to draw", type: "number", defaultValue: "5" }];
  }
  if (engine === "random-letters") {
    return [
      { name: "n", label: "How many sets", type: "number", defaultValue: "5" },
      { name: "length", label: "Letters per set", type: "number", defaultValue: "3" },
      {
        name: "case",
        label: "Case",
        type: "select",
        options: [
          { value: "upper", label: "Uppercase" },
          { value: "lower", label: "Lowercase" },
        ],
        defaultValue: "upper",
      },
    ];
  }
  if (["char-count", "word-count"].includes(engine)) {
    return [{ name: "text", label: "Text", type: "textarea", placeholder: "Paste text here" }];
  }
  if (engine === "grade-weighted") {
    return [
      {
        name: "data",
        label: "score, weight% (one per line)",
        type: "textarea",
        placeholder: "92, 20\n85, 30\n88, 50",
      },
    ];
  }
  if (engine === "final-grade") {
    return [
      { name: "current", label: "Current grade", type: "number", defaultValue: "85" },
      { name: "desired", label: "Desired course grade", type: "number", defaultValue: "90" },
      { name: "finalWeight", label: "Final exam weight %", type: "number", defaultValue: "20" },
    ];
  }
  if (engine === "gpa") {
    return [
      {
        name: "data",
        label: "letter, credits (one per line)",
        type: "textarea",
        placeholder: "A, 3\nB+, 4\nA-, 3",
      },
    ];
  }

  // Math core
  if (engine === "percentage") {
    return [
      {
        name: "mode",
        label: "Mode",
        type: "select",
        options: [
          { value: "of", label: "What is p% of x?" },
          { value: "is", label: "x is what % of y?" },
        ],
        defaultValue: "of",
      },
      ...when(
        "mode",
        ["of"],
        { name: "percent", label: "Percent p", type: "number", defaultValue: "20" },
        { name: "of", label: "Base value x", type: "number", defaultValue: "50" },
      ),
      ...when(
        "mode",
        ["is"],
        { name: "part", label: "Part x", type: "number", defaultValue: "10" },
        { name: "whole", label: "Whole y", type: "number", defaultValue: "50" },
      ),
    ];
  }
  if (engine === "percent-change") {
    return [
      { name: "from", label: "From", type: "number", defaultValue: "100" },
      { name: "to", label: "To", type: "number", defaultValue: "125" },
    ];
  }
  if (engine === "percent-difference") {
    return [
      { name: "a", label: "Value A", type: "number", defaultValue: "40" },
      { name: "b", label: "Value B", type: "number", defaultValue: "50" },
    ];
  }
  if (["percent-increase", "percent-decrease"].includes(engine)) {
    return [
      { name: "value", label: "Original value", type: "number", defaultValue: "100" },
      { name: "percent", label: "Percent", type: "number", defaultValue: "10" },
    ];
  }
  if (engine === "percent-tolerance") {
    return [
      { name: "nominal", label: "Nominal value", type: "number", defaultValue: "100" },
      { name: "measured", label: "Measured value", type: "number", defaultValue: "102" },
      { name: "tolerance", label: "Tolerance %", type: "number", defaultValue: "5" },
    ];
  }
  if (["decimal-to-percent", "percent-to-decimal", "percent-to-fraction"].includes(engine)) {
    return [{ name: "value", label: "Value", type: "number", defaultValue: engine === "decimal-to-percent" ? "0.25" : "25" }];
  }
  if (engine === "fraction-to-percent") {
    return [
      { name: "num", label: "Numerator", type: "number", defaultValue: "1" },
      { name: "den", label: "Denominator", type: "number", defaultValue: "4" },
    ];
  }
  if (engine === "factorial") {
    return [{ name: "n", label: "n", type: "number", defaultValue: "5" }];
  }
  if (engine === "factorial-design") {
    return [{ name: "k", label: "Number of two-level factors (k)", type: "number", defaultValue: "3" }];
  }
  if (["combinations", "combinations-rep", "permutations", "permutations-rep"].includes(engine)) {
    return [
      { name: "n", label: "n", type: "number", defaultValue: "10" },
      { name: "r", label: "r", type: "number", defaultValue: "3" },
    ];
  }
  if (engine === "permutations-circular") {
    return [{ name: "n", label: "n", type: "number", defaultValue: "5" }];
  }
  if (engine === "fibonacci") {
    return [{ name: "n", label: "Number of terms", type: "number", defaultValue: "10" }];
  }
  if (engine === "pascal-triangle") {
    return [{ name: "rows", label: "Rows", type: "number", defaultValue: "6" }];
  }
  if (["abs-value", "square", "cube", "square-root", "cube-root"].includes(engine)) {
    return [{ name: "x", label: "x", type: "number", defaultValue: "9" }];
  }
  if (engine === "abs-diff") {
    return [
      { name: "a", label: "A", type: "number", defaultValue: "12" },
      { name: "b", label: "B", type: "number", defaultValue: "5" },
    ];
  }
  if (engine === "nth-root") {
    return [
      { name: "x", label: "x", type: "number", defaultValue: "81" },
      { name: "n", label: "Root n", type: "number", defaultValue: "4" },
    ];
  }
  if (engine === "exponent") {
    return [
      { name: "base", label: "Base", type: "number", defaultValue: "2" },
      { name: "exp", label: "Exponent", type: "number", defaultValue: "8" },
    ];
  }
  if (engine === "quadratic") {
    return [
      { name: "a", label: "a", type: "number", defaultValue: "1" },
      { name: "b", label: "b", type: "number", defaultValue: "-3" },
      { name: "c", label: "c", type: "number", defaultValue: "2" },
    ];
  }

  const extra = fieldsExtra(engine);
  if (extra) return extra;
  const extra2 = fieldsExtra2(engine);
  if (extra2) return extra2;
  const adv = fieldsAdv(engine);
  if (adv) return adv;

  // fallback
  return [dataField];
}
