import type { CalculatorGuideContent } from "./types";

/** Rich per-engine guides. Engines without an entry still get category + generic fallbacks. */
export const engineGuides: Record<string, Partial<CalculatorGuideContent>> = {
  descriptive: {
    overview:
      "Descriptive statistics summarize a numeric sample: center (mean, median, mode), spread (range, IQR, variance, SD), and shape (skewness, kurtosis).",
    howTo: [
      "Paste or type your data as numbers separated by commas, spaces, or new lines.",
      "Choose Sample if the data are a subset of a larger population; choose Population if they are the entire population.",
      "Review the summary table and step-by-step working (plots appear only on dedicated chart tools).",
    ],
    formulas: [
      { label: "Sample mean", latex: "\\bar{x}=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i" },
      {
        label: "Sample variance (unbiased)",
        latex: "s^{2}=\\dfrac{1}{n-1}\\sum_{i=1}^{n}(x_i-\\bar{x})^{2}",
        note: "Population variance uses n in the denominator.",
      },
      { label: "Standard deviation", latex: "s=\\sqrt{s^{2}}" },
      { label: "Median (odd n)", latex: "x_{(k)}\\text{ with }k=\\tfrac{n+1}{2}" },
      { label: "IQR", latex: "\\mathrm{IQR}=Q_{3}-Q_{1}" },
    ],
    interpretation: [
      "Mean ≈ median suggests approximate symmetry; large gaps suggest skew or outliers.",
      "About half the sorted values lie below the median.",
      "IQR is resistant to extreme outliers compared with the range.",
    ],
    tips: ["Remove non-numeric tokens before pasting.", "Report units with every summary statistic."],
    example: "Data 2, 4, 4, 4, 5, 5, 7, 9 → mean 5, median 4.5, mode 4.",
  },

  "mean-median-mode": {
    overview:
      "The mean median mode calculator returns three measures of center for one numeric list: the arithmetic mean (average), the median (middle ordered value), and the mode (most frequent value). Use it when a homework or report asks for “mean, median, and mode” from the same sample.",
    whenToUse:
      "Use this page when you have raw numbers and need all three centers together. For only the most frequent value, open the Mode Calculator; for a full spread summary, open Descriptive Statistics.",
    howTo: [
      "Paste numbers separated by commas, spaces, or new lines (spreadsheet paste works).",
      "Calculate to see mean, median, and every mode if the list is multimodal.",
      "Compare the three: large gaps between mean and median usually signal skew or outliers.",
    ],
    formulas: [
      { label: "Mean", latex: "\\bar{x}=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i" },
      {
        label: "Median (sorted data)",
        latex: "\\tilde{x}=\\begin{cases}x_{((n+1)/2)} & n\\text{ odd}\\\\[4pt]\\tfrac{1}{2}\\bigl(x_{(n/2)}+x_{(n/2+1)}\\bigr) & n\\text{ even}\\end{cases}",
      },
      { label: "Mode", latex: "\\mathrm{mode}=\\arg\\max_{v}\\#\\{i:x_i=v\\}" },
    ],
    interpretation: [
      "Mean is sensitive to extremes; median is resistant; mode ignores magnitude and only tracks frequency.",
      "If mean ≈ median, the sample is roughly symmetric; if mean ≫ median, the right tail is heavy.",
      "No unique mode means every value appears equally often (or the list is empty of repeats).",
    ],
    tips: [
      "Strip labels and units before pasting—only the numeric tokens are used.",
      "Report units with the answers (for example “minutes” or “USD”).",
    ],
    example:
      "Data 2, 4, 4, 4, 5, 5, 7, 9 → mean = 5, median = 4.5, mode = 4. The mean sits above the median because of the larger values 7 and 9.",
  },

  "prime-check": {
    overview:
      "This prime number checker decides whether an integer n is prime: n > 1 and not divisible by any integer from 2 through ⌊√n⌋. Enter a whole number and get an immediate Yes/No—no signup and no install.",
    whenToUse:
      "Use it to verify homework claims (“is 97 prime?”), screen IDs, or check small cryptographic examples. For the list of prime factors, open Prime Factors instead.",
    howTo: [
      "Type any integer (examples: 2, 97, 91, 1_000_003).",
      "Calculate to see Yes (prime) or No (composite / not eligible).",
      "If the answer is No and n > 1, try Prime Factors to see a factorization.",
    ],
    formulas: [
      {
        label: "Primality test",
        latex: "n\\text{ is prime }\\iff n>1\\text{ and }\\forall d\\in\\{2,\\ldots,\\lfloor\\sqrt{n}\\rfloor\\},\\; n\\bmod d \\neq 0",
      },
    ],
    interpretation: [
      "Yes means every proper divisor search failed—n has only the divisors 1 and n.",
      "No means either n ≤ 1 or a divisor was found (composite).",
      "2 is the only even prime; every larger even integer is composite.",
    ],
    tips: [
      "0, 1, and negatives are never prime.",
      "Trial division up to √n is exact for ordinary integers used in coursework.",
    ],
    example: "97 → Yes (no divisor ≤ 9). 91 → No because 91 = 7 × 13.",
  },

  "frac-all": {
    overview:
      "The fraction calculator adds, subtracts, multiplies, or divides two fractions and returns a simplified result (and mixed number when useful). It works with proper and improper fractions so you can check arithmetic without converting to decimals first.",
    whenToUse:
      "Use it for homework with a/b ± c/d, products, or quotients. For only reducing a single fraction, open Simplify Fractions; for decimal↔fraction conversion, use those dedicated tools.",
    howTo: [
      "Enter numerator and denominator for each fraction (denominators must be nonzero).",
      "Choose add, subtract, multiply, or divide.",
      "Read the simplified improper fraction and the mixed-number form when |result| ≥ 1.",
    ],
    formulas: [
      { label: "Add / subtract", latex: "\\dfrac{a}{b}\\pm\\dfrac{c}{d}=\\dfrac{ad\\pm bc}{bd}" },
      { label: "Multiply", latex: "\\dfrac{a}{b}\\cdot\\dfrac{c}{d}=\\dfrac{ac}{bd}" },
      { label: "Divide", latex: "\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\cdot\\dfrac{d}{c}=\\dfrac{ad}{bc}" },
      { label: "Simplify", latex: "\\dfrac{a}{b}=\\dfrac{a/\\gcd(a,b)}{b/\\gcd(a,b)}" },
    ],
    interpretation: [
      "The unsimplified cross-product form is reduced by dividing numerator and denominator by their GCD.",
      "Division by a fraction multiplies by its reciprocal—never divide the numerators alone.",
    ],
    tips: [
      "Keep signs on the numerators; a negative denominator is normalized during simplify.",
      "Cancel common factors before multiplying to keep intermediate values small.",
    ],
    example: "1/2 + 1/3 = 5/6. 3/4 ÷ 2/5 = 15/8 = 1 7/8.",
  },

  square: {
    overview:
      "The square calculator returns x² for any real input x—integers, decimals, or negatives. Squaring is multiplying a number by itself; the result is never negative for real x.",
    whenToUse:
      "Use it for area of a square side length, variance building blocks, or quick checks of “what is 8.7 squared?” For √x, open the Square Root calculator instead.",
    howTo: [
      "Enter the number x (example: 8.7 or −3).",
      "Calculate to see x² with full decimal precision needed for coursework.",
      "Pair with Square Root if you need the inverse operation.",
    ],
    formulas: [
      { label: "Square", latex: "x^{2}=x\\cdot x" },
      { label: "Even power sign", latex: "(-x)^{2}=x^{2}\\ge 0" },
    ],
    interpretation: [
      "Positive and negative bases with the same absolute value share the same square.",
      "x² = 0 only when x = 0.",
    ],
    tips: ["Area units become squared units (m → m²).", "For (a+b)² expand with FOIL—this tool squares a single value."],
    example: "8.7² = 75.69. (−3)² = 9.",
  },

  "standard-deviation": {
    overview: "Standard deviation measures typical distance of observations from the mean.",
    howTo: ["Enter data.", "Select Sample (n−1) or Population (n).", "Read variance and SD."],
    formulas: [
      { label: "Sample SD", latex: "s=\\sqrt{\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})^{2}}" },
      { label: "Population SD", latex: "\\sigma=\\sqrt{\\dfrac{1}{N}\\sum(x_i-\\mu)^{2}}" },
      { label: "Coefficient of variation", latex: "\\mathrm{CV}=\\dfrac{s}{|\\bar{x}|}" },
    ],
    interpretation: [
      "Larger SD means more spread around the mean.",
      "For roughly normal data, ~68% of values lie within 1 SD of the mean.",
    ],
    tips: ["SD has the same units as the data; variance has squared units."],
  },

  "five-number": {
    overview: "The five-number summary is min, Q1, median, Q3, and max—the skeleton of a box plot.",
    howTo: ["Enter numeric data.", "Read the five percentiles and IQR."],
    formulas: [
      { label: "Quartiles", latex: "Q_{1}=P_{25},\\quad Q_{2}=P_{50},\\quad Q_{3}=P_{75}" },
      { label: "IQR", latex: "\\mathrm{IQR}=Q_{3}-Q_{1}" },
    ],
    interpretation: [
      "The box spans the middle 50% of the data.",
      "Whiskers extend to the extremes (or to fences if outlier rules are applied).",
    ],
    tips: ["Different software may use slightly different quartile algorithms."],
  },

  percentiles: {
    overview: "A percentile is a value below which a given percentage of the sorted data falls.",
    howTo: ["Enter data and the desired percentile p (0–100).", "Read the estimated quantile."],
    formulas: [
      { label: "Empirical quantile (linear)", latex: "x_{(p)}=x_{(k)}+(d)\\bigl(x_{(k+1)}-x_{(k)}\\bigr)" },
    ],
    interpretation: ["The 90th percentile is exceeded by only about 10% of observations."],
    tips: ["State the quantile method when publishing."],
  },

  "z-score": {
    overview: "A z-score standardizes a value relative to a mean and SD on the standard normal scale.",
    howTo: ["Enter x, mean μ (or x̄), and SD.", "Read z and optional percentile under normality."],
    formulas: [
      { label: "z-score", latex: "z=\\dfrac{x-\\mu}{\\sigma}" },
      { label: "Back-transform", latex: "x=\\mu+z\\sigma" },
    ],
    interpretation: [
      "z = 0 is exactly at the mean.",
      "|z| > 2 is often flagged as unusual under a normal model.",
    ],
    tips: ["Use sample mean/SD when parameters are unknown."],
  },

  "one-sample-t": {
    overview:
      "The one-sample t-test asks whether a sample mean differs from a claimed value μ₀ when the population SD σ is unknown and estimated by s. H₀: μ = μ₀. If σ were known from a calibrated process, use the one-sample z-test instead.",
    whenToUse:
      "Use for a single group mean against a standard (target fill weight, historical benchmark). For two independent groups, use the two-sample t-test; for before/after pairs, use the paired t-test.",
    howTo: [
      "Paste the raw sample (or enter summary n, mean, and SD if your form supports it).",
      "Set μ₀, the alternative (two-sided, less, or greater), and α (default 0.05).",
      "Read t, df = n−1, the p-value, and the confidence interval for μ.",
    ],
    formulas: [
      { label: "Test statistic", latex: "t=\\dfrac{\\bar{x}-\\mu_{0}}{s/\\sqrt{n}},\\quad \\mathrm{df}=n-1" },
      { label: "Two-sided p-value", latex: "p=2\\,P\\bigl(T_{n-1}\\ge |t|\\bigr)" },
      { label: "CI for mean", latex: "\\bar{x}\\pm t_{1-\\alpha/2,\\,n-1}\\,\\dfrac{s}{\\sqrt{n}}" },
    ],
    interpretation: [
      "Reject H₀ when p ≤ α; otherwise fail to reject—do not claim H₀ is “proven.”",
      "p is the probability of a result at least this extreme if H₀ were true, not the probability that H₀ is true.",
      "Report the CI so readers see the range of plausible means, not only a yes/no decision.",
    ],
    tips: [
      "Assumes independent observations and an approximately normal mean (fine for n ≥ 30 or roughly normal data).",
      "Outliers inflate s and can hide a real shift—plot the sample first.",
    ],
    example:
      "H₀: μ = 100 vs two-sided H₁ with n = 25, x̄ = 104, s = 10. SE = 2, t = 2.00, df = 24. Two-sided p ≈ 0.056; 95% CI ≈ 99.9 to 108.1. At α = 0.05 you would not reject H₀, but the interval still shows uncertainty around 104.",
  },

  "one-sample-z": {
    overview:
      "The one-sample z-test compares a sample mean to μ₀ when the population SD σ is known. It uses the standard normal reference distribution instead of Student’s t.",
    whenToUse:
      "Use only when σ is known from a long process history or specification. If you estimate σ from the same sample, use the one-sample t-test.",
    howTo: [
      "Enter the data (or n and mean), μ₀, and the known σ > 0.",
      "Choose the alternative and α.",
      "Read z, the p-value, and the z-based confidence interval.",
    ],
    formulas: [
      { label: "Test statistic", latex: "z=\\dfrac{\\bar{x}-\\mu_{0}}{\\sigma/\\sqrt{n}}" },
      { label: "Two-sided p-value", latex: "p=2\\bigl(1-\\Phi(|z|)\\bigr)" },
      { label: "CI for mean", latex: "\\bar{x}\\pm z_{1-\\alpha/2}\\,\\sigma/\\sqrt{n}" },
    ],
    interpretation: [
      "Same decision rule as the t-test: compare p with α.",
      "With known σ the critical values come from N(0,1), not t_{n−1}.",
    ],
    tips: ["Never reuse the sample SD as if it were σ.", "For unknown σ, switch to the t-test page."],
    example:
      "σ = 10, n = 25, x̄ = 104, μ₀ = 100 → z = 2.00, two-sided p = 0.0455, 95% CI = 100.08 to 107.92.",
  },

  "two-sample-t": {
    overview:
      "The two-sample (independent) t-test compares means of two groups with a t reference distribution. Choose Welch when variances differ; use pooled t only when equal variance is plausible.",
    howTo: [
      "Enter group A and group B data (or summaries).",
      "Choose equal-variance (pooled) or Welch (unequal variances).",
      "Set alternative and α; read t, df, p, and CI for μ₁−μ₂.",
    ],
    formulas: [
      {
        label: "Welch statistic",
        latex: "t=\\dfrac{\\bar{x}_{1}-\\bar{x}_{2}}{\\sqrt{s_{1}^{2}/n_{1}+s_{2}^{2}/n_{2}}}",
      },
      {
        label: "Welch df (approx.)",
        latex:
          "\\nu\\approx\\dfrac{(s_{1}^{2}/n_{1}+s_{2}^{2}/n_{2})^{2}}{(s_{1}^{2}/n_{1})^{2}/(n_{1}-1)+(s_{2}^{2}/n_{2})^{2}/(n_{2}-1)}",
      },
      {
        label: "Pooled SD",
        latex: "s_{p}=\\sqrt{\\dfrac{(n_{1}-1)s_{1}^{2}+(n_{2}-1)s_{2}^{2}}{n_{1}+n_{2}-2}}",
      },
    ],
    interpretation: [
      "Welch is safer when variances differ or sizes are unequal.",
      "Report which mean is larger and by how much (CI).",
    ],
    tips: ["Use paired t if observations are matched.", "Check normality / outliers in each group."],
  },

  "paired-t": {
    overview: "Paired t-test analyzes mean difference of matched pairs (before/after, twins, etc.).",
    howTo: ["Enter paired values or the difference list.", "Test H₀: μ_d = 0 (or another δ₀)."],
    formulas: [
      { label: "Differences", latex: "d_i=x_i-y_i" },
      { label: "Paired t", latex: "t=\\dfrac{\\bar{d}-\\delta_{0}}{s_d/\\sqrt{n}},\\quad \\mathrm{df}=n-1" },
    ],
    interpretation: ["A positive mean difference means the first measure tends to be larger."],
    tips: ["Pairing must be meaningful; do not pair independent samples."],
  },

  anova: {
    overview: "One-way ANOVA tests whether several group means are equal under a common variance model.",
    howTo: [
      "Enter one column (or list) per group.",
      "Read F, df, p-value, and optional post-hoc contrasts if provided.",
    ],
    formulas: [
      { label: "Between SS", latex: "\\mathrm{SSB}=\\sum_{j}n_j(\\bar{x}_j-\\bar{x}_{\\cdot\\cdot})^{2}" },
      { label: "Within SS", latex: "\\mathrm{SSW}=\\sum_{j}\\sum_{i}(x_{ij}-\\bar{x}_j)^{2}" },
      { label: "F statistic", latex: "F=\\dfrac{\\mathrm{MSB}}{\\mathrm{MSW}}=\\dfrac{\\mathrm{SSB}/(k-1)}{\\mathrm{SSW}/(N-k)}" },
    ],
    interpretation: [
      "A significant F means at least one mean differs; it does not say which pairs.",
      "Follow with Tukey/Bonferroni or planned contrasts.",
    ],
    tips: ["Assumes independent groups, normality, and roughly equal variances.", "Use Welch ANOVA if variances differ."],
  },

  "chi-square": {
    overview: "Pearson’s χ² goodness-of-fit or independence test for categorical counts.",
    howTo: [
      "Enter observed counts (and expected proportions for GOF, or a contingency table).",
      "Read χ², df, p-value, and residuals if shown.",
    ],
    formulas: [
      { label: "Pearson statistic", latex: "\\chi^{2}=\\sum\\dfrac{(O-E)^{2}}{E}" },
      { label: "Independence df", latex: "\\mathrm{df}=(r-1)(c-1)" },
      { label: "Expected cell", latex: "E_{ij}=\\dfrac{R_i C_j}{N}" },
    ],
    interpretation: [
      "Large χ² relative to df suggests lack of fit / association.",
      "Inspect standardized residuals to see which cells drive the result.",
    ],
    tips: ["Prefer exact or Fisher tests when expected counts are very small.", "Do not use percentages as if they were counts."],
  },

  "chi-homogeneity": {
    overview: "χ² test of homogeneity compares category distributions across populations/groups.",
    howTo: ["Enter a groups × categories count table.", "Test equal multinomial distributions across rows."],
    formulas: [
      { label: "Same as independence χ²", latex: "\\chi^{2}=\\sum\\dfrac{(O-E)^{2}}{E},\\; E_{ij}=R_i C_j/N" },
    ],
    interpretation: ["Rejecting H₀ means at least one group has a different category profile."],
    tips: ["Homogeneity and independence use the same arithmetic; the sampling story differs."],
  },

  correlation: {
    overview:
      "Pearson correlation measures linear association between two numeric variables on a scale from −1 to 1. It is not causation—always scatterplot the pairs and watch for outliers that can dominate r.",
    howTo: ["Enter paired x and y values.", "Read r, optional t-test of H₀: ρ=0, and scatter context."],
    formulas: [
      {
        label: "Pearson r",
        latex: "r=\\dfrac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^{2}\\sum(y_i-\\bar{y})^{2}}}",
      },
      { label: "t-test for r", latex: "t=r\\sqrt{\\dfrac{n-2}{1-r^{2}}},\\quad \\mathrm{df}=n-2" },
    ],
    interpretation: [
      "r near ±1: strong linear association; r near 0: little linear association.",
      "Correlation ≠ causation.",
    ],
    tips: ["Outliers can dominate r.", "Use Spearman for monotonic/ordinal association."],
  },

  spearman: {
    overview: "Spearman’s ρ is Pearson correlation of ranks—robust to monotonic nonlinearity and outliers.",
    howTo: ["Enter paired data.", "Ranks are assigned (ties averaged); then Pearson is applied to ranks."],
    formulas: [
      {
        label: "No-ties shortcut",
        latex: "\\rho=1-\\dfrac{6\\sum d_i^{2}}{n(n^{2}-1)},\\quad d_i=\\mathrm{rank}(x_i)-\\mathrm{rank}(y_i)",
      },
    ],
    interpretation: ["ρ = 1 means a perfect increasing monotonic relationship."],
    tips: ["Prefer Spearman when scales are ordinal or residuals are non-normal."],
  },

  kendall: {
    overview:
      "Kendall’s τ measures ordinal association by counting concordant vs discordant pairs. It is often smaller in magnitude than Spearman ρ on the same data and handles ties with τ-b/τ-c variants.",
    howTo: ["Enter paired data.", "Read τ and optional p-value."],
    formulas: [
      {
        label: "Kendall τ",
        latex: "\\tau=\\dfrac{C-D}{\\binom{n}{2}}\\quad\\text{(no ties)}",
      },
    ],
    interpretation: ["τ is often smaller in magnitude than Spearman ρ for the same data."],
    tips: ["Use τ-b or τ-c adjustments when ties are present."],
  },

  "point-biserial": {
    overview: "Point-biserial correlation is Pearson r between a continuous variable and a binary (0/1) variable.",
    howTo: ["Enter continuous scores and binary group codes.", "Read r_pb and significance."],
    formulas: [
      {
        label: "Point-biserial",
        latex: "r_{pb}=\\dfrac{\\bar{x}_{1}-\\bar{x}_{0}}{s_x}\\sqrt{\\dfrac{n_{1}n_{0}}{n(n-1)}}",
      },
    ],
    interpretation: ["Equivalent to a rescaled two-sample t on the continuous outcome."],
    tips: ["Coding 0/1 (not 1/2) keeps the sign interpretable."],
  },

  "linear-regression": {
    overview: "Simple linear regression fits y = β₀ + β₁x + ε by least squares.",
    howTo: [
      "Enter paired x,y.",
      "Read slope, intercept, R², residual SE, and optional inference for β₁.",
    ],
    formulas: [
      {
        label: "Slope",
        latex: "\\hat{\\beta}_{1}=\\dfrac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^{2}}",
      },
      { label: "Intercept", latex: "\\hat{\\beta}_{0}=\\bar{y}-\\hat{\\beta}_{1}\\bar{x}" },
      { label: "R-squared", latex: "R^{2}=1-\\dfrac{\\mathrm{SS}_{\\mathrm{res}}}{\\mathrm{SS}_{\\mathrm{tot}}}" },
      { label: "Fitted line", latex: "\\hat{y}=\\hat{\\beta}_{0}+\\hat{\\beta}_{1}x" },
    ],
    interpretation: [
      "β₁ is the expected change in y per one-unit increase in x.",
      "R² is the fraction of variance in y explained by the linear model.",
    ],
    tips: ["Check residual plots.", "Do not extrapolate far beyond the x-range."],
  },

  "multiple-regression": {
    overview: "Multiple linear regression models y with several predictors simultaneously.",
    howTo: ["Enter y and each predictor column.", "Read coefficients, R² / adjusted R², and overall F."],
    formulas: [
      { label: "Model", latex: "y=\\beta_{0}+\\beta_{1}x_{1}+\\cdots+\\beta_{p}x_{p}+\\varepsilon" },
      { label: "OLS", latex: "\\hat{\\boldsymbol{\\beta}}=(X^{\\top}X)^{-1}X^{\\top}y" },
      { label: "Adjusted R²", latex: "R^{2}_{\\mathrm{adj}}=1-\\dfrac{(1-R^{2})(n-1)}{n-p-1}" },
    ],
    interpretation: [
      "Each coefficient is a partial effect holding other predictors fixed.",
      "High VIF suggests multicollinearity among predictors.",
    ],
    tips: ["Standardize predictors to compare coefficient magnitudes.", "Watch overfitting when p is large vs n."],
  },

  "logistic-regression": {
    overview: "Binary logistic regression models log-odds of an event as a linear function of predictors.",
    howTo: ["Enter binary y (0/1) and predictors.", "Read coefficients as log-odds; exponentiate for odds ratios."],
    formulas: [
      {
        label: "Logit model",
        latex: "\\log\\dfrac{p}{1-p}=\\beta_{0}+\\beta_{1}x_{1}+\\cdots",
      },
      { label: "Probability", latex: "p=\\dfrac{1}{1+e^{-(\\beta_{0}+\\beta^{\\top}x)}}" },
      { label: "Odds ratio", latex: "\\mathrm{OR}=e^{\\beta_j}" },
    ],
    interpretation: [
      "OR > 1 means higher odds of the event as xⱼ increases by one unit.",
      "Predicted probabilities must lie in (0,1).",
    ],
    tips: ["Need enough events per predictor.", "Check separation and calibration."],
  },

  "normal-distribution": {
    overview:
      "The normal distribution calculator evaluates the PDF, CDF, and quantiles of a Normal(μ, σ²) random variable. Enter the mean and a positive SD, then either an x value (density / left-tail probability) or a probability (quantile).",
    whenToUse:
      "Use for continuous bell-shaped models, z-score problems, and grading or process limits under normality. For Student’s t with unknown σ, open the t distribution calculator.",
    howTo: [
      "Enter μ and σ > 0 (σ = 1, μ = 0 recovers the standard normal).",
      "Provide x to read f(x) and P(X ≤ x), or provide a probability to invert the CDF.",
      "Standardize with z = (x − μ)/σ when comparing to a printed z-table.",
    ],
    formulas: [
      {
        label: "PDF",
        latex: "f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^{2}}{2\\sigma^{2}}\\right)",
      },
      { label: "Standardization", latex: "Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)" },
      { label: "CDF", latex: "P(X\\le x)=\\Phi\\!\\left(\\dfrac{x-\\mu}{\\sigma}\\right)" },
      { label: "68–95–99.7 rule", latex: "P(|X-\\mu|<k\\sigma)\\approx 0.68,0.95,0.997\\ (k=1,2,3)" },
    ],
    interpretation: [
      "The CDF value is a left-tail probability, not a density.",
      "About 95% of probability mass lies within roughly 2σ of μ under normality.",
    ],
    tips: [
      "Reject σ ≤ 0—the calculator needs a positive scale.",
      "Heavy tails or strong skew mean a normal model may be a poor fit; check a QQ plot.",
    ],
    example: "μ = 100, σ = 15, x = 130 → z = 2, Φ(2) ≈ 0.9772 so about 97.7% of values are ≤ 130.",
  },

  binomial: {
    overview: "Binomial distribution: number of successes in n independent Bernoulli trials with success probability p.",
    howTo: ["Enter n, p, and k (or a range).", "Read PMF and CDF."],
    formulas: [
      { label: "PMF", latex: "P(X=k)=\\binom{n}{k}p^{k}(1-p)^{n-k}" },
      { label: "Mean / variance", latex: "E[X]=np,\\quad \\mathrm{Var}(X)=np(1-p)" },
    ],
    interpretation: ["Use for dichotomous outcomes with fixed n and constant p."],
    tips: ["Normal approx needs np and n(1−p) reasonably large."],
  },

  poisson: {
    overview: "Poisson distribution models counts of rare events in a fixed interval with mean rate λ.",
    howTo: ["Enter λ > 0 and k.", "Read P(X=k) and CDF."],
    formulas: [
      { label: "PMF", latex: "P(X=k)=e^{-\\lambda}\\dfrac{\\lambda^{k}}{k!}" },
      { label: "Mean = variance", latex: "E[X]=\\mathrm{Var}(X)=\\lambda" },
    ],
    interpretation: ["Approximates Binomial(n,p) when n is large and p is small with λ=np."],
    tips: ["Overdispersion (variance ≫ mean) suggests a negative binomial instead."],
  },

  "sample-size": {
    overview: "Sample-size planning for means or proportions under a target margin of error or power.",
    howTo: [
      "Choose the endpoint (mean or proportion).",
      "Enter confidence/power, effect size or MOE, and variance/p assumptions.",
      "Read the recommended n (round up).",
    ],
    formulas: [
      {
        label: "Mean (MOE)",
        latex: "n=\\left(\\dfrac{z_{1-\\alpha/2}\\,\\sigma}{E}\\right)^{2}",
      },
      {
        label: "Proportion (MOE)",
        latex: "n=\\dfrac{z_{1-\\alpha/2}^{2}\\,\\hat{p}(1-\\hat{p})}{E^{2}}",
      },
      {
        label: "Two-mean power (approx.)",
        latex: "n\\approx\\dfrac{2\\sigma^{2}(z_{1-\\alpha/2}+z_{1-\\beta})^{2}}{\\Delta^{2}}",
      },
    ],
    interpretation: ["Larger effects and higher allowed error shrink required n."],
    tips: ["Inflate n for dropout.", "Use finite-population correction when sampling a large fraction of N."],
  },

  "confidence-mean": {
    overview: "Confidence interval for a population mean using z (σ known) or t (σ unknown).",
    howTo: ["Enter n, mean, SD (or σ), and confidence level.", "Read the interval endpoints."],
    formulas: [
      { label: "t interval", latex: "\\bar{x}\\pm t_{1-\\alpha/2,n-1}\\dfrac{s}{\\sqrt{n}}" },
      { label: "z interval", latex: "\\bar{x}\\pm z_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}}" },
    ],
    interpretation: [
      "In repeated sampling, about (1−α)·100% of such intervals cover the true mean.",
    ],
    tips: ["Prefer t when σ is estimated from the same sample."],
  },

  "confidence-proportion": {
    overview: "Wald or better intervals for a binomial proportion.",
    howTo: ["Enter successes x and trials n (or p̂ and n).", "Choose confidence level."],
    formulas: [
      {
        label: "Wald (approx.)",
        latex: "\\hat{p}\\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}",
      },
      {
        label: "Wilson (preferred)",
        latex:
          "\\dfrac{\\hat{p}+\\frac{z^{2}}{2n}\\pm z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}+\\frac{z^{2}}{4n^{2}}}}{1+z^{2}/n}",
      },
    ],
    interpretation: ["Near 0 or 1, Wald intervals can be misleading—prefer Wilson/Agresti–Coull."],
    tips: ["Report the method used."],
  },

  "mann-whitney": {
    overview: "Mann–Whitney U (Wilcoxon rank-sum) is a nonparametric comparison of two independent samples.",
    howTo: ["Enter two groups.", "Ranks are pooled; U is derived from rank sums."],
    formulas: [
      { label: "U statistic", latex: "U_{1}=n_{1}n_{2}+\\dfrac{n_{1}(n_{1}+1)}{2}-R_{1}" },
    ],
    interpretation: ["Often interpreted as evidence of a stochastic dominance / median shift under similar shapes."],
    tips: ["Less sensitive to outliers than the t-test.", "Requires independent observations."],
  },

  "wilcoxon-signed": {
    overview: "Wilcoxon signed-rank test is the nonparametric paired alternative to the paired t-test.",
    howTo: ["Enter paired differences (exclude zeros if required by the method).", "Read W and p."],
    formulas: [
      { label: "Signed ranks", latex: "W^{+}=\\sum_{d_i>0}\\mathrm{rank}|d_i|" },
    ],
    interpretation: ["Assumes symmetric differences around the hypothesized median difference."],
    tips: ["For ordinal paired data, this is often more appropriate than paired t."],
  },

  "kruskal-wallis": {
    overview: "Kruskal–Wallis is a nonparametric ANOVA on ranks for k ≥ 2 groups.",
    howTo: ["Enter k groups.", "Read H and p; follow with Dunn-type post-hoc if needed."],
    formulas: [
      {
        label: "H statistic",
        latex: "H=\\dfrac{12}{N(N+1)}\\sum_{j}\\dfrac{R_j^{2}}{n_j}-3(N+1)",
      },
    ],
    interpretation: ["Significant H means at least one group’s distribution differs in stochastic ranking."],
    tips: ["Use when ANOVA normality fails and shapes are comparable."],
  },

  bartlett: {
    overview: "Bartlett’s test checks equality of variances across k normal groups.",
    howTo: ["Enter each group’s data.", "Read χ² (or F) statistic and p-value."],
    formulas: [
      {
        label: "Bartlett M",
        latex:
          "M=(N-k)\\ln s_p^{2}-\\sum(n_j-1)\\ln s_j^{2}\\quad(\\text{with correction factor})",
      },
    ],
    interpretation: ["Sensitive to non-normality—consider Levene/Brown–Forsythe as robust alternatives."],
    tips: ["Rejecting equal variances may push you toward Welch methods."],
  },

  "bonferroni": {
    overview:
      "Bonferroni adjustment controls family-wise error by tightening the per-test α to α/m (or reporting adjusted p = min(1, m·p)). It is conservative when many tests are correlated.",
    howTo: ["Enter raw p-values and the number of comparisons m.", "Compare each p to α/m or report adjusted p = min(1, m·p)."],
    formulas: [
      { label: "Adjusted α", latex: "\\alpha'=\\dfrac{\\alpha}{m}" },
      { label: "Adjusted p", latex: "p'_{i}=\\min(1, m\\,p_i)" },
    ],
    interpretation: ["Conservative when m is large; power drops as m grows."],
    tips: ["For correlated tests, Holm or FDR (BH) can be less severe."],
  },

  bayes: {
    overview: "Bayes’ theorem updates prior beliefs with likelihood to obtain a posterior.",
    howTo: ["Enter prior P(H), likelihood P(D|H), and P(D|¬H) or full partition.", "Read posterior odds/probability."],
    formulas: [
      {
        label: "Bayes",
        latex: "P(H\\mid D)=\\dfrac{P(D\\mid H)P(H)}{P(D)}",
      },
      {
        label: "Odds form",
        latex: "\\dfrac{P(H\\mid D)}{P(\\neg H\\mid D)}=\\dfrac{P(D\\mid H)}{P(D\\mid \\neg H)}\\cdot\\dfrac{P(H)}{P(\\neg H)}",
      },
    ],
    interpretation: ["A high likelihood ratio can overcome a small prior—or fail to if the prior is tiny."],
    tips: ["Be explicit about the prior; sensitivity-check alternative priors."],
  },

  multinomial: {
    overview: "Multinomial probabilities for counts across k categories with probabilities p₁…pₖ.",
    howTo: ["Enter n, category probabilities, and observed counts summing to n.", "Read the PMF."],
    formulas: [
      {
        label: "PMF",
        latex: "P(X=\\mathbf{x})=\\dfrac{n!}{x_1!\\cdots x_k!}p_1^{x_1}\\cdots p_k^{x_k}",
      },
    ],
    interpretation: ["Generalizes the binomial to more than two outcomes."],
    tips: ["Probabilities must sum to 1."],
  },

  fleiss: {
    overview: "Fleiss’ κ measures agreement among multiple raters on categorical items.",
    howTo: ["Enter a subjects × categories count matrix of rater votes.", "Read κ and interpretation bands."],
    formulas: [
      {
        label: "Fleiss κ",
        latex: "\\kappa=\\dfrac{\\bar{P}-\\bar{P}_e}{1-\\bar{P}_e}",
      },
    ],
    interpretation: [
      "κ≈0: agreement no better than chance; higher values indicate stronger agreement.",
      "Landis–Koch bands are common but somewhat arbitrary.",
    ],
    tips: ["Report the category set and number of raters with κ."],
  },

  "roc-auc": {
    overview:
      "An ROC curve plots true-positive rate against false-positive rate across score thresholds. AUC summarizes how well a continuous score ranks positives above negatives (0.5 = chance, 1 = perfect).",
    howTo: ["Enter scores and binary labels.", "Read AUC and optional operating points."],
    formulas: [
      {
        label: "AUC (Mann–Whitney form)",
        latex: "\\mathrm{AUC}=\\dfrac{\\#\\{(i\\in +),(j\\in -):s_i>s_j\\}+0.5\\,\\#\\{=\\}}{n_{+}n_{-}}",
      },
      { label: "TPR / FPR", latex: "\\mathrm{TPR}=\\dfrac{\\mathrm{TP}}{\\mathrm{TP+FN}},\\;\\mathrm{FPR}=\\dfrac{\\mathrm{FP}}{\\mathrm{FP+TN}}" },
    ],
    interpretation: ["AUC = 0.5 is chance; 1.0 is perfect ranking of positives above negatives."],
    tips: ["AUC ignores calibration—pair with Brier/reliability plots for probability models."],
  },

  kmeans: {
    overview: "k-means partitions observations into k clusters minimizing within-cluster sum of squares.",
    howTo: ["Enter multivariate rows and choose k.", "Read centroids and assignment counts."],
    formulas: [
      {
        label: "Objective",
        latex: "\\min_{C}\\sum_{j=1}^{k}\\sum_{x\\in C_j}\\|x-\\mu_j\\|^{2}",
      },
    ],
    interpretation: ["Assumes spherical clusters of similar size in Euclidean space."],
    tips: ["Standardize features.", "Re-run with different seeds; try several k."],
  },

  mediator: {
    overview: "Mediation asks whether X affects Y partly through a mediator M (paths a, b, c′).",
    howTo: ["Enter X, M, Y.", "Estimate a (X→M), b (M→Y|X), direct c′, and indirect a·b."],
    formulas: [
      { label: "Paths", latex: "M=i_{M}+aX+e_{M},\\quad Y=i_Y+c'X+bM+e_Y" },
      { label: "Indirect effect", latex: "ab\\quad(\\text{total }c\\approx c'+ab\\text{ in linear case})" },
    ],
    interpretation: ["A nonzero ab suggests an indirect pathway; causal claims need design assumptions."],
    tips: ["Bootstrap CIs are preferred for ab.", "Temporal order X→M→Y should be plausible."],
  },

  moderator: {
    overview:
      "Moderation (interaction) tests whether the effect of X on Y depends on a third variable W. The key term is the X·W product in a regression of Y on X, W, and X·W.",
    howTo: ["Enter X, W, Y.", "Fit Y ~ X + W + X·W and inspect the interaction term."],
    formulas: [
      { label: "Interaction model", latex: "Y=\\beta_{0}+\\beta_{1}X+\\beta_{2}W+\\beta_{3}(XW)+\\varepsilon" },
      { label: "Simple slope", latex: "\\dfrac{\\partial Y}{\\partial X}=\\beta_{1}+\\beta_{3}W" },
    ],
    interpretation: ["Significant β₃ means the X effect changes with W."],
    tips: ["Center X and W to ease intercept interpretation.", "Probe at meaningful W values (mean ± SD)."],
  },

  "gage-rr": {
    overview: "Gage R&R (ANOVA MSA) separates part, operator, and error variation in a measurement system.",
    howTo: ["Enter repeated measurements by operator and part.", "Read %GRR, ndc, and variance components."],
    formulas: [
      {
        label: "%GRR (study var)",
        latex: "\\%\\mathrm{GRR}=100\\cdot\\dfrac{\\sigma_{\\mathrm{GRR}}}{\\sigma_{\\mathrm{Total}}}",
      },
    ],
    interpretation: [
      "AIAG rules of thumb: %GRR < 10% good, 10–30% marginal, >30% unacceptable (context matters).",
    ],
    tips: ["Use enough parts spanning the process range.", "Distinguish repeatability vs reproducibility."],
  },

  tost: {
    overview:
      "TOST (two one-sided tests) asks whether an effect lies inside pre-specified equivalence bounds ±Δ rather than merely testing difference from zero. Equivalence requires rejecting both one-sided nulls.",
    howTo: ["Enter data and equivalence margins.", "Reject both one-sided nulls to claim equivalence."],
    formulas: [
      {
        label: "TOST",
        latex: "H_{01}:\\mu\\le -\\Delta\\;\\text{vs}\\;>\\!-\\Delta,\\quad H_{02}:\\mu\\ge \\Delta\\;\\text{vs}\\;<\\!\\Delta",
      },
    ],
    interpretation: ["Equivalence ≠ 'not significantly different'—you need power inside the margins."],
    tips: ["Choose Δ from regulatory or clinical relevance before seeing the data."],
  },

  "monte-carlo": {
    overview: "Monte Carlo simulation draws many random scenarios to approximate expectations or risk metrics.",
    howTo: ["Specify distributions/parameters and the output function.", "Simulate N runs; summarize mean, SD, percentiles."],
    formulas: [
      {
        label: "MC average",
        latex: "\\hat{\\mu}_N=\\dfrac{1}{N}\\sum_{i=1}^{N}f(X^{(i)}),\\quad X^{(i)}\\sim F",
      },
    ],
    interpretation: ["Error typically shrinks like 1/√N for independent draws."],
    tips: ["Fix seeds for reproducibility.", "Validate marginal distributions of inputs."],
  },

  vif: {
    overview: "Variance inflation factors diagnose multicollinearity among regression predictors.",
    howTo: ["Enter the predictor matrix.", "Read VIFⱼ for each column."],
    formulas: [
      { label: "VIF", latex: "\\mathrm{VIF}_j=\\dfrac{1}{1-R_j^{2}}" },
    ],
    interpretation: ["VIF > 5–10 often flags concerning collinearity (rules of thumb)."],
    tips: ["Consider dropping/combining predictors or using PCR/ridge when VIFs are large."],
  },

  "matrix-ops": {
    overview: "Matrix operations used throughout multivariate statistics: multiply, inverse, determinant, transpose.",
    howTo: ["Enter matrices in the requested format.", "Choose the operation and read the result."],
    formulas: [
      { label: "Multiply", latex: "(AB)_{ij}=\\sum_k a_{ik}b_{kj}" },
      { label: "Inverse", latex: "A A^{-1}=I\\quad(\\det A\\ne 0)" },
      { label: "Determinant (2×2)", latex: "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc" },
    ],
    interpretation: ["Singular matrices (det = 0) are not invertible—common in perfect collinearity."],
    tips: ["Check dimensions before multiplying."],
  },

  // —— Math / finance / geometry (high-traffic) ——
  percentage: {
    overview: "Percentage calculators convert between parts, wholes, and percent values.",
    howTo: ["Enter the known quantities.", "Solve for the missing piece (part, whole, or %)."],
    formulas: [
      { label: "Percent", latex: "\\%=\\dfrac{\\mathrm{part}}{\\mathrm{whole}}\\times 100" },
      { label: "Part", latex: "\\mathrm{part}=\\dfrac{\\%}{100}\\times\\mathrm{whole}" },
    ],
    interpretation: ["Always state what the whole is."],
    tips: ["Percent of vs percent change are different operations."],
  },

  "percent-change": {
    overview:
      "Percent change measures relative increase or decrease from a starting value: (new − old)/|old| × 100%. It is not percent difference, which uses the average of the two magnitudes.",
    howTo: ["Enter old and new values.", "Read percent change and absolute difference."],
    formulas: [
      {
        label: "Percent change",
        latex: "\\dfrac{\\mathrm{new}-\\mathrm{old}}{|\\mathrm{old}|}\\times 100\\%",
      },
    ],
    interpretation: ["+50% followed by −50% does not return to the start."],
    tips: ["Use percent difference when neither value is a natural baseline."],
  },

  compound: {
    overview: "Compound interest grows principal with interest earned on prior interest.",
    howTo: ["Enter principal, rate, compounding frequency, and time.", "Read future value and interest earned."],
    formulas: [
      {
        label: "Compound amount",
        latex: "A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}",
      },
      { label: "Continuous", latex: "A=Pe^{rt}" },
    ],
    interpretation: ["More frequent compounding increases A for a fixed nominal r."],
    tips: ["Distinguish nominal APR from APY/EAR."],
  },

  loan: {
    overview: "Amortizing loan payment calculators solve the standard fixed-payment annuity formula.",
    howTo: ["Enter principal, annual rate, term, and payment frequency.", "Read payment, total interest, and schedule if available."],
    formulas: [
      {
        label: "Payment",
        latex: "PMT=P\\dfrac{i(1+i)^{n}}{(1+i)^{n}-1},\\quad i=\\dfrac{r}{m}",
      },
    ],
    interpretation: ["Early payments are mostly interest; principal share rises over time."],
    tips: ["Confirm whether rate is compounded monthly.", "Educational estimate only."],
  },

  bmi: {
    overview:
      "Body Mass Index (BMI) is a screening index of mass relative to height (kg/m² or the customary lb/in formula). Category labels are educational only—not a clinical diagnosis.",
    howTo: ["Enter weight and height in consistent units.", "Read BMI and category labels."],
    formulas: [
      { label: "Metric BMI", latex: "\\mathrm{BMI}=\\dfrac{\\mathrm{kg}}{\\mathrm{m}^{2}}" },
      { label: "US customary", latex: "\\mathrm{BMI}=703\\dfrac{\\mathrm{lb}}{\\mathrm{in}^{2}}" },
    ],
    interpretation: ["BMI is a population screening tool—not a complete health diagnosis."],
    tips: ["Athletes may have high BMI from muscle mass.", "Not medical advice."],
  },

  "grade-weighted": {
    overview: "Computes a weighted course grade from score/weight rows and maps it to a letter for planning.",
    whenToUse: "Use when your syllabus lists category weights and you have current scores.",
    howTo: [
      "Enter one row per category as: score, weight% (example: 88, 30).",
      "Click Calculate for the weighted average and letter.",
      "Confirm weights match your syllabus before trusting the result.",
    ],
    example: "Rows 90,40 and 80,60 → weighted grade = (90·40 + 80·60) / 100 = 84.",
    formulas: [
      {
        label: "Weighted grade",
        latex: "G=\\dfrac{\\sum (s_i w_i)}{\\sum w_i}",
        note: "s = score, w = weight (often percent of the course).",
      },
    ],
    interpretation: [
      "Weighted grade is the syllabus-style average.",
      "Letter cutoffs vary by school—treat the letter as a guide.",
      "Not an official portal grade.",
    ],
    tips: ["Weights often sum to 100.", "Don’t mix raw points with percents without converting."],
  },

  "final-grade": {
    overview: "Solves for the final-exam score needed to reach a target course grade given current average and final weight.",
    whenToUse: "Use before finals when you know your current grade, target, and final exam weight.",
    howTo: [
      "Enter current grade, desired course grade, and final weight %.",
      "Click Calculate to see the needed final score.",
      "If the needed score is above 100, the target may be unreachable under these weights.",
    ],
    example: "Current 85, desired 90, final weight 20% → needed = (90·100 − 85·80) / 20 = 110 (likely unreachable).",
    formulas: [
      {
        label: "Needed on final",
        latex: "F=\\dfrac{D\\cdot 100 - C\\cdot (100-w)}{w}",
        note: "C = current, D = desired, w = final weight percent.",
      },
    ],
    interpretation: [
      "Needed on final is the score required on that weighted exam.",
      "Values over 100 mean the target isn’t reachable with the stated weights.",
      "Planning estimate only.",
    ],
    tips: ["Confirm the final’s weight on the syllabus.", "Re-run after each graded assignment updates C."],
  },

  vintage: {
    overview:
      "Summarizes cohort / vintage performance from a pasted design matrix for educational credit-risk demos.",
    whenToUse:
      "Use when you want a quick educational vintage-style summary and cohort definitions are already aligned.",
    howTo: [
      "Paste a numeric matrix (outcome in the first column) or use the labeled cohort fields.",
      "Click Calculate to see n, outcome mean, and estimator label.",
      "Compare a second vintage only after windows and denominators match.",
    ],
    formulas: [
      {
        label: "Cohort mean (demo)",
        latex: "\\bar{y}=\\dfrac{1}{n}\\sum_{i=1}^{n} y_i",
        note: "Educational summary of the pasted outcome column—not a full bureau model.",
      },
    ],
    interpretation: [
      "Outcome mean is a simple cohort summary from the pasted matrix.",
      "Align months-on-book and balance denominators before comparing vintages.",
      "Not a credit decision engine.",
    ],
    tips: ["Align cohort definitions first.", "Educational use only."],
  },

  gpa: {
    overview: "Computes GPA from letter grades and credit hours using a standard 4.0-style scale.",
    whenToUse: "Use for term or cumulative GPA planning from known letters and credits.",
    howTo: [
      "Enter rows as: letter, credits (example: A, 3).",
      "Click Calculate for quality points and GPA.",
      "Confirm your school’s plus/minus scale if it differs.",
    ],
    example: "A 3 credits and B 3 credits → GPA = (4·3 + 3·3) / 6 = 3.5.",
    formulas: [
      {
        label: "GPA",
        latex: "\\mathrm{GPA}=\\dfrac{\\sum (p_i c_i)}{\\sum c_i}",
        note: "p = grade points for the letter, c = credit hours.",
      },
    ],
    interpretation: [
      "GPA is credit-weighted grade points.",
      "Letter→point maps can differ by institution.",
      "Not an official transcript.",
    ],
    tips: ["Include credit hours, not only letters.", "Check plus/minus policies at your school."],
  },

  "pregnancy-due": {
    overview:
      "Estimates a pregnancy due date from the first day of the last menstrual period (LMP) using Naegele’s rule, and reports approximate gestational age from LMP to today.",
    whenToUse:
      "Use this for educational due-date estimates when you know the LMP. Do not use it as medical advice or instead of ultrasound dating.",
    howTo: [
      "Enter LMP as YYYY-MM-DD (first day of the last menstrual period).",
      "Click Calculate to see estimated due date and gestational age.",
      "Read the steps—due date is LMP + 280 days (about 40 weeks).",
    ],
    example:
      "LMP = 2026-01-15 → estimated due date = 2026-10-22 (LMP + 280 days). Gestational age is weeks and days from LMP to today.",
    formulas: [
      {
        label: "Naegele’s rule",
        latex: "\\mathrm{EDD}=\\mathrm{LMP}+280\\ \\mathrm{days}",
        note: "Educational estimate ≈ 40 weeks from LMP; not a clinical due date.",
      },
      {
        label: "Gestational age",
        latex: "\\mathrm{days}=\\mathrm{today}-\\mathrm{LMP};\\quad w=\\lfloor\\mathrm{days}/7\\rfloor",
        note: "Shown as weeks and leftover days; future LMP yields 0w 0d.",
      },
    ],
    interpretation: [
      "Estimated due date: calendar date from LMP + 280 days.",
      "Gestational age: how far along the estimate is from LMP to today.",
      "Clinics may date pregnancy with ultrasound—those dates can differ.",
    ],
    tips: [
      "Use YYYY-MM-DD for LMP.",
      "Educational only—not medical advice.",
    ],
    faq: [
      {
        q: "Why isn’t my due date calculating?",
        a: "Enter the first day of your last menstrual period (LMP) as YYYY-MM-DD (for example 2026-01-15). Blank or invalid dates are rejected.",
      },
      {
        q: "How is the due date estimated?",
        a: "This page uses Naegele’s rule: LMP + 280 days (about 40 weeks). It is an educational estimate, not a clinical due date.",
      },
      {
        q: "Why does gestational age look wrong?",
        a: "Gestational age here is counted from LMP to today’s date. A future LMP shows 0 weeks; an earlier LMP increases weeks and days.",
      },
      {
        q: "Is this medical advice?",
        a: "No. Ultrasound dating and clinician guidance can differ. Use the result for planning education only.",
      },
    ],
  },

  "period-estimate": {
    overview:
      "Estimates the next period start and an approximate ovulation date from the last period start and a typical cycle length.",
    whenToUse:
      "Use for educational cycle planning when cycles are roughly regular. Not for contraception or diagnosis.",
    howTo: [
      "Enter last period start as YYYY-MM-DD and cycle length in days.",
      "Click Calculate for next-period and ovulation estimates.",
      "Remember cycles vary—this is a simple day-count model.",
    ],
    example:
      "Last start = 2026-03-01, cycle = 28 → next period ≈ 2026-03-29; ovulation ≈ 14 days before that next period.",
    formulas: [
      {
        label: "Next period",
        latex: "\\mathrm{next}=\\mathrm{last}+\\mathrm{cycle}\\ \\mathrm{days}",
      },
      {
        label: "Ovulation (est.)",
        latex: "\\mathrm{ovulation}\\approx\\mathrm{next}-14\\ \\mathrm{days}",
        note: "Common educational rule of thumb; not fertility medical advice.",
      },
    ],
    interpretation: [
      "Next period: last start plus cycle length.",
      "Ovulation: roughly mid-cycle under a fixed-length model.",
      "Irregular cycles need personalized guidance beyond this estimate.",
    ],
    tips: ["Educational only—not birth control or medical advice.", "Use YYYY-MM-DD dates."],
    faq: [
      {
        q: "Why isn’t my period estimate calculating?",
        a: "Enter the last period start as YYYY-MM-DD and a cycle length in days (typically around 28). Invalid dates or extreme cycle lengths are rejected.",
      },
      {
        q: "How are next period and ovulation estimated?",
        a: "Next period ≈ last start + cycle length. Ovulation is estimated about 14 days before the next period. Cycles vary—this is educational only.",
      },
      {
        q: "Is this birth-control or medical advice?",
        a: "No. Do not rely on this estimate for contraception or diagnosis. Confirm with a clinician when it matters.",
      },
      {
        q: "What if my cycles are irregular?",
        a: "A single average cycle length is a rough model. Irregular cycles need personalized medical guidance, not a fixed-day calculator alone.",
      },
    ],
  },

  pythagorean: {
    overview: "Pythagorean theorem relates side lengths of a right triangle.",
    howTo: ["Enter any two of a, b, c (hypotenuse).", "Solve for the missing side."],
    formulas: [
      { label: "Pythagoras", latex: "a^{2}+b^{2}=c^{2}" },
      { label: "Hypotenuse", latex: "c=\\sqrt{a^{2}+b^{2}}" },
    ],
    interpretation: ["Only valid for right triangles."],
    tips: ["Keep units consistent."],
  },

  quadratic: {
    overview: "Solves ax² + bx + c = 0 for real (and complex) roots.",
    howTo: ["Enter a, b, c with a ≠ 0.", "Read discriminant and roots."],
    formulas: [
      { label: "Quadratic formula", latex: "x=\\dfrac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}" },
      { label: "Discriminant", latex: "\\Delta=b^{2}-4ac" },
    ],
    interpretation: ["Δ>0 two real roots; Δ=0 repeated root; Δ<0 complex conjugate roots."],
    tips: ["If a=0 the equation is linear, not quadratic."],
  },

  "area-circle": {
    overview:
      "Circle calculators return area πr² and circumference 2πr from radius or diameter. Keep length units consistent; area is in square units of that length.",
    howTo: ["Enter radius (or diameter).", "Read area and circumference."],
    formulas: [
      { label: "Area", latex: "A=\\pi r^{2}" },
      { label: "Circumference", latex: "C=2\\pi r" },
    ],
    interpretation: ["Area scales with the square of the radius."],
    tips: ["Diameter d = 2r."],
  },

  "volume-sphere": {
    overview:
      "Sphere calculators return volume (4/3)πr³ and surface area 4πr² from the radius. Confirm you entered radius, not diameter, before trusting the result.",
    howTo: ["Enter radius.", "Read V and A."],
    formulas: [
      { label: "Volume", latex: "V=\\dfrac{4}{3}\\pi r^{3}" },
      { label: "Surface area", latex: "A=4\\pi r^{2}" },
    ],
    interpretation: ["Volume grows with the cube of radius."],
    tips: ["Confirm you need a full sphere vs hemisphere."],
  },

  "geo-pyramid": {
    overview:
      "This square-base pyramid volume calculator finds the 3D volume of a right pyramid with a square base from base side length and perpendicular height.",
    whenToUse:
      "Use it when you know the base edge length and the vertical height from the center of the base to the apex—not the slant height along a face.",
    howTo: [
      "Enter the base side length (b) and the perpendicular height (h).",
      "Use the same length unit for both measurements.",
      "Read the volume in cubic units and check the step-by-step breakdown.",
    ],
    formulas: [
      {
        label: "Volume",
        latex: "V=\\dfrac{1}{3} b^{2} h",
        note: "b = square base side length; h = perpendicular height from base center to apex; V is in cubic units of that length.",
      },
      {
        label: "Base area",
        latex: "A_{\\mathrm{base}}=b^{2}",
        note: "A pyramid’s volume is one-third of a prism with the same base and height.",
      },
    ],
    interpretation: [
      "Doubling height doubles volume; doubling the base side multiplies volume by four.",
      "If the result looks unrealistic, you may have used slant height or mixed units.",
    ],
    tips: [
      "Do not use slant height for volume—slant height runs along a triangular face.",
      "Convert cm and m to the same unit before multiplying.",
    ],
    example: "b = 6, h = 8 → V = (1/3)·36·8 = 96 cubic units.",
  },

  "geo-cone": {
    overview:
      "A right circular cone has volume (1/3)πr²h using perpendicular height—not slant height along the side. Surface outputs may separate lateral and total area.",
    howTo: ["Enter radius r and perpendicular height h.", "Read volume and surface outputs shown."],
    formulas: [
      { label: "Volume", latex: "V=\\dfrac{1}{3}\\pi r^{2} h", note: "h is vertical height, not slant height." },
      { label: "Slant height", latex: "l=\\sqrt{r^{2}+h^{2}}" },
      { label: "Lateral area", latex: "A_{\\mathrm{lat}}=\\pi r l" },
    ],
    interpretation: ["A cone is one-third the volume of a cylinder with the same r and h."],
    tips: ["Keep r and h in the same units."],
  },

  "geo-cylinder": {
    overview:
      "A right circular cylinder has volume πr²h and total surface 2πrh + 2πr². Enter radius and perpendicular height in the same length unit.",
    howTo: ["Enter radius and height.", "Read volume and surface area."],
    formulas: [
      { label: "Volume", latex: "V=\\pi r^{2} h" },
      { label: "Lateral area", latex: "A_{\\mathrm{lat}}=2\\pi r h" },
      { label: "Total surface", latex: "A_{\\mathrm{tot}}=2\\pi r(h+r)" },
    ],
    tips: ["Confirm open vs closed cylinder if you only need lateral area."],
  },

  "geo-sphere": {
    overview: "This sphere calculator finds the volume and surface area of a ball from its radius. Volume grows with the cube of the radius and surface area with the square, so doubling the radius gives 8 times the volume but only 4 times the surface. If you measured the diameter, halve it first.",
    howTo: ["Enter radius r.", "Read volume and surface area."],
    formulas: [
      { label: "Volume", latex: "V=\\dfrac{4}{3}\\pi r^{3}" },
      { label: "Surface area", latex: "A=4\\pi r^{2}" },
    ],
    tips: ["Use the hemisphere calculator if you only need half a sphere."],
  },

  "geo-hemisphere": {
    overview:
      "Hemisphere calculators return volume (2/3)πr³ plus curved and total surface areas from radius r. Total surface usually includes the circular base.",
    howTo: ["Enter radius r.", "Read volume, curved surface, and total surface."],
    formulas: [
      { label: "Volume", latex: "V=\\dfrac{2}{3}\\pi r^{3}" },
      { label: "Curved surface", latex: "A_{\\mathrm{curved}}=2\\pi r^{2}" },
      { label: "Total surface", latex: "A_{\\mathrm{tot}}=3\\pi r^{2}" },
    ],
    tips: ["Total surface includes the circular base."],
  },

  "geo-cube": {
    overview:
      "A cube with side s has volume s³, surface area 6s², and space diagonal s√3. Enter one side length in any consistent unit.",
    howTo: ["Enter side length s.", "Read volume, surface, and diagonal."],
    formulas: [
      { label: "Volume", latex: "V=s^{3}" },
      { label: "Surface area", latex: "A=6s^{2}" },
      { label: "Space diagonal", latex: "d=s\\sqrt{3}" },
    ],
  },

  "geo-box": {
    overview:
      "A rectangular prism (box) has volume ℓwh and surface area 2(ℓw+ℓh+wh). Enter length, width, and height in one unit system.",
    howTo: ["Enter length, width, and height.", "Read volume and surface area."],
    formulas: [
      { label: "Volume", latex: "V=lwh" },
      { label: "Surface area", latex: "A=2(lw+lh+wh)" },
    ],
    tips: ["Keep all three edges in the same unit."],
  },

  "geo-circle": {
    overview: "This circle calculator finds the circumference, area, and diameter from the radius. Circumference is the distance around the edge, in the same unit as the radius; area is the space inside, in square units. If you measured straight across the circle, halve that diameter to get the radius.",
    howTo: ["Enter radius (or the value the field asks for).", "Read circumference and area."],
    formulas: [
      { label: "Area", latex: "A=\\pi r^{2}" },
      { label: "Circumference", latex: "C=2\\pi r" },
      { label: "Diameter", latex: "d=2r" },
    ],
  },

  "geo-distance-2d": {
    overview:
      "Euclidean distance between two plane points is √((x₂−x₁)²+(y₂−y₁)²). Use the same scale on both axes before interpreting the length.",
    howTo: ["Enter (x₁, y₁) and (x₂, y₂).", "Read the distance."],
    formulas: [
      { label: "Distance", latex: "d=\\sqrt{(x_2-x_1)^{2}+(y_2-y_1)^{2}}" },
    ],
    tips: ["Use the same coordinate units on both axes."],
  },

  "unit-convert": {
    overview: "Unit conversion applies a scale factor (and sometimes an offset) between measurement systems.",
    howTo: ["Enter the value and choose from/to units.", "Read the converted result."],
    formulas: [
      { label: "Linear units", latex: "y = x\\cdot k" },
      { label: "Temperature (C→F)", latex: "F=\\dfrac{9}{5}C+32" },
    ],
    interpretation: ["Temperature conversions are affine, not pure proportions."],
    tips: ["Double-check prefixes (m vs km, mL vs L)."],
  },

  pca: {
    overview:
      "Principal component analysis finds orthogonal directions of maximum variance in a multivariate dataset, usually after standardizing variables (correlation-matrix PCA).",
    howTo: [
      "Paste a numeric matrix: rows = observations, columns = variables.",
      "Read eigenvalues, variance explained, cumulative %, and loadings for the leading components.",
    ],
    formulas: [
      { label: "Standardize / correlate", latex: "R=\\mathrm{corr}(X)" },
      { label: "Eigenproblem", latex: "R v = \\lambda v" },
      { label: "Loadings", latex: "\\ell_j = v_j\\sqrt{\\lambda_j}" },
    ],
    interpretation: [
      "Large λ with high cumulative variance means a few PCs capture most structure.",
      "Loadings show how each original variable contributes to a component.",
    ],
    tips: ["Standardize when variables are on different scales—this calculator uses the correlation matrix."],
    whenToUse: "Use PCA to reduce dimensionality or explore multivariate structure before modeling.",
  },

  efa: {
    overview:
      "Exploratory factor analysis models observed variables as linear combinations of latent factors plus unique variance. This tool uses principal-axis factoring with iterated communalities.",
    howTo: [
      "Paste observations × variables.",
      "Optionally set the number of factors; leave blank to use Kaiser’s λ > 1 rule.",
      "Inspect loadings, communalities, and the approximate KMO.",
    ],
    formulas: [
      { label: "Factor model", latex: "x = \\Lambda f + \\varepsilon" },
      { label: "Communality", latex: "h_i^{2}=\\sum_k \\lambda_{ik}^{2}" },
      { label: "Reduced correlation", latex: "R^{*}=R-\\Psi\\text{ (diag replaced by }h^{2})" },
    ],
    interpretation: [
      "|loading| ≳ 0.4 often marks a salient item–factor link (rule of thumb).",
      "Low communality means the variable is poorly explained by the retained factors.",
      "KMO near 1 supports factorability; values ≲ 0.5 are concerning.",
    ],
    tips: ["EFA is exploratory—confirm structure with CFA or theory before high-stakes use."],
    whenToUse: "Use EFA when you want to discover latent dimensions among correlated items.",
  },

  cfa: {
    overview:
      "Confirmatory factor analysis tests a hypothesized factor structure. This calculator fits a one-factor least-squares model on the correlation matrix and reports residual fit.",
    howTo: [
      "Paste observations × variables (at least 3 variables).",
      "Read estimated loadings, uniquenesses, RMSR, and residual χ².",
    ],
    formulas: [
      { label: "One-factor model", latex: "R \\approx \\lambda\\lambda^{\\top}+\\Psi" },
      { label: "RMSR", latex: "\\mathrm{RMSR}=\\sqrt{\\dfrac{2}{p(p-1)}\\sum_{i<j}(r_{ij}-\\hat{r}_{ij})^{2}}" },
    ],
    interpretation: [
      "Small RMSR means the one-factor model reproduces correlations well.",
      "A large residual χ² suggests misfit—consider more factors or different loadings.",
    ],
    tips: ["This is an educational one-factor CFA, not full SEM with arbitrary path diagrams."],
    whenToUse: "Use when you want a quick confirmatory check that items load on a single common factor.",
  },

  lda: {
    overview:
      "Linear discriminant analysis finds linear combinations of predictors that best separate known groups (Fisher’s LDA).",
    howTo: [
      "Paste predictors in the first columns and a numeric group code in the last column.",
      "Read discriminant weights, group mean vectors, and training-set classification accuracy.",
    ],
    formulas: [
      { label: "Two-group direction", latex: "w \\propto S_W^{-1}(\\bar{x}_1-\\bar{x}_0)" },
      { label: "Score", latex: "s_i = w^{\\top}x_i" },
    ],
    interpretation: [
      "Weights show which predictors drive separation.",
      "Training accuracy is optimistic—consider cross-validation for honest performance.",
    ],
    tips: ["Each group needs multiple rows; standardize predictors if scales differ wildly."],
    whenToUse: "Use LDA when classes are known and you want a linear classification rule.",
  },

  cca: {
    overview:
      "Canonical correlation analysis finds paired linear combinations of two variable sets with maximum correlation.",
    howTo: [
      "Paste all variables in one matrix; set nX to the number of columns in set X (the rest are Y).",
      "Read canonical correlations ρ, Wilks’ Λ, and Bartlett’s χ² test.",
    ],
    formulas: [
      { label: "Canonical correlations", latex: "\\rho^{2}=\\mathrm{eig}\\!\\left(R_{xx}^{-1}R_{xy}R_{yy}^{-1}R_{yx}\\right)" },
      { label: "Wilks", latex: "\\Lambda=\\prod_i(1-\\rho_i^{2})" },
    ],
    interpretation: [
      "ρ near 1 means the two sets share a strong linear relationship along that canonical pair.",
      "Bartlett’s test asks whether all canonical correlations are jointly zero.",
    ],
    tips: ["Need enough rows relative to |X|+|Y|; collinear sets make matrices singular."],
    whenToUse: "Use CCA to relate two multivariate batteries (e.g., traits vs outcomes).",
  },

  tobit: {
    overview:
      "Tobit (Type I) regression models a continuous outcome that is left-censored at a known limit (often 0), estimating β and σ by maximum likelihood.",
    howTo: [
      "Paste rows as y, x1, x2, …",
      "Set the left-censor limit (default 0).",
      "Read coefficients, σ, log-likelihood, and how many rows were censored.",
    ],
    formulas: [
      {
        label: "Latent model",
        latex: "y^{*}=x\\beta+u,\\quad u\\sim N(0,\\sigma^{2}),\\quad y=\\max(L,y^{*})",
      },
      {
        label: "Likelihood contribution",
        latex:
          "\\text{uncensored: }\\phi((y-x\\beta)/\\sigma)/\\sigma;\\quad \\text{censored: }\\Phi((L-x\\beta)/\\sigma)",
      },
    ],
    interpretation: [
      "β has the usual linear interpretation for the latent y*.",
      "A large share censored makes σ and intercepts harder to pin down.",
    ],
    tips: ["If nothing is censored, Tobit MLE behaves like Gaussian regression; if everything is censored, estimation fails."],
    whenToUse: "Use Tobit for corner-solution or detection-limit outcomes (hours, spend, assay floors).",
  },
};
