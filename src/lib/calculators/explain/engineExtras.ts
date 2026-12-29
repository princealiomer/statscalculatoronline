import type { CalculatorGuideContent } from "./types";

/**
 * Per-engine guides for tools that must NOT inherit another tool's overview/formulas.
 * Merged into engineGuides via explain/index.ts (own key wins over aliases).
 */
export const engineExtras: Record<string, Partial<CalculatorGuideContent>> = {
  // —— Descriptive specialists ——
  average: {
    overview:
      "The average (arithmetic mean) is the sum of the values divided by how many there are. Enter a numeric list to get the mean and the count used. Prefer the median when a few extremes would pull the mean away from the typical value.",
    whenToUse: "Use when you need a single center for roughly symmetric numeric data.",
    formulas: [{ label: "Arithmetic mean", latex: "\\bar{x}=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i" }],
    example: "Data 2, 4, 6, 8 → mean = 5.",
    tips: ["Paste numbers only—strip units and labels first."],
  },
  sum: {
    overview:
      "The sum calculator adds every number in your list and reports the total. It is the building block for means, totals, and many later statistics. Empty or non-numeric tokens are ignored.",
    formulas: [{ label: "Sum", latex: "S=\\sum_{i=1}^{n}x_i" }],
    example: "1, 2, 3, 4 → sum = 10.",
  },
  "mode-only": {
    overview:
      "The mode is the value that appears most often in a list. This page returns every mode when several values tie for the highest frequency. It ignores magnitude and only tracks how often each distinct value occurs.",
    formulas: [{ label: "Mode", latex: "\\mathrm{mode}=\\arg\\max_{v}\\#\\{i:x_i=v\\}" }],
    example: "2, 4, 4, 4, 5, 5 → mode = 4.",
  },
  "mean-only": {
    overview:
      "This mean calculator returns only the arithmetic average of a numeric list—sum divided by n. Use it when a homework prompt asks for the mean alone rather than mean, median, and mode together.",
    formulas: [{ label: "Mean", latex: "\\bar{x}=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i" }],
    example: "10, 12, 14 → mean = 12.",
  },
  midhinge: {
    overview:
      "The midhinge is the average of the first and third quartiles, (Q1 + Q3)/2. It is a resistant measure of center that ignores the extreme tails beyond the hinges of a box plot.",
    formulas: [{ label: "Midhinge", latex: "\\mathrm{midhinge}=\\dfrac{Q_1+Q_3}{2}" }],
    example: "For Q1 = 4 and Q3 = 10, midhinge = 7.",
  },
  "iqr-only": {
    overview:
      "The interquartile range (IQR) is Q3 − Q1, the width of the middle 50% of ordered data. It is a robust spread measure that is far less sensitive to outliers than the full range or the standard deviation.",
    formulas: [
      { label: "IQR", latex: "\\mathrm{IQR}=Q_3-Q_1" },
      { label: "Quartiles", latex: "Q_1=P_{25},\\quad Q_3=P_{75}" },
    ],
    example: "Q1 = 3, Q3 = 9 → IQR = 6.",
  },
  quartile: {
    overview:
      "Quartiles split ordered data into four roughly equal parts: Q1 (25th percentile), Q2/median (50th), and Q3 (75th). This page also reports min, max, and the IQR so you can sketch a five-number summary.",
    formulas: [
      { label: "Quartiles", latex: "Q_1=P_{25},\\ Q_2=P_{50},\\ Q_3=P_{75}" },
      { label: "IQR", latex: "\\mathrm{IQR}=Q_3-Q_1" },
    ],
  },
  percentile: {
    overview:
      "A percentile is a value below which a given percentage of the sorted sample falls. Enter your data and a percentile p between 0 and 100 to estimate that quantile, plus related quartile and IQR context when shown.",
    formulas: [
      {
        label: "Empirical quantile (linear)",
        latex: "x_{(p)}=x_{(k)}+d\\bigl(x_{(k+1)}-x_{(k)}\\bigr)",
      },
      { label: "IQR", latex: "\\mathrm{IQR}=Q_3-Q_1" },
    ],
    tips: ["State the quantile method when you publish results—software can differ slightly."],
  },
  "variance-only": {
    overview:
      "Variance is the average squared distance from the mean. Choose Sample (divide by n−1) or Population (divide by n). The standard deviation is the square root of the variance and shares the data’s units.",
    formulas: [
      {
        label: "Sample variance",
        latex: "s^{2}=\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})^{2}",
      },
      {
        label: "Population variance",
        latex: "\\sigma^{2}=\\dfrac{1}{N}\\sum(x_i-\\mu)^{2}",
      },
    ],
  },
  "stddev-only": {
    overview:
      "Standard deviation measures typical distance from the mean. Select Sample (n−1) or Population (n) to match your design. Report SD with the same units as the data; variance uses squared units.",
    formulas: [
      { label: "Sample SD", latex: "s=\\sqrt{\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})^{2}}" },
      { label: "Population SD", latex: "\\sigma=\\sqrt{\\dfrac{1}{N}\\sum(x_i-\\mu)^{2}}" },
    ],
  },
  "range-var-sd": {
    overview:
      "This spread calculator reports the range (max − min), variance, and standard deviation for one numeric list. Use sample or population formulas when the form offers that choice.",
    formulas: [
      { label: "Range", latex: "R=x_{(n)}-x_{(1)}" },
      { label: "Sample SD", latex: "s=\\sqrt{\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})^{2}}" },
    ],
  },
  cv: {
    overview:
      "The coefficient of variation expresses the standard deviation as a percentage of the absolute mean, CV = s/|x̄|. It lets you compare relative spread across series with different units or scales.",
    formulas: [{ label: "CV", latex: "\\mathrm{CV}=\\dfrac{s}{|\\bar{x}|}" }],
    tips: ["CV is undefined or unstable when the mean is near zero."],
  },
  mad: {
    overview:
      "Mean absolute deviation is the average of |xᵢ − x̄|. It measures spread in the original units without squaring, so large outliers influence it less aggressively than variance.",
    formulas: [{ label: "MAD (mean)", latex: "\\mathrm{MAD}=\\dfrac{1}{n}\\sum|x_i-\\bar{x}|" }],
  },
  medad: {
    overview:
      "Median absolute deviation is the median of |xᵢ − median(x)|. It is a highly robust scale estimate used in outlier rules and resistant descriptive summaries.",
    formulas: [
      {
        label: "MAD (median)",
        latex: "\\mathrm{MAD}=\\mathrm{median}_i\\bigl(|x_i-\\tilde{x}|\\bigr)",
      },
    ],
  },
  geomean: {
    overview:
      "The geometric mean is the nth root of the product of n positive numbers. It is the right average for multiplicative growth rates, returns, and ratios—not for data that can be zero or negative.",
    formulas: [
      { label: "Geometric mean", latex: "G=\\biggl(\\prod_{i=1}^{n}x_i\\biggr)^{1/n}" },
      { label: "Log form", latex: "\\ln G=\\dfrac{1}{n}\\sum\\ln x_i" },
    ],
    example: "2, 8, 32 → G = (2·8·32)^{1/3} = 8.",
    tips: ["All values must be positive."],
  },
  harmean: {
    overview:
      "The harmonic mean is n divided by the sum of reciprocals. It is the correct average for rates and speeds when the amounts in the denominator (time, distance) are equal.",
    formulas: [{ label: "Harmonic mean", latex: "H=\\dfrac{n}{\\sum_{i=1}^{n}(1/x_i)}" }],
    example: "Speeds 40 and 60 over equal distances → H = 2/(1/40+1/60) = 48.",
    tips: ["Values must be nonzero; typically positive rates."],
  },
  skewness: {
    overview:
      "Skewness measures asymmetry of a numeric sample. Positive skew means a longer right tail; negative skew a longer left tail. Near zero suggests approximate symmetry around the mean.",
    formulas: [
      {
        label: "Sample skewness (moment)",
        latex: "g_1=\\dfrac{\\tfrac{1}{n}\\sum(x_i-\\bar{x})^{3}}{s^{3}}",
      },
    ],
    example: "A long right tail of large values pulls skewness above 0.",
    tips: ["Do not reuse mean/median/mode examples—skewness is about shape, not just center."],
  },
  kurtosis: {
    overview:
      "Kurtosis describes tailedness relative to a normal distribution. Excess kurtosis near 0 matches normal tails; positive excess means heavier tails or sharper peak; negative means lighter tails.",
    formulas: [
      {
        label: "Excess kurtosis",
        latex: "g_2=\\dfrac{\\tfrac{1}{n}\\sum(x_i-\\bar{x})^{4}}{s^{4}}-3",
      },
    ],
    tips: ["Report whether you show raw or excess kurtosis—software differs."],
  },
  covariance: {
    overview:
      "Covariance measures how two paired variables move together. Positive covariance means they tend to rise together; the units are the product of the two variable units. Correlation rescales covariance to [−1, 1].",
    formulas: [
      {
        label: "Sample covariance",
        latex: "s_{xy}=\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})(y_i-\\bar{y})",
      },
    ],
  },
  "partial-corr": {
    overview:
      "Partial correlation is the Pearson correlation between two variables after linearly removing the effect of one or more control variables. It answers whether x and y still associate once z is held fixed.",
    formulas: [
      {
        label: "Partial r (one control)",
        latex: "r_{xy\\cdot z}=\\dfrac{r_{xy}-r_{xz}r_{yz}}{\\sqrt{(1-r_{xz}^{2})(1-r_{yz}^{2})}}",
      },
    ],
  },
  "freq-table": {
    overview:
      "A frequency table lists each distinct value (or bin) with its count and relative frequency. Paste a list of categories or numbers to see how mass is distributed before modeling.",
    formulas: [
      { label: "Relative frequency", latex: "f_i=\\dfrac{n_i}{n}" },
    ],
    example: "Values A,A,B,C,A → A:3 (60%), B:1 (20%), C:1 (20%).",
  },
  contingency: {
    overview:
      "A contingency table cross-tabulates two categorical variables into cell counts. Row and column totals support later χ² tests of association or homogeneity.",
    formulas: [
      { label: "Expected cell (independence)", latex: "E_{ij}=\\dfrac{R_i C_j}{N}" },
    ],
  },
  cronbach: {
    overview:
      "Cronbach’s alpha estimates internal consistency reliability of a multi-item scale: how closely items that should measure the same construct hang together. Values nearer 1 indicate higher consistency; very high alpha can also mean redundant items.",
    formulas: [
      {
        label: "Cronbach α",
        latex: "\\alpha=\\dfrac{k}{k-1}\\left(1-\\dfrac{\\sum\\sigma_{i}^{2}}{\\sigma_{t}^{2}}\\right)",
      },
    ],
    example: "For k items, compare item variances to total-score variance.",
    tips: ["This is not Fleiss’ κ—alpha is about item consistency, not multi-rater agreement."],
  },
  irr: {
    overview:
      "Interrater reliability on this page estimates agreement among raters (Cohen’s κ approximation for categorical ratings). κ near 0 is chance-level agreement; higher values indicate stronger consensus beyond chance.",
    formulas: [
      {
        label: "Cohen’s κ",
        latex: "\\kappa=\\dfrac{p_o-p_e}{1-p_e}",
      },
    ],
    tips: ["For many raters on many subjects, prefer Fleiss’ κ on its dedicated page."],
  },
  likert: {
    overview:
      "Likert-scale analysis summarizes ordinal rating items (e.g. 1–5) with means, medians, and frequency profiles. Treat means carefully—ordinal gaps may not be equal—and report the response scale with every summary.",
    formulas: [
      { label: "Item mean", latex: "\\bar{x}_j=\\dfrac{1}{n}\\sum_{i}x_{ij}" },
    ],
  },
  "response-rate": {
    overview:
      "Survey response rate is completed responses divided by eligible invitations (often ×100%). Completion rate may further restrict to fully finished questionnaires. State the denominator you used.",
    formulas: [
      { label: "Response rate", latex: "\\mathrm{RR}=\\dfrac{\\text{responses}}{\\text{eligible}}\\times 100\\%" },
    ],
  },
  "process-cap": {
    overview:
      "Process capability indices Cp and Cpk compare specification width to process spread. Cp ignores centering; Cpk penalizes drift from the target. Both assume a stable, roughly normal process.",
    formulas: [
      { label: "Cp", latex: "C_p=\\dfrac{\\mathrm{USL}-\\mathrm{LSL}}{6\\sigma}" },
      { label: "Cpk", latex: "C_{pk}=\\min\\!\\left(\\dfrac{\\mathrm{USL}-\\mu}{3\\sigma},\\dfrac{\\mu-\\mathrm{LSL}}{3\\sigma}\\right)" },
    ],
  },
  "percent-error": {
    overview:
      "Percent error compares an experimental value to a theoretical or accepted value: |experimental − theoretical| / |theoretical| × 100%. It is not the same as percent change between two measured values.",
    formulas: [
      {
        label: "Percent error",
        latex: "\\%\\mathrm{error}=\\dfrac{|x_{\\mathrm{exp}}-x_{\\mathrm{true}}|}{|x_{\\mathrm{true}}|}\\times 100\\%",
      },
    ],
  },
  "odds-prob": {
    overview:
      "Odds of a:b convert to probability a/(a+b). This page turns win odds into a chance between 0 and 1 (and a percent). Probability p corresponds to odds p:(1−p).",
    formulas: [
      { label: "Odds → probability", latex: "p=\\dfrac{a}{a+b}" },
      { label: "Probability → odds", latex: "\\mathrm{odds}=\\dfrac{p}{1-p}" },
    ],
  },
  "vote-percent": {
    overview:
      "Vote percentage divides each candidate’s or option’s count by the total votes cast (×100%). Enter the raw counts; the page returns each share of the whole.",
    formulas: [
      { label: "Share", latex: "\\%=\\dfrac{n_i}{\\sum n_j}\\times 100\\%" },
    ],
  },

  // —— Hypothesis / ANOVA (honest, tool-specific) ——
  "one-way-anova": {
    overview:
      "One-way ANOVA tests whether three or more independent group means differ under a common-variance normal model. It partitions total sum of squares into between-group and within-group components and forms an F ratio.",
    formulas: [
      { label: "F statistic", latex: "F=\\dfrac{\\mathrm{MS}_{\\mathrm{between}}}{\\mathrm{MS}_{\\mathrm{within}}}" },
      { label: "df", latex: "\\mathrm{df}_1=k-1,\\quad \\mathrm{df}_2=N-k" },
    ],
  },
  anova: {
    overview:
      "One-way ANOVA compares k ≥ 3 group means with a shared variance assumption. Significant F means at least one mean differs; follow with a planned post-hoc if needed.",
    formulas: [
      { label: "F statistic", latex: "F=\\dfrac{\\mathrm{MS}_{\\mathrm{between}}}{\\mathrm{MS}_{\\mathrm{within}}}" },
    ],
  },
  "welch-anova": {
    overview:
      "Welch ANOVA compares k group means without assuming equal variances. It adjusts the F statistic and denominator degrees of freedom when group spreads differ.",
    formulas: [
      {
        label: "Welch weights",
        latex: "w_j=n_j/s_j^{2},\\quad \\bar{x}'=\\sum w_j\\bar{x}_j/\\sum w_j",
      },
    ],
    tips: ["Prefer Welch when Levene/Bartlett suggests unequal variances."],
  },
  "two-way-anova": {
    overview:
      "Two-way ANOVA models two factors and their interaction on a continuous outcome using Type II sums of squares. Paste y, FactorA, and FactorB rows to read main-effect and interaction F statistics.",
    formulas: [
      {
        label: "Two-factor model",
        latex: "y_{ijk}=\\mu+\\alpha_i+\\beta_j+(\\alpha\\beta)_{ij}+\\varepsilon_{ijk}",
      },
    ],
  },
  "three-way-anova": {
    overview:
      "Three-way ANOVA extends the factorial model to three factors and their interactions. Confirm the method notes on this page before citing interaction tests.",
    formulas: [
      {
        label: "Three-factor sketch",
        latex: "y=\\mu+A+B+C+AB+AC+BC+ABC+\\varepsilon",
      },
    ],
  },
  "rm-anova": {
    overview:
      "Repeated-measures ANOVA tests within-subject factor levels on the same units. It accounts for dependence across repeated observations with a within-subjects error term.",
    formulas: [
      {
        label: "Within-subjects F (sketch)",
        latex: "F=\\dfrac{\\mathrm{MS}_{\\mathrm{effect}}}{\\mathrm{MS}_{\\mathrm{error(effect)}}}",
      },
    ],
  },
  ancova: {
    overview:
      "ANCOVA adjusts group comparisons for a continuous covariate. Paste outcome, group, and covariate to estimate factor effects after linear control for the covariate.",
    formulas: [
      { label: "ANCOVA model", latex: "y_{ij}=\\mu+\\tau_i+\\beta(x_{ij}-\\bar{x})+\\varepsilon_{ij}" },
    ],
  },
  manova: {
    overview:
      "MANOVA compares group mean vectors across several outcomes jointly. It uses multivariate statistics (e.g. Wilks’ Λ). Univariate ANOVA on one outcome is not a substitute when outcomes are correlated.",
    formulas: [
      { label: "Wilks’ Λ (sketch)", latex: "\\Lambda=\\dfrac{|E|}{|H+E|}" },
    ],
  },
  tukey: {
    overview:
      "Tukey’s HSD is a post-hoc pairwise comparison procedure after ANOVA that controls family-wise error for all pairwise mean differences under equal variance and balanced designs.",
    formulas: [
      {
        label: "Tukey statistic",
        latex: "q=\\dfrac{|\\bar{y}_i-\\bar{y}_j|}{\\sqrt{\\mathrm{MS}_E/n}}",
      },
    ],
  },
  scheffe: {
    overview:
      "Scheffé’s method is a conservative post-hoc / contrast procedure that controls family-wise error for all possible contrasts, not only pairwise ones. It is wider than Tukey for simple pairs.",
    formulas: [
      {
        label: "Scheffé critical value",
        latex: "S=\\sqrt{(k-1)F_{\\alpha;k-1,N-k}}",
      },
    ],
  },
  dunnett: {
    overview:
      "Dunnett’s test compares each treatment mean to a single control mean with multiplicity control. Use it when one group is a designated control rather than comparing every pair.",
    formulas: [
      {
        label: "Dunnett (sketch)",
        latex: "t_d=\\dfrac{\\bar{y}_i-\\bar{y}_{\\mathrm{ctrl}}}{\\sqrt{\\mathrm{MS}_E(1/n_i+1/n_c)}}",
      },
    ],
  },
  "games-howell": {
    overview:
      "Games–Howell is a pairwise post-hoc for unequal variances and unequal n, using Welch-type standard errors and studentized-range critical values.",
    formulas: [
      {
        label: "Games–Howell SE",
        latex: "\\mathrm{SE}_{ij}=\\sqrt{s_i^{2}/n_i+s_j^{2}/n_j}",
      },
    ],
  },
  kruskal: {
    overview:
      "Kruskal–Wallis is a nonparametric rank test for k ≥ 2 independent groups. It asks whether stochastic rankings differ without assuming normality.",
    formulas: [
      {
        label: "H statistic",
        latex: "H=\\dfrac{12}{N(N+1)}\\sum_j\\dfrac{R_j^{2}}{n_j}-3(N+1)",
      },
    ],
  },
  friedman: {
    overview:
      "The Friedman test is a nonparametric repeated-measures alternative to one-way RM-ANOVA. It ranks treatments within each block/subject and tests whether treatment rank sums differ.",
    formulas: [
      {
        label: "Friedman χ²",
        latex: "\\chi^{2}_F=\\dfrac{12}{nk(k+1)}\\sum_j R_j^{2}-3n(k+1)",
      },
    ],
    tips: ["Not the same as Kruskal–Wallis—Friedman needs matched blocks."],
  },
  dunn: {
    overview:
      "Dunn’s test provides pairwise post-hoc comparisons after Kruskal–Wallis using rank sums and a normal approximation, usually with a multiplicity adjustment.",
    formulas: [
      {
        label: "Dunn z (sketch)",
        latex: "z=\\dfrac{\\bar{R}_i-\\bar{R}_j}{\\sqrt{\\dfrac{N(N+1)}{12}(\\frac{1}{n_i}+\\frac{1}{n_j})}}",
      },
    ],
  },
  wilcoxon: {
    overview:
      "Wilcoxon signed-rank tests whether paired differences are symmetric about zero (or a hypothesized median difference). It is the nonparametric paired alternative to the paired t-test.",
    formulas: [
      { label: "Signed-rank statistic", latex: "W^{+}=\\sum_{d_i>0}\\mathrm{rank}|d_i|" },
    ],
  },
  "chi-gof": {
    overview:
      "χ² goodness-of-fit compares observed category counts to expected counts under a hypothesized distribution. Large Σ(O−E)²/E relative to df suggests lack of fit.",
    formulas: [
      { label: "Pearson GOF", latex: "\\chi^{2}=\\sum\\dfrac{(O-E)^{2}}{E}" },
      { label: "df", latex: "\\mathrm{df}=k-1-\\#\\text{estimated parameters}" },
    ],
  },
  "chi-ind": {
    overview:
      "χ² test of independence asks whether two categorical factors in a contingency table associate. Expected counts use row×column/N under independence.",
    formulas: [
      { label: "Pearson χ²", latex: "\\chi^{2}=\\sum\\dfrac{(O-E)^{2}}{E}" },
      { label: "df", latex: "\\mathrm{df}=(r-1)(c-1)" },
    ],
  },
  fisher: {
    overview:
      "Fisher’s exact test evaluates association in a 2×2 table by conditioning on the margins and using the hypergeometric distribution. Prefer it when expected counts are small and χ² approximations are unreliable.",
    formulas: [
      {
        label: "Hypergeometric probability",
        latex: "P=\\dfrac{\\binom{a+b}{a}\\binom{c+d}{c}}{\\binom{n}{a+c}}",
      },
    ],
    tips: ["Not Pearson χ²—exact enumeration of tables with fixed margins."],
  },
  mcnemar: {
    overview:
      "McNemar’s test compares paired binary outcomes (e.g. before/after yes/no) using discordant pairs only. It is not a standard unpaired χ² on a 2×2 layout.",
    formulas: [
      {
        label: "McNemar (no continuity)",
        latex: "\\chi^{2}=\\dfrac{(b-c)^{2}}{b+c}",
      },
    ],
  },
  "one-prop-z": {
    overview:
      "The one-proportion z-test compares a sample proportion p̂ to a hypothesized p₀ using a normal approximation with SE √(p₀(1−p₀)/n).",
    formulas: [
      {
        label: "z statistic",
        latex: "z=\\dfrac{\\hat{p}-p_0}{\\sqrt{p_0(1-p_0)/n}}",
      },
    ],
  },
  "two-prop-z": {
    overview:
      "The two-proportion z-test compares two independent sample proportions. Under H₀: p₁ = p₂ a pooled proportion often forms the standard error.",
    formulas: [
      {
        label: "z (pooled)",
        latex: "z=\\dfrac{\\hat{p}_1-\\hat{p}_2}{\\sqrt{\\hat{p}(1-\\hat{p})(1/n_1+1/n_2)}}",
      },
    ],
  },
  "binomial-test": {
    overview:
      "An exact binomial test uses the binomial PMF to assess a binary proportion against p₀. Some runners may show a normal/z approximation—prefer the exact p-value when n is small or p₀ is near 0 or 1.",
    formulas: [
      {
        label: "Exact binomial tail",
        latex: "P(X\\ge k)=\\sum_{i=k}^{n}\\binom{n}{i}p_0^{i}(1-p_0)^{n-i}",
      },
    ],
  },
  levene: {
    overview:
      "Brown–Forsythe (Levene) tests equality of variances across groups using absolute deviations from group medians, making it more robust to non-normality than Bartlett’s test.",
    formulas: [
      {
        label: "Levene W (sketch)",
        latex: "W=\\dfrac{(N-k)\\sum n_j(\\bar{z}_j-\\bar{z})^{2}}{(k-1)\\sum\\sum(z_{ij}-\\bar{z}_j)^{2}}",
      },
    ],
    tips: ["Do not confuse with Bartlett—Levene is the robust default in many packages."],
  },
  fmax: {
    overview:
      "Hartley’s Fmax compares the largest group variance to the smallest as a quick equal-variance screen under normality. It is sensitive to non-normal tails.",
    formulas: [{ label: "Fmax", latex: "F_{\\max}=s^{2}_{\\max}/s^{2}_{\\min}" }],
  },
  normality: {
    overview:
      "This normality diagnostic reports Jarque–Bera (and related) statistics from sample skewness and kurtosis. It is a screen for departures from normality—not proof that data are normal if the test fails to reject.",
    formulas: [
      {
        label: "Jarque–Bera",
        latex: "\\mathrm{JB}=\\dfrac{n}{6}\\left(S^{2}+\\dfrac{(K-3)^{2}}{4}\\right)",
      },
    ],
    tips: ["Not a normal PDF/CDF calculator—open Normal Distribution for Φ(z)."],
  },
  outliers: {
    overview:
      "Outlier detection on this page applies Grubbs’ test (and related flags) to find a single extreme value in an otherwise normal sample. Always plot the data—tests can miss structured anomalies.",
    formulas: [
      {
        label: "Grubbs G",
        latex: "G=\\dfrac{\\max_i|x_i-\\bar{x}|}{s}",
      },
    ],
  },
  permutation: {
    overview:
      "A permutation test reshuffles group labels (or signs) to build a null distribution for a mean difference without relying on normal theory. Report how many shuffles you used.",
    formulas: [
      {
        label: "Permutation p",
        latex: "p\\approx\\dfrac{\\#\\{|T^{*}|\\ge|T_{\\mathrm{obs}}|\\}}{B}",
      },
    ],
  },
  pvalue: {
    overview:
      "This p-value calculator converts a test statistic (z, t, F, or χ²) and degrees of freedom into a tail probability under the named null distribution. It does not run a data test by itself—enter the statistic you already computed.",
    formulas: [
      { label: "Two-sided normal", latex: "p=2\\bigl(1-\\Phi(|z|)\\bigr)" },
      { label: "t tail", latex: "p=2\\bigl(1-F_{t,\\nu}(|t|)\\bigr)" },
    ],
    tips: ["Choose the distribution that matches your test—do not default to t when you have a z."],
  },
  critical: {
    overview:
      "Critical values are cutoffs from a reference distribution (z, t, F, χ²) at a chosen α and sidedness. Compare your test statistic to the critical value, or use a p-value—both encode the same null distribution.",
    formulas: [
      { label: "Two-sided z", latex: "z_{1-\\alpha/2}" },
      { label: "t critical", latex: "t_{1-\\alpha/2,\\nu}" },
    ],
    tips: ["For χ² and F, clarify upper-tail vs equal-tail conventions."],
  },
  "effect-size": {
    overview:
      "Effect-size tools report standardized magnitudes such as Cohen’s d or Hedges’ g so you can describe practical importance beyond p-values. Sign and pooling choices must match your design (one-sample, paired, or two-sample).",
    formulas: [
      {
        label: "Cohen’s d (two-sample)",
        latex: "d=\\dfrac{\\bar{x}_1-\\bar{x}_2}{s_p}",
      },
      {
        label: "Hedges’ g",
        latex: "g=d\\times\\left(1-\\dfrac{3}{4(n_1+n_2)-9}\\right)",
      },
    ],
  },
  "std-error": {
    overview:
      "The standard error of the mean is s/√n (or σ/√n). It measures how precisely the sample mean estimates the population mean and appears inside confidence intervals and many test statistics.",
    formulas: [
      { label: "SE of mean", latex: "\\mathrm{SE}=\\dfrac{s}{\\sqrt{n}}" },
    ],
  },
  "two-sample-z": {
    overview:
      "The two-sample z-test compares two means when both population SDs are known. When SDs are estimated from the samples, use the two-sample t-test (Welch or pooled) instead.",
    formulas: [
      {
        label: "z statistic",
        latex: "z=\\dfrac{\\bar{x}_1-\\bar{x}_2}{\\sqrt{\\sigma_1^{2}/n_1+\\sigma_2^{2}/n_2}}",
      },
    ],
  },
  "flow-chart": {
    overview:
      "The statistical test selector walks through design questions (paired vs independent, number of groups, outcome type) and suggests candidate tests. It is a decision aid—not a substitute for checking assumptions on your data.",
    formulas: [],
    tips: ["Follow the recommended calculator link after you finish the guide."],
  },

  // —— Probability distributions ——
  "basic-prob": {
    overview:
      "Basic probability tools compute unions, intersections, and conditionals from event probabilities. Bayes’ theorem is a separate page—use this one for P(A∪B), P(A∩B), and P(A|B) identities.",
    formulas: [
      { label: "Addition", latex: "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)" },
      { label: "Conditional", latex: "P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}" },
    ],
  },
  "dist-normal": {
    overview:
      "Evaluates PDF, CDF, and quantiles of a Normal(μ, σ²) random variable. Enter mean and positive SD, then an x or a probability.",
    formulas: [
      {
        label: "PDF",
        latex: "f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^{2}}{2\\sigma^{2}}\\right)",
      },
    ],
  },
  "dist-t": {
    overview:
      "Student’s t distribution calculator returns PDF, CDF, and quantiles for t with ν degrees of freedom. Use it for t-based intervals and tests when σ is estimated.",
    formulas: [
      {
        label: "t PDF (sketch)",
        latex: "f(t)\\propto\\left(1+\\dfrac{t^{2}}{\\nu}\\right)^{-(\\nu+1)/2}",
      },
    ],
    tips: ["Not the normal calculator—t has heavier tails for finite ν."],
  },
  "dist-chi": {
    overview:
      "Chi-square distribution tools evaluate PDF/CDF/quantiles for χ² with ν degrees of freedom—used for variance tests and many categorical goodness-of-fit references.",
    formulas: [
      {
        label: "χ² PDF (sketch)",
        latex: "f(x)\\propto x^{\\nu/2-1}e^{-x/2},\\quad x>0",
      },
    ],
  },
  "dist-f": {
    overview:
      "The F distribution calculator evaluates PDF, CDF, and quantiles for F(d₁, d₂)—the reference law for many variance-ratio and ANOVA statistics.",
    formulas: [
      {
        label: "F ratio",
        latex: "F=\\dfrac{S_1^{2}/\\sigma_1^{2}}{S_2^{2}/\\sigma_2^{2}}\\sim F_{d_1,d_2}\\text{ under H}_0",
      },
    ],
  },
  "dist-binom": {
    overview:
      "Binomial distribution: number of successes in n independent Bernoulli trials with success probability p. Returns PMF and CDF for chosen k.",
    formulas: [
      { label: "PMF", latex: "P(X=k)=\\binom{n}{k}p^{k}(1-p)^{n-k}" },
    ],
  },
  "dist-pois": {
    overview:
      "Poisson distribution models rare-event counts with mean rate λ. Mean equals variance under the Poisson model.",
    formulas: [
      { label: "PMF", latex: "P(X=k)=e^{-\\lambda}\\lambda^{k}/k!" },
    ],
  },
  "dist-geom": {
    overview:
      "Geometric distribution: trials until (or failures before) the first success in independent Bernoulli trials with success probability p. Confirm whether your textbook counts the successful trial.",
    formulas: [
      { label: "P(X=k) (trials until success)", latex: "P(X=k)=(1-p)^{k-1}p" },
    ],
  },
  "dist-nbinom": {
    overview:
      "Negative binomial distribution: trials until r successes (or related failure-count forms). It generalizes the geometric and allows overdispersion relative to Poisson for count data.",
    formulas: [
      {
        label: "Trials until r successes",
        latex: "P(X=k)=\\binom{k-1}{r-1}p^{r}(1-p)^{k-r}",
      },
    ],
  },
  "dist-hyper": {
    overview:
      "Hypergeometric distribution: draws without replacement from a finite population with K successes in N items. Used for exact 2×2 table probabilities and quality-control sampling.",
    formulas: [
      {
        label: "PMF",
        latex: "P(X=k)=\\dfrac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}",
      },
    ],
  },
  "dist-expo": {
    overview:
      "Exponential distribution models waiting times with constant hazard λ. Memoryless: remaining wait does not depend on time already waited.",
    formulas: [
      { label: "PDF", latex: "f(x)=\\lambda e^{-\\lambda x},\\quad x\\ge 0" },
      { label: "Mean", latex: "E[X]=1/\\lambda" },
    ],
  },
  "dist-gamma": {
    overview:
      "Gamma distribution is a flexible positive continuous family (shape α, rate β or scale θ). It includes the exponential (α=1) and relates to sums of exponential waits.",
    formulas: [
      {
        label: "PDF (shape-rate)",
        latex: "f(x)=\\dfrac{\\beta^{\\alpha}}{\\Gamma(\\alpha)}x^{\\alpha-1}e^{-\\beta x}",
      },
    ],
  },
  "dist-unif": {
    overview:
      "Continuous uniform distribution on [a, b] gives equal density 1/(b−a) between the endpoints. Quantiles are linear in the probability.",
    formulas: [
      { label: "PDF", latex: "f(x)=\\dfrac{1}{b-a},\\quad a\\le x\\le b" },
      { label: "Mean", latex: "E[X]=(a+b)/2" },
    ],
  },
  "dist-beta": {
    overview:
      "Beta distribution on (0,1) with shapes α, β is a flexible model for proportions and a conjugate prior for binomial p.",
    formulas: [
      {
        label: "PDF",
        latex: "f(x)=\\dfrac{\\Gamma(\\alpha+\\beta)}{\\Gamma(\\alpha)\\Gamma(\\beta)}x^{\\alpha-1}(1-x)^{\\beta-1}",
      },
    ],
  },

  // —— CI / regression ——
  "ci-mean": {
    overview:
      "A confidence interval for a mean uses z (σ known) or t (σ estimated) critical values times the standard error. Interpret long-run coverage—not the probability the parameter sits in one realized interval.",
    formulas: [
      { label: "t interval", latex: "\\bar{x}\\pm t_{1-\\alpha/2,n-1}\\,s/\\sqrt{n}" },
    ],
  },
  "ci-prop": {
    overview:
      "Confidence intervals for a binomial proportion include Wald and preferred Wilson/Agresti–Coull forms when p̂ is near 0 or 1.",
    formulas: [
      {
        label: "Wald",
        latex: "\\hat{p}\\pm z_{1-\\alpha/2}\\sqrt{\\hat{p}(1-\\hat{p})/n}",
      },
    ],
  },
  "ci-diff-means": {
    overview:
      "A CI for the difference of two means uses a pooled or Welch standard error and the matching critical value. State which SE you used.",
    formulas: [
      {
        label: "Welch-style SE",
        latex: "\\mathrm{SE}=\\sqrt{s_1^{2}/n_1+s_2^{2}/n_2}",
      },
    ],
  },
  "ci-diff-props": {
    overview:
      "A CI for p₁ − p₂ uses the two sample proportions and an unpooled SE for the difference (Wald) or a better method when counts are small.",
    formulas: [
      {
        label: "Wald SE",
        latex: "\\mathrm{SE}=\\sqrt{\\hat{p}_1(1-\\hat{p}_1)/n_1+\\hat{p}_2(1-\\hat{p}_2)/n_2}",
      },
    ],
  },
  "ci-variance": {
    overview:
      "A confidence interval for a normal variance uses the χ² distribution with n−1 df: (n−1)s² sits between χ² lower and upper critical values.",
    formulas: [
      {
        label: "Variance CI",
        latex: "\\dfrac{(n-1)s^{2}}{\\chi^{2}_{1-\\alpha/2}}\\le\\sigma^{2}\\le\\dfrac{(n-1)s^{2}}{\\chi^{2}_{\\alpha/2}}",
      },
    ],
    tips: ["Not a mean CI—critical values come from χ², not t."],
  },
  "poly-reg": {
    overview:
      "Polynomial regression extends linear regression with powers of x (x², x³, …). The default runner fits a quadratic trend and reports β coefficients and residual diagnostics.",
    formulas: [
      {
        label: "Degree-2 model",
        latex: "y=\\beta_0+\\beta_1 x+\\beta_2 x^{2}+\\varepsilon",
      },
    ],
  },
  "simple-interest": {
    overview:
      "Simple interest grows linearly: I = Prt with principal P, annual rate r, and time t in years. It does not compound—interest is not added to principal within the period.",
    formulas: [
      { label: "Simple interest", latex: "I=Prt" },
      { label: "Amount", latex: "A=P+I=P(1+rt)" },
    ],
    tips: ["Do not use compound-interest formulas on this page."],
  },
  compound: {
    overview:
      "Compound interest adds interest to principal each period: A = P(1+r/n)^{nt}. Compare with simple interest when compounding frequency matters.",
    formulas: [
      { label: "Compound amount", latex: "A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}" },
    ],
  },
  "compound-interest": {
    overview:
      "Compound interest credits interest on prior interest each compounding period. Enter principal, annual rate, years, and compounds per year.",
    formulas: [
      { label: "Compound amount", latex: "A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}" },
    ],
  },

  // —— Math / misc frequently empty ——
  "abs-value": {
    overview:
      "Absolute value |x| is the nonnegative distance of x from zero on the number line. For real x it equals x when x ≥ 0 and −x when x < 0.",
    formulas: [
      {
        label: "Absolute value",
        latex: "|x|=\\begin{cases}x & x\\ge 0\\\\ -x & x<0\\end{cases}",
      },
    ],
    example: "|−7| = 7; |4.2| = 4.2.",
  },
  "abs-diff": {
    overview:
      "Absolute difference |A − B| is the nonnegative distance between two numbers. Order does not matter: |A − B| = |B − A|.",
    formulas: [{ label: "Absolute difference", latex: "|A-B|" }],
    example: "|12 − 5| = 7; |3 − 10| = 7.",
  },
  "cube-root": {
    overview:
      "The cube root ∛x is the unique real number y such that y³ = x. Unlike square roots, cube roots are defined for negative x as well.",
    formulas: [{ label: "Cube root", latex: "y=\\sqrt[3]{x}\\iff y^{3}=x" }],
    example: "∛8 = 2; ∛(−27) = −3.",
  },
  foil: {
    overview:
      "FOIL expands the product of two binomials (ax+b)(cx+d) into First, Outer, Inner, Last terms, then combines like terms.",
    formulas: [
      {
        label: "FOIL",
        latex: "(ax+b)(cx+d)=ac\\,x^{2}+(ad+bc)x+bd",
      },
    ],
    example: "(2x+3)(x+4) = 2x² + 11x + 12.",
  },
  "dist-exp": {
    overview:
      "Exponential distribution models waiting times with constant hazard λ. Use rate λ > 0; mean wait is 1/λ.",
    formulas: [
      { label: "PDF", latex: "f(x)=\\lambda e^{-\\lambda x},\\quad x\\ge 0" },
      { label: "CDF", latex: "F(x)=1-e^{-\\lambda x}" },
    ],
  },
  "dist-weibull": {
    overview:
      "Weibull distribution is a flexible lifetime model with shape k and scale λ. Shape k < 1 means decreasing hazard; k > 1 increasing hazard.",
    formulas: [
      {
        label: "PDF",
        latex: "f(x)=\\dfrac{k}{\\lambda}\\left(\\dfrac{x}{\\lambda}\\right)^{k-1}e^{-(x/\\lambda)^{k}}",
      },
    ],
  },
  "dist-lognorm": {
    overview:
      "Log-normal: if ln X ~ Normal(μ, σ²) then X is log-normal. Used for positive skewed quantities such as income or particle sizes.",
    formulas: [
      {
        label: "PDF",
        latex: "f(x)=\\dfrac{1}{x\\sigma\\sqrt{2\\pi}}\\exp\\!-\\dfrac{(\\ln x-\\mu)^{2}}{2\\sigma^{2}}",
      },
    ],
  },
  "dist-logistic": {
    overview:
      "Logistic distribution resembles a normal bell but with heavier tails; used in logistic regression latent-variable stories and growth curves.",
    formulas: [
      {
        label: "PDF",
        latex: "f(x)=\\dfrac{e^{-(x-\\mu)/s}}{s\\bigl(1+e^{-(x-\\mu)/s}\\bigr)^{2}}",
      },
    ],
  },
  "dist-invnorm": {
    overview:
      "Inverse normal (quantile) finds x such that Φ((x−μ)/σ) = p for a chosen probability p. Enter μ, σ, and the left-tail probability.",
    formulas: [
      { label: "Quantile", latex: "x=\\mu+\\sigma\\,\\Phi^{-1}(p)" },
    ],
  },
  "expected-value": {
    overview:
      "Expected value is the probability-weighted average of a random variable. For a discrete list of outcomes and probabilities, E[X] = Σ xᵢ pᵢ.",
    formulas: [
      { label: "Discrete EV", latex: "E[X]=\\sum_i x_i p_i" },
    ],
  },
  moe: {
    overview:
      "Margin of error is the half-width of a confidence interval, often z·SE or t·SE. It answers how far the estimate may sit from the parameter at the stated confidence.",
    formulas: [
      { label: "MOE (z)", latex: "E=z_{1-\\alpha/2}\\cdot\\mathrm{SE}" },
    ],
  },
  "ci-sd": {
    overview:
      "A confidence interval for a standard deviation (or variance) under normality uses χ² critical values with n−1 degrees of freedom.",
    formulas: [
      {
        label: "SD CI",
        latex: "\\sqrt{\\dfrac{(n-1)s^{2}}{\\chi^{2}_{U}}}\\le\\sigma\\le\\sqrt{\\dfrac{(n-1)s^{2}}{\\chi^{2}_{L}}}",
      },
    ],
  },
  "ci-corr": {
    overview:
      "A confidence interval for a Pearson correlation often uses Fisher’s z transform, then back-transforms the endpoints to the r scale.",
    formulas: [
      {
        label: "Fisher z",
        latex: "z=\\tfrac{1}{2}\\ln\\dfrac{1+r}{1-r}",
      },
    ],
  },
  "hartley-fmax": {
    overview:
      "Hartley’s Fmax compares the largest group variance to the smallest as a quick equal-variance screen under normality.",
    formulas: [{ label: "Fmax", latex: "F_{\\max}=s^{2}_{\\max}/s^{2}_{\\min}" }],
  },
  "bayes-rule": {
    overview:
      "Bayes’ rule updates a prior probability with likelihood evidence to obtain a posterior. Enter prior and likelihood terms carefully—P(D) must cover the partition you intend.",
    formulas: [
      {
        label: "Bayes",
        latex: "P(H\\mid D)=\\dfrac{P(D\\mid H)P(H)}{P(D)}",
      },
    ],
  },
  "process-cap-nonnormal": {
    overview:
      "Non-normal process capability adjusts Cp/Cpk-style indices when data are skewed, often via percentile or transformation methods. Read which method this page applies before citing Cpk.",
    formulas: [
      {
        label: "Percentile Cp sketch",
        latex: "C_p\\approx\\dfrac{\\mathrm{USL}-\\mathrm{LSL}}{P_{0.99865}-P_{0.00135}}",
      },
    ],
  },
  rng: {
    overview:
      "A random number generator draws values from a chosen range for sampling demos and classroom exercises. Browser draws are fine for casual use—not cryptographic secrets.",
    formulas: [
      { label: "Uniform integer draw", latex: "X\\sim U\\{a,a+1,\\ldots,b\\}" },
    ],
    tips: ["Re-click to draw a new independent value."],
  },
  "percent-change": {
    overview:
      "Percent change compares a new value to an old value: (new − old)/|old| × 100%. Positive means an increase; negative a decrease. It is not the same as percent difference (which uses the average magnitude).",
    formulas: [
      {
        label: "Percent change",
        latex: "\\%\\Delta=\\dfrac{x_{\\mathrm{new}}-x_{\\mathrm{old}}}{|x_{\\mathrm{old}}|}\\times 100\\%",
      },
    ],
    example: "Old 80, new 100 → (100−80)/80 × 100% = 25% increase.",
  },

  pythagorean: {
    overview:
      "The Pythagorean theorem relates sides of a right triangle: a² + b² = c² with c the hypotenuse. Enter any two sides to solve for the third positive length.",
    formulas: [
      { label: "Pythagoras", latex: "a^{2}+b^{2}=c^{2}" },
      { label: "Hypotenuse", latex: "c=\\sqrt{a^{2}+b^{2}}" },
    ],
  },
  "right-triangle": {
    overview:
      "Right-triangle solvers use Pythagoras and basic trig to find missing sides or acute angles when enough parts are known.",
    formulas: [
      { label: "Pythagoras", latex: "a^{2}+b^{2}=c^{2}" },
      { label: "Sine", latex: "\\sin\\theta=\\mathrm{opposite}/\\mathrm{hypotenuse}" },
    ],
  },
  quadratic: {
    overview:
      "The quadratic formula solves ax² + bx + c = 0. The discriminant b² − 4ac tells you whether there are two real roots, one repeated root, or a complex conjugate pair.",
    formulas: [
      {
        label: "Quadratic formula",
        latex: "x=\\dfrac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}",
      },
    ],
  },
  force: {
    overview:
      "Newton’s second law: net force equals mass times acceleration, F = ma. Keep SI units (kg, m/s² → N) unless the form labels another system.",
    formulas: [{ label: "Force", latex: "F=ma" }],
  },
  "ideal-gas": {
    overview:
      "Ideal-gas law PV = nRT relates pressure, volume, amount, and temperature for an ideal gas. Use absolute temperature (K) and a gas constant R matching your pressure–volume units.",
    formulas: [{ label: "Ideal gas", latex: "PV=nRT" }],
    tips: ["Temperature must be absolute—do not enter °C without converting."],
  },
  "molar-mass": {
    overview:
      "Molecular weight (molar mass) sums atomic weights × stoichiometric counts in a chemical formula, including multipliers outside parentheses such as Ca(OH)₂.",
    formulas: [
      {
        label: "Molar mass",
        latex: "M=\\sum_i n_i A_i",
        note: "nᵢ = atom count, Aᵢ = atomic weight",
      },
    ],
    example: "H₂O → 2×1.008 + 16.00 ≈ 18.02 g/mol.",
  },
  percentage: {
    overview:
      "Percentage calculators turn parts and wholes into percents, or solve for a missing part/whole. Percent change is a different page—use the tool that matches your question.",
    formulas: [
      { label: "Percent of", latex: "\\%=\\dfrac{\\mathrm{part}}{\\mathrm{whole}}\\times 100" },
    ],
  },
  tip: {
    overview:
      "A tip calculator multiplies a bill by a tip rate and can split the total among people. It is ordinary percent-of arithmetic on money amounts.",
    formulas: [
      { label: "Tip", latex: "\\mathrm{tip}=\\mathrm{bill}\\times r" },
      { label: "Per person", latex: "(\\mathrm{bill}+\\mathrm{tip})/n" },
    ],
  },
  discount: {
    overview:
      "Discount percent reduces a list price: sale = list × (1 − d). Enter list price and discount rate to see savings and the final price.",
    formulas: [
      { label: "Sale price", latex: "P_{\\mathrm{sale}}=P_{\\mathrm{list}}(1-d)" },
    ],
  },
  markup: {
    overview:
      "Markup adds a percent of cost to get a selling price: price = cost × (1 + m). Margin on selling price is a different definition—read the labels.",
    formulas: [
      { label: "Markup price", latex: "P=\\mathrm{cost}\\,(1+m)" },
    ],
  },
  roi: {
    overview:
      "Return on investment compares gain to cost: ROI = (gain − cost)/cost, often shown as a percent. Sign indicates profit vs loss relative to the stake.",
    formulas: [
      { label: "ROI", latex: "\\mathrm{ROI}=\\dfrac{\\mathrm{gain}-\\mathrm{cost}}{\\mathrm{cost}}" },
    ],
  },
  "percent-of": {
    overview:
      "Percent-of solves part = percent × whole / 100 (and rearrangements). It is not percent change between two values.",
    formulas: [
      { label: "Part", latex: "\\mathrm{part}=\\dfrac{\\mathrm{percent}}{100}\\times\\mathrm{whole}" },
    ],
  },
  loan: {
    overview:
      "Amortizing loan payment uses the standard annuity formula for principal P, periodic rate i, and n payments. Educational estimate only—not a lender quote.",
    formulas: [
      {
        label: "Payment",
        latex: "\\mathrm{PMT}=P\\dfrac{i(1+i)^{n}}{(1+i)^{n}-1}",
      },
    ],
  },
  "loan-payment": {
    overview:
      "Computes the fixed periodic payment on a fully amortizing loan from principal, annual rate, and term.",
    formulas: [
      {
        label: "Payment",
        latex: "\\mathrm{PMT}=P\\dfrac{i(1+i)^{n}}{(1+i)^{n}-1}",
      },
    ],
  },
  amortization: {
    overview:
      "Amortization schedules split each payment into interest and principal so the balance reaches zero at term end under the stated rate.",
    formulas: [
      {
        label: "Payment",
        latex: "\\mathrm{PMT}=P\\dfrac{i(1+i)^{n}}{(1+i)^{n}-1}",
      },
    ],
  },
  mortgage: {
    overview:
      "Mortgage payment calculators apply the amortizing loan formula to home-loan principals, rates, and terms. Taxes and insurance are usually separate.",
    formulas: [
      {
        label: "Payment",
        latex: "\\mathrm{PMT}=P\\dfrac{i(1+i)^{n}}{(1+i)^{n}-1}",
      },
    ],
  },
  cluster: {
    overview:
      "Clustering groups observations by similarity. k-means partitions into k spherical clusters; hierarchical methods build a tree of merges/splits. Read which algorithm this page actually runs.",
    formulas: [
      {
        label: "k-means objective",
        latex: "\\min_{C}\\sum_{k=1}^{K}\\sum_{x\\in C_k}\\|x-\\mu_k\\|^{2}",
      },
    ],
  },
  gravel: {
    overview:
      "A gravel calculator converts coverage length, width, and depth into cubic yards (and optional tons). Depth in inches is converted to feet before L × W × depth; divide cubic feet by 27 for cubic yards.",
    formulas: [
      {
        label: "Cubic yards",
        latex: "V_{\\mathrm{yd}^{3}}=\\dfrac{L\\cdot W\\cdot (d_{\\mathrm{in}}/12)}{27}",
      },
    ],
    example: "12 ft × 20 ft × 4 in → 80 ft³ ≈ 2.96 yd³.",
  },
  mulch: {
    overview:
      "A mulch calculator estimates cubic yards of bark or chips for a bed from length, width, and shallow depth (often 2–4 in). Bag counts follow from converting yards to cubic feet.",
    formulas: [
      {
        label: "Cubic yards",
        latex: "V_{\\mathrm{yd}^{3}}=\\dfrac{L\\cdot W\\cdot (d_{\\mathrm{in}}/12)}{27}",
      },
    ],
    example: "10 ft × 8 ft × 3 in → 20 ft³ ≈ 0.74 yd³.",
  },
  topsoil: {
    overview:
      "A topsoil calculator estimates cubic yards of soil for a rectangular area and fill depth. Use it for garden beds and lawn repair orders before delivery.",
    formulas: [
      {
        label: "Cubic yards",
        latex: "V_{\\mathrm{yd}^{3}}=\\dfrac{L\\cdot W\\cdot (d_{\\mathrm{in}}/12)}{27}",
      },
    ],
    example: "15 ft × 10 ft × 6 in → 75 ft³ ≈ 2.78 yd³.",
  },
  "geo-rectangle": {
    overview:
      "Rectangle tools compute area, perimeter, and diagonal from length and width. Keep both sides in the same unit; area is square units and the diagonal uses Pythagoras.",
    formulas: [
      { label: "Area", latex: "A=\\ell\\cdot w" },
      { label: "Perimeter", latex: "P=2(\\ell+w)" },
      { label: "Diagonal", latex: "d=\\sqrt{\\ell^{2}+w^{2}}" },
    ],
    example: "ℓ = 5, w = 12 → A = 60, P = 34, d = 13.",
  },
  circle: {
    overview:
      "This circle calculator returns area πr² and circumference 2πr from the radius (or diameter) you enter. Confirm radius vs diameter on the field label before trusting the result.",
    formulas: [
      { label: "Area", latex: "A=\\pi r^{2}" },
      { label: "Circumference", latex: "C=2\\pi r" },
    ],
    example: "r = 5 → A = 25π ≈ 78.54; C = 10π ≈ 31.42.",
  },
  sphere: {
    overview:
      "This sphere calculator returns volume (4/3)πr³ and surface area 4πr² from radius r. Enter radius in one length unit; volume is cubic and area is square in that unit.",
    formulas: [
      { label: "Volume", latex: "V=\\dfrac{4}{3}\\pi r^{3}" },
      { label: "Surface area", latex: "A=4\\pi r^{2}" },
    ],
    example: "r = 3 → V = 36π ≈ 113.1; A = 36π ≈ 113.1.",
  },

  cube: {
    overview:
      "The cube calculator evaluates x³ for a real number x—useful for volumes of cubes, cubic polynomials, and quick powers without a scientific keypad.",
    whenToUse: "Use when you need x cubed (volume of a cube with side x, or a cubic term).",
    formulas: [{ label: "Cube", latex: "x^{3}" }],
    example: "x = 4 → 4³ = 64.",
  },
  factorial: {
    overview:
      "The factorial calculator returns n! = 1×2×…×n for a non-negative integer n. Factorials count permutations and appear in combinations, series, and discrete probability.",
    whenToUse: "Use when you need n! for counting or probability formulas.",
    formulas: [{ label: "Factorial", latex: "n! = \\prod_{k=1}^{n} k" }],
    example: "n = 5 → 5! = 120.",
  },
  multifactorial: {
    overview:
      "Multifactorial extends factorial with larger steps: n!! skips every other integer, n!!! every third, and so on. Enter n and the multifactorial order to evaluate the product.",
    whenToUse: "Use for double/triple factorials in special functions or combinatorics texts.",
    formulas: [{ label: "Double factorial (odd n)", latex: "n!! = n(n-2)\\cdots 1" }],
    example: "7!! = 7×5×3×1 = 105.",
  },
  "cubic-yards": {
    overview:
      "Cubic yards converts a rectangular length × width × depth into yd³ (dividing cubic feet by 27). Use it for soil, mulch, concrete, and aggregate orders sold by the yard.",
    whenToUse: "Use when a supplier quotes cubic yards and you measured feet or inches.",
    formulas: [
      {
        label: "Cubic yards from feet",
        latex: "V_{\\mathrm{yd}^{3}}=\\dfrac{L_{\\mathrm{ft}}\\cdot W_{\\mathrm{ft}}\\cdot D_{\\mathrm{ft}}}{27}",
      },
    ],
    example: "10 ft × 8 ft × 0.5 ft = 40 ft³ → 40/27 ≈ 1.48 yd³.",
  },
  "stratified-n": {
    overview:
      "Sample size with finite population correction starts from the usual infinite-population n₀ for a proportion (or mean), then shrinks it when the sample is a large fraction of population N.",
    whenToUse: "Use when sampling without replacement from a known finite population N.",
    formulas: [
      {
        label: "Infinite-population n₀ (proportion)",
        latex: "n_0=\\dfrac{z_{1-\\alpha/2}^{2}\\,p(1-p)}{E^{2}}",
      },
      {
        label: "Finite population correction",
        latex: "n'=\\dfrac{n_0}{1+(n_0-1)/N}",
      },
    ],
    example: "p=0.5, E=0.05, 95% → n₀≈384; with N=2000, n′≈323.",
  },
  "hierarchical-cluster": {
    overview:
      "Hierarchical cluster analysis builds clusters bottom-up with agglomerative single-linkage: nearest neighbors merge until k groups remain. Paste one observation per row as a numeric matrix.",
    whenToUse: "Use for small multivariate samples when you want a dendrogram-style partition into k clusters.",
    formulas: [
      {
        label: "Single-linkage distance",
        latex: "d(A,B)=\\min_{i\\in A,\\,j\\in B}\\|x_i-x_j\\|",
      },
    ],
    example: "Six 2-D points with k=2 typically split the tight near-origin cluster from the far (5–11) group.",
  },

  "temp-convert": {
    overview:
      "Temperature conversion maps Celsius, Fahrenheit, kelvin, and Rankine with the correct affine formulas (scale plus offset)—not a pure multiply.",
    whenToUse: "Use for weather, cooking, or lab temperatures across unit systems.",
    formulas: [
      { label: "C→F", latex: "F=\\tfrac{9}{5}C+32" },
      { label: "C→K", latex: "K=C+273.15" },
    ],
    example: "25 °C → 77 °F; 25 °C → 298.15 K.",
  },
  "length-convert": {
    overview:
      "Length conversion scales meters, kilometers, centimeters, millimeters, miles, yards, feet, and inches with exact SI/imperial factors.",
    whenToUse: "Use when switching between metric and imperial lengths.",
    formulas: [{ label: "Meters to feet", latex: "1\\,\\mathrm{m}=3.28084\\,\\mathrm{ft}" }],
    example: "2 m → 6.5617 ft; 12 in → 30.48 cm.",
  },
  "weight-convert": {
    overview:
      "Weight (mass) conversion scales kilograms, grams, milligrams, pounds, ounces, and tons with standard SI/avoirdupois factors.",
    whenToUse: "Use for recipes, shipping weights, or lab masses across unit systems.",
    formulas: [{ label: "kg→lb", latex: "1\\,\\mathrm{kg}=2.20462\\,\\mathrm{lb}" }],
    example: "5 kg → 11.023 lb.",
  },
  "area-convert": {
    overview:
      "Area conversion scales square meters, square feet, acres, hectares, and related units for land, flooring, and maps.",
    whenToUse: "Use when a plot is listed in acres but you work in ft² or m².",
    formulas: [{ label: "Acre→ft²", latex: "1\\,\\mathrm{acre}=43560\\,\\mathrm{ft}^{2}" }],
    example: "0.5 acre → 21,780 ft².",
  },
  "volume-convert": {
    overview:
      "Volume conversion scales liters, gallons, cups, cubic feet, and related capacity units for cooking, fuel, and tanks.",
    whenToUse: "Use when a recipe or tank volume is labeled in a different capacity unit.",
    formulas: [{ label: "L→US gal", latex: "1\\,\\mathrm{L}=0.264172\\,\\mathrm{gal}" }],
    example: "10 L → ≈ 2.64 US gal.",
  },
  "speed-convert": {
    overview:
      "Speed conversion scales mph, km/h, m/s, knots, and ft/s for travel, sports, and wind reports.",
    whenToUse: "Use when a speed is quoted in one unit and you need another.",
    formulas: [{ label: "mph→km/h", latex: "1\\,\\mathrm{mph}=1.60934\\,\\mathrm{km/h}" }],
    example: "60 mph → 96.56 km/h.",
  },
  "time-unit-convert": {
    overview:
      "Time-unit conversion scales seconds, minutes, hours, days, and weeks for durations and schedules.",
    whenToUse: "Use when converting a duration between common time units.",
    formulas: [{ label: "Hours→seconds", latex: "1\\,\\mathrm{h}=3600\\,\\mathrm{s}" }],
    example: "2.5 h → 9000 s.",
  },
  "storage-convert": {
    overview:
      "Computer storage conversion uses binary powers (1 KB = 1024 B, …) among B, KB, MB, GB, TB, and PB for disks and files.",
    whenToUse: "Use for file sizes and drive capacity in binary units.",
    formulas: [{ label: "MiB", latex: "1\\,\\mathrm{MiB}=1024^{2}\\,\\mathrm{B}" }],
    example: "1 GB (1024³ B) → 1024 MB.",
  },
  "cm-in": {
    overview:
      "Centimeters to inches (and feet) converts metric length into imperial using 1 in = 2.54 cm.",
    whenToUse: "Use when a metric measurement must be shown in inches or feet.",
    formulas: [{ label: "cm→in", latex: "\\mathrm{in}=\\mathrm{cm}/2.54" }],
    example: "30 cm → 11.81 in ≈ 0.984 ft.",
  },
  "in-cm": {
    overview:
      "Inches to centimeters (and millimeters) converts imperial length into metric using 1 in = 2.54 cm.",
    whenToUse: "Use when an inch measurement must be shown in cm or mm.",
    formulas: [{ label: "in→cm", latex: "\\mathrm{cm}=2.54\\cdot\\mathrm{in}" }],
    example: "12 in → 30.48 cm = 304.8 mm.",
  },
  "ft-m": {
    overview:
      "Feet to meters (and centimeters) converts imperial length into SI using 1 ft = 0.3048 m.",
    whenToUse: "Use when a height or length in feet must be reported in meters.",
    formulas: [{ label: "ft→m", latex: "\\mathrm{m}=0.3048\\cdot\\mathrm{ft}" }],
    example: "6 ft → 1.8288 m.",
  },
  "lb-kg": {
    overview:
      "Pounds to kilograms converts avoirdupois weight into SI mass using 1 lb ≈ 0.453592 kg.",
    whenToUse: "Use when a body or shipping weight in pounds must be shown in kilograms.",
    formulas: [{ label: "lb→kg", latex: "\\mathrm{kg}=0.453592\\cdot\\mathrm{lb}" }],
    example: "150 lb → 68.04 kg.",
  },
  "kg-lb": {
    overview:
      "This converter changes kilograms to pounds using the exact definition 1 lb = 0.45359237 kg, so 1 kg ≈ 2.20462 lb. For a quick mental check, double the kilograms and add 10%: 70 kg is about 140 + 14 = 154 lb.",
    whenToUse: "Use when a metric mass must be shown in pounds.",
    formulas: [{ label: "kg→lb", latex: "\\mathrm{lb}=2.20462\\cdot\\mathrm{kg}" }],
    example: "70 kg → 154.32 lb.",
  },
  "sqft-acre": {
    overview:
      "Square feet to acres (and m²) converts land or floor area using 1 acre = 43,560 ft².",
    whenToUse: "Use when a parcel is measured in ft² but listed in acres.",
    formulas: [{ label: "ft²→acre", latex: "\\mathrm{acre}=\\mathrm{ft}^{2}/43560" }],
    example: "21,780 ft² → 0.5 acre.",
  },
  "acre-sqft": {
    overview:
      "Acres to square feet converts land area using 1 acre = 43,560 ft² for plats and coverage estimates.",
    whenToUse: "Use when an acreage figure must be expanded to square feet.",
    formulas: [{ label: "acre→ft²", latex: "\\mathrm{ft}^{2}=43560\\cdot\\mathrm{acre}" }],
    example: "2 acres → 87,120 ft².",
  },
  "angle-convert": {
    overview:
      "Angle conversion maps degrees and radians with π rad = 180°, for trig, navigation, and calculus inputs.",
    whenToUse: "Use when a calculator or formula expects the other angular unit.",
    formulas: [{ label: "deg→rad", latex: "\\mathrm{rad}=\\mathrm{deg}\\cdot\\pi/180" }],
    example: "180° → π rad; π/2 rad → 90°.",
  },
};
