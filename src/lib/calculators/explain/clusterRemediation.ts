import type { CalculatorGuideContent } from "./types";

type SlugGuide = Partial<CalculatorGuideContent> & {
  metaDescription?: string;
  lead?: string;
  references?: { title: string; url?: string }[];
};

function chartGuide(
  name: string,
  concept: string,
  when: string,
  example: string,
  formula?: { label: string; latex: string; note?: string },
): Partial<CalculatorGuideContent> {
  return {
    overview: concept,
    whenToUse: when,
    howTo: [
      "Paste numeric values (commas, spaces, or new lines).",
      "Click Calculate to draw the chart and read the numeric summary.",
      "Use Sample data when you want a quick demo series.",
    ],
    formulas: formula ? [formula] : [],
    example,
    tips: [
      `Download PNG/SVG from the chart panel when you need a ${name} for notes.`,
      "Non-numeric tokens are skipped in the frequency summary.",
    ],
    interpretation: [
      "Match the drawn geometry to the numbers you pasted.",
      "Read n and the summary rows alongside the figure.",
    ],
  };
}

/** Per-engine guides for the content-audit fail / thin clusters. */
export const clusterEngineGuides: Record<string, Partial<CalculatorGuideContent>> = {
  // —— Charts ——
  "chart-bar": chartGuide(
    "bar chart",
    "A bar chart compares categorical frequencies or magnitudes with rectangular bars of equal width.",
    "Use for discrete categories when length encodes count or total.",
    "Defect codes A:12 B:7 C:3 read clearly as bars ranked by count.",
  ),
  "chart-hist": chartGuide(
    "histogram",
    "A histogram bins a continuous sample into intervals and plots counts or densities to show shape, skew, and gaps.",
    "Use for continuous measurements when binning is acceptable.",
    "30 reaction times with a right skew show a long upper bin tail and a concentration of values in the lowest bins.",
  ),
  "chart-scatter": {
    overview:
      "A scatter plot maps paired (x, y) points to show association, clusters, and outliers. This page draws the cloud and reports n, means, and Pearson r.",
    whenToUse: "Use for two continuous variables when relationship shape matters.",
    howTo: [
      "Paste paired x,y rows (one pair per line).",
      "Calculate to draw the scatter and read n, means, and r.",
      "Look for curvature or leverage points before trusting r alone.",
    ],
    formulas: [{ label: "Pearson r (summary)", latex: "r=\\dfrac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum (x_i-\\bar{x})^{2}\\sum (y_i-\\bar{y})^{2}}}" }],
    example: "Height vs weight for 25 adults: positive r with a few leverage points in the upper-right.",
    tips: ["r measures linear association only—read the cloud, not just the number."],
  },
  "chart-bell": {
    overview:
      "The bell-curve generator draws a normal density from mean μ and SD σ and marks ±1σ/±2σ bands for teaching. Enter μ and σ—this tool does not estimate them from a pasted sample.",
    whenToUse: "Use for illustrating N(μ,σ²) regions in class or reports.",
    howTo: ["Enter mean μ.", "Enter SD σ > 0.", "Read the ±1σ and ±2σ intervals."],
    formulas: [
      { label: "Normal PDF", latex: "f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^{2}/(2\\sigma^{2})}" },
    ],
    example: "μ=100, σ=15 → ±1σ is [85, 115]; ±2σ is [70, 130] (approximate IQ scaling).",
    tips: ["σ must be positive.", "Open the Normal Distribution calculator for CDF/quantiles."],
  },
  "chart-area": chartGuide(
    "area chart",
    "An area chart fills the region under a line to emphasize magnitude of a series over an ordered axis (time or category order).",
    "Use when cumulative or stacked magnitude over time matters more than precise point markers.",
    "Monthly visits 120, 150, 140, 180: the filled region emphasizes how total activity climbs across the sequence.",
  ),
  "chart-ba": {
    overview:
      "A Bland–Altman plot shows agreement between two measurement methods: plot (y−x) against (x+y)/2 with mean-difference and ±1.96 SD limits of agreement.",
    whenToUse: "Use when comparing a new assay or device to a reference on the same subjects.",
    howTo: [
      "Paste paired x,y rows (method A, method B).",
      "Calculate to draw the Bland–Altman figure and read the numeric summary.",
      "Watch for fan-shaped spread (heteroscedasticity) across the mean axis.",
    ],
    formulas: [
      {
        label: "Mean difference",
        latex: "\\bar{d}=\\dfrac{1}{n}\\sum(y_i-x_i)",
      },
      {
        label: "Limits of agreement (sketch)",
        latex: "\\bar{d}\\pm 1.96\\,s_d",
      },
    ],
    example:
      "BP cuff vs arterial line on 20 patients: mean difference −2 mmHg, s_d = 4 → LoA about −10 to +6 mmHg.",
    tips: [
      "Correlation is not agreement—high r can coexist with large bias.",
      "Prefer LoA plots over a scatter alone when methods should interchange.",
    ],
  },
  "chart-box": chartGuide(
    "box plot",
    "A box plot (box-and-whisker) displays the five-number summary—min, Q1, median, Q3, max—plus optional outliers beyond the fences.",
    "Use to compare spread and center across groups or to spot skewness at a glance.",
    "Scores 62, 68, 70, 71, 74, 90: median near 70–71 with a high whisker at 90 flagging a right-tail value.",
    {
      label: "IQR fence (common)",
      latex: "[Q_1-1.5\\,\\mathrm{IQR},\\; Q_3+1.5\\,\\mathrm{IQR}]",
      note: "Points outside are often plotted as outliers.",
    },
  ),
  "chart-bubble": chartGuide(
    "bubble chart",
    "A bubble chart is a scatter of x vs y with a third variable encoded as point area (bubble size).",
    "Use for three numeric dimensions when overplotting is acceptable and size encodes magnitude.",
    "Countries with GDP (x), life expectancy (y), and population (size) show development clusters with larger bubbles for bigger populations.",
  ),
  "chart-builder": chartGuide(
    "chart builder",
    "The chart builder is a general paste-and-preview workspace for exploring numeric series before picking a specialized chart URL. The live preview is still a generic frequency-bar stand-in until dedicated chart geometry is wired per type.",
    "Use when you want a quick frequency and five-number check before choosing bar, line, or box tools.",
    "Paste 15 lab measurements to confirm n and median before opening a dedicated histogram page.",
  ),
  "chart-ai": chartGuide(
    "chart maker",
    "The chart maker page is a guided entry point for turning pasted numbers into a chart preview—it does not call an external AI model to invent chart types. The preview remains a generic frequency-bar summary until chart-specific renderers are active.",
    "Use for a fast numeric paste → summary → preview loop while learning which chart URL fits the question.",
    "Paste class quiz scores; read median and top frequencies, then open Histogram or Box Plot for a clearer shape view.",
  ),
  "chart-control": chartGuide(
    "control chart",
    "A Shewhart control chart plots a process measure over time with a center line and ±3σ control limits to flag special-cause variation.",
    "Use for ongoing process monitoring when subgroup means or individuals are sampled in time order.",
    "20 daily defect rates around 2% with one spike to 9% would breach an upper control limit on an individuals chart.",
    {
      label: "Individuals UCL/LCL (sketch)",
      latex: "\\bar{x}\\pm 3\\,\\overline{\\mathrm{MR}}/d_2",
    },
  ),
  "chart-density": chartGuide(
    "density plot",
    "A density plot smooths a continuous sample with a kernel so the curve integrates to 1—useful for multimodal shape without arbitrary bins.",
    "Use instead of a histogram when you care about smooth shape comparison across groups.",
    "Bimodal reaction times (peaks near 250 ms and 450 ms) appear as two humps on a KDE curve over the same numeric sample.",
  ),
  "chart-dot": chartGuide(
    "dot plot",
    "A dot plot places one marker per observation (or stacks duplicates) so individual values stay visible—ideal for small n.",
    "Use for classroom or lab sets under ~40 points when a box would hide the raw values.",
    "Seven replicate absorbance readings stacked at 0.42 and 0.43 show clustering the five-number summary alone understates.",
  ),
  "chart-forest": chartGuide(
    "forest plot",
    "A forest plot shows study-level effect estimates with confidence intervals and often a pooled diamond for meta-analysis.",
    "Use when synthesizing multiple studies’ mean differences or odds ratios.",
    "Three trials with mean differences 0.2, 0.5, 0.1 and CIs crossing or not zero illustrate heterogeneity in a forest layout.",
    {
      label: "Fixed-effect weight (inverse-variance)",
      latex: "w_i=1/\\mathrm{SE}_i^{2}",
    },
  ),
  "chart-funnel": chartGuide(
    "funnel chart",
    "A funnel chart shows sequential stage counts (visitors → leads → sales) as narrowing bars to highlight drop-off.",
    "Use for conversion pipelines where order of stages is fixed.",
    "10,000 visits → 800 trials → 120 purchases: narrowing stage widths highlight where the funnel loses the most users.",
  ),
  "chart-heatmap": chartGuide(
    "heat map",
    "A heat map encodes a matrix of intensities as color so row/column patterns (correlation grids, calendar activity) pop visually.",
    "Use for two-way tables of magnitudes where a line chart would be crowded.",
    "A 5×5 correlation matrix with warm cells on the diagonal is the classic heat-map use for spotting block structure.",
  ),
  "chart-line": chartGuide(
    "line chart",
    "A line chart connects ordered observations to emphasize change, slope, and turning points over time or sequence.",
    "Use for time series or ordered categories when continuity matters more than part-to-whole share.",
    "Quarterly revenue 2.1, 2.4, 2.3, 2.8 (millions) shows an upward trend with a dip and recovery in the third quarter.",
  ),
  "chart-lollipop": chartGuide(
    "lollipop chart",
    "A lollipop chart is a minimal bar alternative: a thin stem to a marker, reducing ink while preserving category comparisons.",
    "Use for ranked categories when full bars feel heavy.",
    "Support tickets by team (A 42, B 31, C 18) read cleanly as lollipops ranked by count.",
  ),
  "chart-pareto": chartGuide(
    "Pareto chart",
    "A Pareto chart combines descending bars with a cumulative percentage line to highlight the vital few categories.",
    "Use for defect/type tallies when the 80/20 rule guides prioritization.",
    "Defect codes with counts 40, 25, 10, 5, 3: top two categories often exceed ~70% cumulative—classic Pareto story.",
    {
      label: "Cumulative share",
      latex: "C_k=\\dfrac{\\sum_{i=1}^{k} n_{(i)}}{N}",
    },
  ),
  "chart-pie": chartGuide(
    "pie chart",
    "A pie chart maps part-to-whole shares as angular slices; best with few categories and clear majority/minority structure.",
    "Use sparingly for composition (budget shares, species mix) when categories ≤ ~5.",
    "Market shares 45%, 30%, 25% are readable as a pie; many thin slices favor a bar instead.",
    {
      label: "Slice angle",
      latex: "\\theta_i=360^\\circ\\times p_i",
      note: "pᵢ = category proportion",
    },
  ),
  "chart-qq": {
    overview:
      "A Q–Q (quantile–quantile) plot compares sample quantiles to theoretical quantiles (often normal). Points near the reference line support the distributional assumption; systematic curves suggest skew or heavy tails.",
    whenToUse: "Use before t-tests or ANOVA as a visual normality screen alongside formal tests.",
    howTo: [
      "Paste a numeric sample.",
      "Calculate to plot sample quantiles against theoretical normal quantiles.",
      "Points near the reference line support normality; S-shaped or bent tails suggest skew or heavy tails.",
    ],
    formulas: [
      {
        label: "Plotting position (common)",
        latex: "p_i=\\dfrac{i-a}{n+1-2a}",
        note: "a ≈ 0.375 (Blom) or 0.5; map pᵢ through Φ⁻¹ for normal scores.",
      },
    ],
    example:
      "Heavy-tailed returns bow away from the normal line in the extremes while the center stays near the diagonal.",
    tips: [
      "Q–Q is not a residual-vs-fitted plot—match the theoretical distribution you claim.",
      "Small n makes Q–Q noisy; combine with a histogram/density.",
    ],
  },
  "chart-radar": chartGuide(
    "radar chart",
    "A radar (spider) chart plots multivariate profiles on radial axes—useful for comparing a few entities across shared metrics.",
    "Use for scorecards with 4–8 comparable scales; avoid when scales differ wildly.",
    "Athlete profiles on speed, strength, agility, endurance show shape differences a single bar cannot.",
  ),
  "chart-roc": chartGuide(
    "ROC curve",
    "An ROC curve plots true-positive rate vs false-positive rate across classifier thresholds; AUC summarizes discrimination.",
    "Use for binary classifiers when threshold trade-offs matter.",
    "A strong classifier bows toward the top-left (AUC ≈ 0.9); chance sits on the diagonal (AUC 0.5).",
    {
      label: "TPR / FPR",
      latex: "\\mathrm{TPR}=\\dfrac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FN}},\\quad \\mathrm{FPR}=\\dfrac{\\mathrm{FP}}{\\mathrm{FP}+\\mathrm{TN}}",
    },
  ),
  "chart-sankey": chartGuide(
    "Sankey diagram",
    "A Sankey diagram shows flow quantities between nodes with link thickness proportional to amount—energy balances, user journeys, budget flows.",
    "Use when conservation of flow across stages is the story.",
    "Website paths Home→Pricing→Checkout with drop-offs show thicker links where more users continue and thinner links where they exit.",
  ),
  "chart-slope": {
    overview:
      "A slopegraph connects two time points (or two states) per entity with a line so change and ranking shifts stand out.",
    whenToUse: "Use for before/after comparisons across many labeled units.",
    howTo: [
      "Paste paired before,after values.",
      "Calculate to draw slope lines and read n, means, and change per entity.",
      "Label entities whose slopes cross—rank shifts are the main read.",
    ],
    formulas: [{ label: "Change", latex: "\\Delta_i=y_i-x_i" }],
    example: "State unemployment 2020→2024: falling slopes for most states with a few risers crossing ranks.",
    tips: ["Label entities that cross—rank change is the slopegraph’s job."],
  },
  "chart-stem": chartGuide(
    "stem-and-leaf plot",
    "A stem-and-leaf plot splits digits into stems (leading) and leaves (trailing) so the plot keeps raw values while showing shape.",
    "Use for small-to-moderate samples when you want a histogram-like view without losing the data.",
    "Scores 71, 73, 78, 82, 85 → stem 7 | 1 3 8 and stem 8 | 2 5 preserves every point.",
  ),
  "chart-treemap": chartGuide(
    "tree map",
    "A tree map tiles a rectangle into nested areas proportional to values—good for hierarchical part-to-whole (portfolio sectors, disk usage).",
    "Use when hierarchy depth matters and pie slices would explode.",
    "Budget: Ops 40%, R&D 35%, G&A 25% as nested rectangles sized by each share of the total.",
  ),
  "chart-venn": chartGuide(
    "Venn diagram",
    "A Venn diagram shows set membership and overlaps; circle areas ideally reflect counts but often stay schematic.",
    "Use for two or three sets when intersection size is the question.",
    "Survey: likes tea only 40, coffee only 55, both 30—overlap is the Venn story, not a bar of raw paste.",
  ),
  "chart-violin": chartGuide(
    "violin plot",
    "A violin plot mirrors a kernel density beside a box-style summary so multimodality and spread appear together.",
    "Use when comparing distributions across groups and a box alone would hide modes.",
    "Reaction times with a shoulder at slow responses look bimodal on a violin beside the median and quartiles.",
  ),
  "chart-waterfall": chartGuide(
    "waterfall chart",
    "A waterfall chart stacks signed increments (gains/losses) from a start value to an end total—bridge charts for P&L walks.",
    "Use for reconciling start → end with labeled signed steps.",
    "Start 100, +20 price, −15 volume, −5 cost → end 100 illustrates a classic waterfall bridge.",
  ),

  // —— Survival / causal / design ——
  logrank: {
    overview:
      "The log-rank test compares survival curves across groups under the null of identical hazard functions over time. Paste time, event (0/1), and group; the page returns a multi-group log-rank χ² with df and p.",
    whenToUse: "Use when comparing time-to-event curves across two or more groups with censoring.",
    howTo: [
      "Enter time, event indicator, and group labels as the form requires.",
      "Calculate to read χ², df, and p.",
      "Pair with Kaplan–Meier plots for the shape of the curves.",
    ],
    formulas: [
      {
        label: "Log-rank (sketch)",
        latex: "\\chi^{2}\\approx\\dfrac{(O_1-E_1)^{2}}{\\mathrm{Var}(O_1-E_1)}",
      },
    ],
    example:
      "Two arms with staggered censoring: KM curves separate after month 6; the log-rank χ² pools observed vs expected events at each failure time.",
    tips: [
      "Log-rank is not Cox regression—no covariates in the classic log-rank.",
      "Heavy early censoring reduces power.",
    ],
  },
  cox: {
    overview:
      "Cox proportional-hazards regression models the hazard as h(t|X)=h₀(t)exp(β′X) without specifying the baseline. Paste time, event, and covariate columns to read hazard ratios, approximate standard errors, and model diagnostics on the results panel.",
    whenToUse: "Use when relating time-to-event to covariates under proportional-hazards and right-censoring assumptions.",
    formulas: [
      {
        label: "Partial likelihood (sketch)",
        latex: "L(\\beta)=\\prod_{i:\\delta_i=1}\\dfrac{e^{\\beta'X_i}}{\\sum_{j\\in R(t_i)}e^{\\beta'X_j}}",
      },
    ],
    example:
      "Age and treatment as covariates: a hazard ratio exp(β_tx)=0.72 means ~28% lower hazard on treatment under PH.",
    tips: [
      "Check proportional-hazards (Schoenfeld) before trusting a single HR.",
      "Tied event times need a tie-breaking method (Breslow/Efron).",
    ],
  },
  iv: {
    overview:
      "Instrumental-variables (2SLS) estimation recovers causal effects when a valid instrument Z predicts treatment but affects the outcome only through treatment. Paste the design matrix as labeled and read the IV β with approximate SE.",
    whenToUse: "Use when a valid instrument is already justified and you need a transparent IV point estimate.",
    formulas: [
      {
        label: "First stage",
        latex: "D=\\pi_0+\\pi_1 Z+u",
      },
      {
        label: "IV / Wald (binary)",
        latex: "\\hat{\\beta}=\\dfrac{\\mathrm{Cov}(Y,Z)}{\\mathrm{Cov}(D,Z)}",
      },
    ],
    example:
      "Distance-to-college instrumenting education in a wage equation: weak first stage (tiny π₁) inflates IV variance.",
    tips: [
      "Relevance, exclusion, and independence must hold—IV does not invent instruments.",
      "Report first-stage F; weak instruments bias IV toward OLS.",
    ],
  },
  rdd: {
    overview:
      "Regression discontinuity estimates a local treatment effect at a cutoff where assignment jumps. Paste the running variable and outcome to read the local slope contrast, bandwidth, and approximate standard error shown on the page.",
    whenToUse: "Use when treatment is assigned sharply at a known cutoff and local linearity near c is plausible.",
    formulas: [
      {
        label: "Sharp RDD (sketch)",
        latex: "\\tau=\\lim_{x\\downarrow c}\\mathbb{E}[Y|x]-\\lim_{x\\uparrow c}\\mathbb{E}[Y|x]",
      },
    ],
    example:
      "Scholarship eligibility at GPA 3.00: compare outcomes just above vs below 3.00 within a bandwidth.",
    tips: [
      "Validate no manipulation of the running variable at c.",
      "Bandwidth choice trades bias vs variance.",
    ],
  },
  panel: {
    overview:
      "Fixed- and random-effects models exploit panel (longitudinal) structure: FE differences out time-invariant confounders; RE assumes uncorrelated unit effects. This page reports a within (FE) slope with approximate SE on the pasted panel matrix.",
    whenToUse: "Use for a quick educational FE slope on a small panel matrix before fitting a full panel model in a stats package.",
    formulas: [
      {
        label: "Two-way FE sketch",
        latex: "y_{it}=\\alpha_i+\\gamma_t+\\beta'X_{it}+\\varepsilon_{it}",
      },
    ],
    example:
      "Firm–year employment with firm FE absorbs permanent firm size differences before estimating a training effect.",
    tips: [
      "Hausman-type contrasts help choose FE vs RE under exogeneity assumptions.",
      "Cluster SE by unit when serial correlation is present.",
    ],
  },
  "factorial-design": {
    overview:
      "A 2^k factorial design planner reports full-factorial and half-fraction run counts for k two-level factors. It plans n_runs—it does not export a coded design matrix with generators.",
    whenToUse: "Use when planning screening experiments with binary factor levels and you need run counts.",
    howTo: [
      "Enter the number of factors k (and fraction parameter if shown).",
      "Read full 2^k and fractional run counts.",
      "Build the coded matrix in your DOE tool from those counts.",
    ],
    formulas: [
      {
        label: "Full factorial runs",
        latex: "n_{\\mathrm{runs}}=2^{k}",
      },
      {
        label: "Fractional",
        latex: "n_{\\mathrm{runs}}=2^{k-p}",
      },
    ],
    example: "k=4 full factorial → 16 runs; a 2^(4−1) fraction → 8 runs with a chosen generator.",
    tips: [
      "Resolve alias structure before claiming main-effect clarity in fractions.",
      "Add center points if curvature checks matter.",
    ],
  },
  crossover: {
    overview:
      "A 2×2 crossover analyzes subjects who receive both treatments in sequence (AB/BA), estimating treatment effects while accounting for period and optional carryover. Paste the design matrix as labeled to read treatment, period, and carryover contrasts with ANOVA-style F statistics.",
    whenToUse: "Use for within-subject treatment comparisons when washout limits carryover and period effects can be modeled.",
    formulas: [
      {
        label: "Crossover model (sketch)",
        latex: "y_{ijk}=\\mu+\\pi_j+\\tau_{d(i,j)}+\\lambda_{d(i,j-1)}+s_i+\\varepsilon",
      },
    ],
    example:
      "AB/BA on blood pressure drug vs placebo: washout reduces carryover; period effects are separated from treatment.",
    tips: [
      "Washout length must match residual drug/effect time.",
      "Missing period-2 data breaks the within-subject contrast.",
    ],
  },
  "odds-convert": {
    overview:
      "Betting-odds conversion turns decimal, fractional, or American odds into implied probability (and back). The calculator is arithmetic on the odds string you enter—it does not fetch live bookmaker prices or remove overround across a market.",
    whenToUse: "Use when you already have odds and need implied probability or another odds format.",
    howTo: [
      "Enter odds in the format the field expects (decimal, fractional, or American).",
      "Read implied probability.",
      "Compare formats only after converting through probability.",
    ],
    formulas: [
      { label: "Decimal → probability", latex: "p=1/d" },
      { label: "American (+) → probability", latex: "p=100/(A+100)" },
      { label: "American (−) → probability", latex: "p=|A|/(|A|+100)" },
    ],
    example: "Decimal 2.50 → p = 0.40 (40%). American +150 → p = 100/250 = 0.40.",
    tips: [
      "Bookmaker margins make Σ implied probabilities > 1 across outcomes.",
      "This page does not recommend bets—educational conversion only.",
    ],
  },
  vintage: {
    overview:
      "Vintage (cohort) analysis tracks credit or subscription performance by origination cohort over months-on-book—delinquency, loss, or retention curves. This educational runner summarizes a pasted design matrix; it is not a full bureau-grade vintage engine with product-specific roll rates.",
    whenToUse: "Use for teaching cohort alignment and months-on-book comparisons on clean demo matrices.",
    howTo: [
      "Paste a cohort × MOB table as the form labels require.",
      "Align denominators (accounts vs balances) before comparing curves.",
      "Read the summary metrics the engine actually prints.",
    ],
    formulas: [
      {
        label: "Cohort rate (sketch)",
        latex: "r_{c,t}=\\dfrac{\\mathrm{bad}_{c,t}}{\\mathrm{denom}_{c,t}}",
      },
    ],
    example:
      "2019-Q1 originations at MOB 12 show 2.1% 60+ DQ vs 2020-Q1 at 2.8%—only comparable if underwriting and balance definitions match.",
    tips: [
      "Never compare vintages with mismatched observation windows.",
      "Policy changes mid-cohort break clean vintage reads.",
    ],
  },
  "molar-mass": {
    overview:
      "Molecular weight (molar mass) from a chemical formula sums each element’s atomic weight times its atom count, including nested parentheses such as Ca(OH)₂ → Ca + 2×(O+H).",
    whenToUse: "Use for stoichiometry, solution prep, and converting between grams and moles.",
    howTo: [
      "Enter a formula with element symbols and optional parentheses/multipliers.",
      "Calculate molar mass in g/mol.",
      "Divide sample grams by M to get moles when needed.",
    ],
    formulas: [
      {
        label: "Molar mass",
        latex: "M=\\sum_i n_i A_i",
        note: "nᵢ atom count, Aᵢ atomic weight (g/mol)",
      },
    ],
    example: "H₂O → 2×1.008 + 15.999 ≈ 18.015 g/mol. Ca(OH)₂ → 40.078 + 2×(15.999+1.008) ≈ 74.09 g/mol.",
    tips: [
      "Case-sensitive symbols: CO (carbon monoxide) ≠ Co (cobalt).",
      "Hydrates like CuSO₄·5H₂O need the water of crystallization counted.",
    ],
  },
  "point-biserial": {
    overview:
      "Point-biserial correlation is Pearson’s r between a continuous variable and a dichotomous 0/1 variable—equivalent to a rescaled difference of group means. Paste paired binary,continuous rows; if the engine rejects unlabeled single lists, encode the group as 0/1 explicitly.",
    whenToUse: "Use for pass/fail vs score, treatment vs control indicators with a continuous outcome.",
    howTo: [
      "Paste rows as 0/1, continuous (or the labeled pair format on the form).",
      "Calculate r_pb and n.",
      "Interpret sign as which binary level has the higher mean.",
    ],
    formulas: [
      {
        label: "Point-biserial",
        latex: "r_{pb}=\\dfrac{\\bar{Y}_1-\\bar{Y}_0}{s_Y}\\sqrt{\\dfrac{n_1 n_0}{n(n-1)}}",
      },
    ],
    example: "Exam scores with pass=1/fail=0: r_pb = 0.48 means passers score higher on average; r_pb² shares variance explained like Pearson.",
    tips: [
      "Requires a true dichotomy—not a cut continuous variable without care.",
      "Unequal group sizes shrink the maximum possible |r_pb|.",
    ],
  },
  "mann-whitney": {
    overview:
      "The Mann–Whitney U (Wilcoxon rank-sum) test compares two independent samples on ranks without assuming normality. It asks whether one group tends to produce larger values than the other (stochastic dominance), not specifically a mean difference.",
    whenToUse: "Use for skewed or ordinal outcomes with two unpaired groups.",
    howTo: [
      "Paste group A and group B as labeled on the form.",
      "Set α and the alternative if shown.",
      "Read U (or W), p-value, and effect size if printed.",
    ],
    formulas: [
      {
        label: "U statistic",
        latex: "U=n_1 n_2+\\dfrac{n_1(n_1+1)}{2}-R_1",
      },
    ],
    example:
      "Reaction times A: 210,230,250 vs B: 260,280,300 → ranks favor slower B; significant U rejects equal distributions at usual α.",
    tips: [
      "Not a paired test—use Wilcoxon signed-rank for matched pairs.",
      "Ties need a tie correction in the null variance.",
    ],
  },
  "sample-size": {
    overview:
      "Sample-size and power planning solves for n given a target margin of error, detectable effect, α, and power (or reports power for a fixed n). This page covers mean/proportion planning formulas shown on the form—not every specialty design (cluster, survival) unless labeled.",
    whenToUse: "Use before data collection when you can state α, power, and a plausible effect or SD.",
    howTo: [
      "Choose mean vs proportion mode if offered.",
      "Enter α, power (or 1−β), effect size or margin, and SD/p as labeled.",
      "Round n up and add attrition if the study will lose participants.",
    ],
    formulas: [
      {
        label: "Mean (two-sided, approx.)",
        latex: "n\\approx\\dfrac{(z_{1-\\alpha/2}+z_{1-\\beta})^{2}\\sigma^{2}}{\\delta^{2}}",
      },
      {
        label: "Proportion (approx.)",
        latex: "n\\approx\\dfrac{z_{1-\\alpha/2}^{2}p(1-p)}{E^{2}}",
      },
    ],
    example:
      "Detect δ = 0.5 SD at 80% power, two-sided α = 0.05 → n per group ≈ 63 for a two-sample z approximation (t plans add a few).",
    tips: [
      "Underestimating σ underpowers the study.",
      "Pilot data beat guesswork for SD and baseline p.",
    ],
  },
  "dist-hyper": {
    overview:
      "The hypergeometric distribution models the number of successes in n draws without replacement from a finite population of size N with K success states. Unlike the binomial, each draw changes the remaining composition.",
    whenToUse: "Use for audits, card draws, or lotto-style sampling from a known finite urn.",
    howTo: [
      "Enter N (population), K (success states in the population), n (draws), and x (successes in the sample) as labeled.",
      "Request PMF P(X=x) or a tail as the form allows.",
    ],
    formulas: [
      {
        label: "PMF",
        latex: "P(X=x)=\\dfrac{\\binom{K}{x}\\binom{N-K}{n-x}}{\\binom{N}{n}}",
      },
    ],
    example: "N=50 items, K=5 defectives, draw n=10: P(X=0)=C(45,10)/C(50,10) ≈ chance of a clean sample.",
    tips: [
      "When N is huge relative to n, binomial with p=K/N approximates hypergeometric.",
      "Support is max(0,n−(N−K)) … min(n,K).",
    ],
  },
  "flow-chart": {
    overview:
      "The statistical test selector is a decision aid: it walks paired vs independent design, outcome type, and group count to recommend candidate tests (t, ANOVA, χ², rank tests). It does not run those tests itself or replace judgment about assumptions and study goals.",
    whenToUse: "Use when choosing a first-line test family before opening the matching calculator.",
    howTo: [
      "Answer the design prompts in order.",
      "Note the suggested test name.",
      "Open that calculator and verify assumptions (normality, equal variance, expected counts).",
    ],
    formulas: [
      {
        label: "Selection heuristic",
        latex: "(\\mathrm{design},\\,\\mathrm{outcome},\\,k)\\mapsto \\mathrm{candidate\\ test}",
        note: "Not a test statistic—routing only.",
      },
    ],
    example:
      "Two independent groups, continuous skewed outcome → Mann–Whitney suggestion; then confirm with plots before reporting.",
    tips: [
      "Multiple testing and clustering are out of scope of a simple flow chart.",
      "Causal questions need design, not only a test name.",
    ],
    interpretation: [
      "Treat suggestions as candidates, not mandates.",
      "Always cross-check with the dedicated tool’s assumptions.",
    ],
  },
  "two-sample-t": {
    overview:
      "The two-sample (independent) t-test compares means of two groups with a t reference distribution. Prefer the Welch (unequal variance) form unless equal variances are plausible; Student’s pooled form assumes σ₁²=σ₂².",
    whenToUse: "Use for continuous approximately normal outcomes in two unpaired groups.",
    howTo: [
      "Paste group A and group B data.",
      "Choose Welch vs pooled if the form offers it; default to Welch when unsure.",
      "Set α and the alternative, then read t, df, and p.",
    ],
    formulas: [
      {
        label: "Welch t",
        latex: "t=\\dfrac{\\bar{x}_1-\\bar{x}_2}{\\sqrt{s_1^{2}/n_1+s_2^{2}/n_2}}",
      },
      {
        label: "Welch df (Satterthwaite)",
        latex: "\\nu\\approx\\dfrac{(s_1^{2}/n_1+s_2^{2}/n_2)^{2}}{\\dfrac{(s_1^{2}/n_1)^{2}}{n_1-1}+\\dfrac{(s_2^{2}/n_2)^{2}}{n_2-1}}",
      },
    ],
    example: "A: 5.1,4.9,5.0 vs B: 6.2,6.0,6.1 → positive t with small p under two-sided α=0.05 if spreads are modest.",
    tips: [
      "Skewed data with small n → consider Mann–Whitney or transform.",
      "Do not use this for paired before/after on the same units.",
    ],
  },
  "binomial-test": {
    overview:
      "An exact binomial test evaluates a binary count against hypothesized success probability p₀ using the binomial PMF. When the runner shows a normal/z approximation instead, treat that as large-sample backup—prefer the exact tail for small n or extreme p₀.",
    whenToUse: "Use for coin-flip style claims, A/B conversion vs target rate, or QC pass rates.",
    formulas: [
      {
        label: "Exact upper tail",
        latex: "P(X\\ge k)=\\sum_{i=k}^{n}\\binom{n}{i}p_0^{i}(1-p_0)^{n-i}",
      },
    ],
    example: "n=10, k=9 successes, H₀: p₀=0.5 → exact two-sided p is small; a z-approx is rougher here.",
    tips: [
      "Report whether p is one-sided or two-sided.",
      "For two independent proportions prefer a two-proportion test, not one binomial.",
    ],
  },
  "poly-reg": {
    overview:
      "Polynomial regression models y with powers of x (x, x², …). This calculator fits a degree-2 curve by default and reports the β coefficients, residual summary, and fit diagnostics shown on the results panel.",
    whenToUse: "Use when residual plots show curvature against a linear fit.",
    formulas: [
      {
        label: "Degree-2",
        latex: "y=\\beta_0+\\beta_1 x+\\beta_2 x^{2}+\\varepsilon",
      },
    ],
    example: "y ≈ x² on x=1…5 recovers a large β₂ and near-zero linear residual trend versus a straight-line underfit.",
    tips: [
      "Center x before adding powers to reduce collinearity.",
      "High degree polynomials oscillate—prefer domain knowledge over degree chasing.",
    ],
  },
  wilcoxon: {
    overview:
      "Wilcoxon signed-rank tests paired differences for symmetry about zero (or a hypothesized median difference). It ranks absolute differences, restores signs, and compares the signed-rank sum to its null distribution—the nonparametric paired alternative to the paired t-test.",
    whenToUse: "Use for paired/before-after continuous or ordinal data when normality of differences is doubtful.",
    howTo: [
      "Paste paired differences or two paired columns as labeled.",
      "Drop zero differences per the method note.",
      "Read W (or V), p-value, and n of nonzero pairs.",
    ],
    formulas: [{ label: "Positive rank sum", latex: "W^{+}=\\sum_{d_i>0}\\mathrm{rank}|d_i|" }],
    example: "Differences +1.5, −0.3, +2.2, +0.8, −1.1: ranks of |d| with signs yield W⁺; large imbalance → small p.",
    tips: [
      "Not Mann–Whitney—signed-rank needs pairing.",
      "Many ties/zeros reduce effective n.",
    ],
  },
  // Honesty overlays for ANOVA family that already have formulas
  ancova: {
    overview:
      "ANCOVA compares group means of Y after linear adjustment for a covariate X. Paste rows as y, group, covariate to read the adjusted group F, covariate slope, and residual mean square.",
    whenToUse: "Use when a continuous covariate should be held constant while comparing groups.",
    howTo: [
      "Paste one observation per row: y, group code, covariate.",
      "Calculate to read the adjusted group F and residual MSE.",
      "Check parallel slopes (group×covariate) before trusting a single β.",
    ],
    formulas: [
      { label: "ANCOVA model", latex: "y_{ij}=\\mu+\\tau_i+\\beta(x_{ij}-\\bar{x})+\\varepsilon_{ij}" },
    ],
    example:
      "Post-test with pre-test covariate: adjusted treatment gap can shrink vs raw means when baseline imbalance exists.",
    tips: ["Test group×covariate interaction (parallel slopes) before trusting a single β."],
  },
  manova: {
    overview:
      "MANOVA tests whether group mean vectors differ across several outcomes jointly. Paste rows as group, y1, y2, … and read Wilks’ Λ with Rao’s F approximation.",
    whenToUse: "Use when two or more correlated outcomes are tested together across groups.",
    formulas: [{ label: "Wilks’ Λ", latex: "\\Lambda=|E|/|H+E|" }],
    example: "Three teaching methods with math and reading scores as joint outcomes: MANOVA asks if mean vectors differ before separate ANOVAs.",
    tips: ["Correlated outcomes are why MANOVA exists—separate ANOVAs ignore that structure."],
  },
  "two-way-anova": {
    overview:
      "Two-way ANOVA models factors A, B, and A×B on a continuous y. This page reports Type II sums of squares (main effects ignore interaction; A×B after both mains)—matching statsmodels/R for balanced designs. Paste one row per observation as y, FactorA, FactorB.",
    formulas: [
      { label: "Two-factor model", latex: "y_{ijk}=\\mu+\\alpha_i+\\beta_j+(\\alpha\\beta)_{ij}+\\varepsilon_{ijk}" },
    ],
    example: "Fertilizer × irrigation on yield: significant A×B means the fertilizer gap depends on water level.",
  },
  "three-way-anova": {
    overview:
      "Three-way ANOVA includes three factors and their interactions using Type II sums of squares (mains adjusted for other mains and non-containing interactions). Paste rows as y, A, B, C.",
    formulas: [{ label: "Three-factor sketch", latex: "y=\\mu+A+B+C+AB+AC+BC+ABC+\\varepsilon" }],
    example: "Drug × dose × sex on response: a three-way interaction means the drug×dose pattern differs by sex.",
  },
  "rm-anova": {
    overview:
      "Repeated-measures ANOVA tests within-subject factor levels on the same units. Paste conditions as labeled groups/columns and read the within-subjects F with error df.",
    formulas: [
      { label: "Within-subjects F", latex: "F=\\mathrm{MS}_{\\mathrm{effect}}/\\mathrm{MS}_{\\mathrm{error(effect)}}" },
    ],
    example: "Weekly pain scores under three treatments on the same patients need an RM (or mixed) model, not independent ANOVA.",
  },
  scheffe: {
    overview:
      "Scheffé’s procedure controls family-wise error for pairwise and complex contrasts after ANOVA. This page reports ANOVA F plus Scheffé-style pairwise contrast tests.",
    formulas: [{ label: "Scheffé critical value", latex: "S=\\sqrt{(k-1)F_{\\alpha;k-1,N-k}}" }],
    example: "Complex contrast (μ₁+μ₂)/2 − μ₃ after ANOVA: Scheffé covers it; Tukey only covers pairwise means.",
  },
  dunnett: {
    overview:
      "Dunnett’s test compares each treatment to a designated control with multiplicity control. The first pasted group is treated as the control.",
    formulas: [
      {
        label: "Dunnett (sketch)",
        latex: "t_d=(\\bar{y}_i-\\bar{y}_{\\mathrm{ctrl}})/\\sqrt{\\mathrm{MS}_E(1/n_i+1/n_c)}",
      },
    ],
    example: "Placebo vs three doses: Dunnett compares each dose to placebo only—not every dose pair.",
  },
  "games-howell": {
    overview:
      "Games–Howell performs pairwise comparisons under unequal variances using Welch-type standard errors and degrees of freedom.",
    formulas: [{ label: "Games–Howell SE", latex: "\\mathrm{SE}_{ij}=\\sqrt{s_i^{2}/n_i+s_j^{2}/n_j}" }],
    example: "Groups with s² = 4, 25, 9 and unequal n: Games–Howell widens CIs vs pooled Tukey.",
  },
  dunn: {
    overview:
      "Dunn’s test supplies pairwise rank comparisons after Kruskal–Wallis, reporting Δrank, z, and p for each pair.",
    formulas: [
      {
        label: "Dunn z (sketch)",
        latex: "z=(\\bar{R}_i-\\bar{R}_j)/\\sqrt{\\frac{N(N+1)}{12}(1/n_i+1/n_j)}",
      },
    ],
    example: "Significant Kruskal–Wallis across three clinics → Dunn identifies which clinic pairs differ on ranks.",
  },
  normality: {
    overview:
      "This normality tool reports Jarque–Bera (skewness/kurtosis) style diagnostics for a numeric sample. It is not a PDF/CDF calculator for the normal curve and not a Shapiro–Wilk implementation unless the method label says so.",
    formulas: [
      {
        label: "Jarque–Bera",
        latex: "\\mathrm{JB}=\\frac{n}{6}\\big(S^{2}+(K-3)^{2}/4\\big)",
      },
    ],
    example: "Near-normal lab data: JB small with p above α; heavy-tailed returns: large JB from excess kurtosis.",
    tips: ["Failing to reject ≠ proof of normality—especially at small n."],
  },
  critical: {
    overview:
      "Critical-value lookup returns z, t, F, or χ² cutoffs for a chosen α and degrees of freedom so you can draw rejection regions or compare an observed statistic to a threshold.",
    whenToUse: "Use when building tests by hand or checking software critical values.",
    formulas: [
      { label: "Two-sided z", latex: "z_{1-\\alpha/2}" },
      { label: "t critical", latex: "t_{1-\\alpha/2,\\nu}" },
      { label: "χ² critical", latex: "\\chi^{2}_{1-\\alpha,\\nu}" },
    ],
    example: "Two-sided α=0.05 → z crit ≈ 1.96; t with ν=10 is larger (~2.23).",
    tips: ["Match one-sided vs two-sided α to your alternative.", "F and χ² tests are usually upper-tailed."],
  },
};

/** Slug-level leads / meta so heroes are not garbled fallbacks. */
export const clusterSlugGuides: Record<string, SlugGuide> = {
  "area-chart": {
    lead: "Area charts fill the region under a line to emphasize how magnitude accumulates over an ordered axis such as time.",
    metaDescription:
      "Area chart tool: when to use filled trends, how to paste a series, and how to read the summary alongside the figure.",
  },
  "bland-altman": {
    lead: "Bland–Altman plots assess agreement between two methods via mean difference and ±1.96 SD limits of agreement on paired measurements.",
    metaDescription:
      "Bland–Altman agreement plot guide: mean difference, limits of agreement, and interpretation for method comparison.",
  },
  "box-plot": {
    lead: "Box plots summarize min, quartiles, median, max, and optional outlier fences for comparing spread and center across groups.",
    metaDescription: "Box plot calculator guide: five-number summary, IQR fences, and when box plots beat bar charts.",
  },
  "bubble-chart": {
    lead: "Bubble charts plot x and y with a third numeric variable encoded as point area—useful when magnitude matters on top of position.",
  },
  "chart-builder": {
    lead: "Paste numbers for a quick frequency and five-number check—the chart builder preview is a stand-in bar until specialized chart types PASS QA.",
  },
  "chart-maker-with-ai": {
    lead: "Guided chart entry from pasted data (no external AI model)—summary stats now, dedicated chart geometry after QA PASS.",
  },
  "control-chart": {
    lead: "Control charts plot a process measure over time with a center line and control limits to flag special-cause variation.",
  },
  "density-plot": {
    lead: "Density plots smooth a continuous sample with a kernel so shape and multimodality are visible without fixed bins.",
  },
  "dot-plot": {
    lead: "Dot plots stack one marker per observation so individual values stay visible—ideal for small samples.",
  },
  "forest-plot": {
    lead: "Forest plots display study-level effect estimates with confidence intervals and often a pooled summary for meta-analysis.",
  },
  "funnel-chart": {
    lead: "Funnel charts show sequential stage counts as narrowing bars to highlight conversion drop-off through a pipeline.",
  },
  "heat-map": {
    lead: "Heat maps encode matrix values as color so row–column patterns in correlations, calendars, or grids stand out.",
  },
  "line-chart": {
    lead: "Line charts connect ordered observations to show trend, slope, and turning points over time or sequence.",
  },
  "lollipop-chart": {
    lead: "Lollipop charts compare categories with a thin stem and marker—less ink than full bars while preserving rank.",
  },
  "pareto-chart": {
    lead: "Pareto charts combine descending category bars with a cumulative percentage line to spotlight the vital few.",
  },
  "pie-chart": {
    lead: "Pie charts map part-to-whole proportions as angular slices—best with few categories and clear majority structure.",
  },
  "qq-plot": {
    lead: "Q–Q plots compare sample quantiles to a theoretical distribution to screen normality, skew, and heavy tails visually.",
  },
  "radar-chart": {
    lead: "Radar charts plot multivariate profiles on shared radial axes for comparing a few entities across metrics.",
  },
  "roc-curve": {
    lead: "ROC curves plot true-positive vs false-positive rates across thresholds; area under the curve summarizes discrimination.",
  },
  "sankey-diagram": {
    lead: "Sankey diagrams show flows between stages with link width proportional to quantity—energy, budget, or user paths.",
  },
  "slopegraph": {
    lead: "Slopegraphs connect each entity’s values at two time points so change and rank crossings stand out.",
  },
  "stem-and-leaf-plot": {
    lead: "Stem-and-leaf plots split digits into stems and leaves so every raw value remains visible in a histogram-like layout.",
  },
  "tree-map": {
    lead: "Tree maps tile rectangles by value to show hierarchical part-to-whole composition without exploding pie slices.",
  },
  "venn-diagram": {
    lead: "Venn diagrams illustrate membership and overlap for two or three sets when intersection size is the question.",
  },
  "violin-plot": {
    lead: "Violin plots mirror kernel density beside quartiles so multimodal spreads are visible across groups.",
  },
  "waterfall-chart": {
    lead: "Waterfall charts walk from a start total through signed gains and losses to an end balance—classic P&L bridges.",
  },
  "molecular-weight-calculator": {
    lead: "Compute molar mass from a chemical formula by summing atomic weights × atom counts, including parentheses multipliers like Ca(OH)₂.",
    metaDescription:
      "Molecular weight calculator: molar mass from chemical formulas with parentheses—H₂O, Ca(OH)₂ examples and Σ nᵢAᵢ.",
  },
  "point-biserial-correlation-calculator": {
    lead: "Point-biserial correlation is Pearson r between a 0/1 group and a continuous measure—paste binary,continuous pairs to estimate association.",
    metaDescription:
      "Point-biserial correlation calculator: r between a binary and continuous variable with formula and worked interpretation.",
  },
  "factorial-design-planner": {
    lead: "Plan full 2^k and fractional 2^(k−p) factorial run counts for screening experiments with two-level factors.",
  },
  "ancova-calculator": {
    overview:
      "ANCOVA compares group means of an outcome after adjusting for a continuous covariate. Paste rows as outcome, group, and covariate to read adjusted group F, covariate slope, and residual variance.",
    lead: "ANCOVA adjusts treatment comparisons for a covariate—paste outcome, group, and covariate rows for adjusted group tests.",
    howTo: [
      "Paste one row per subject: outcome y, group code, covariate x.",
      "Calculate to read adjusted group F and covariate β.",
      "Check group×covariate interaction (parallel slopes) before trusting a single adjustment.",
    ],
    metaDescription:
      "ANCOVA calculator: covariate-adjusted group comparisons with model formula, inputs, and interpretation.",
  },
  "cox-regression-calculator": {
    lead: "Cox proportional-hazards regression estimates hazard ratios from time, event, and covariate columns under PH assumptions.",
  },
  "log-rank-test-calculator": {
    lead: "The log-rank test compares survival curves across groups with a χ² statistic pooling observed vs expected events at each failure time.",
  },
  "fixed-random-effects-calculator": {
    lead: "Fixed- and random-effects panel models estimate within-unit slopes on longitudinal data pasted as a labeled panel matrix.",
  },
  "instrumental-variables-calculator": {
    lead: "Instrumental-variables (2SLS) estimation recovers causal treatment effects when a valid instrument predicts treatment.",
  },
  "regression-discontinuity-calculator": {
    lead: "Regression discontinuity estimates a local treatment effect at a cutoff using local linear regression on the running variable.",
  },
  "vintage-analysis-calculator": {
    lead: "Vintage analysis tracks cohort performance by months-on-book—educational matrix summary, not a bureau production engine.",
    metaDescription:
      "Vintage analysis calculator: cohort delinquency-style rates by months-on-book with alignment caveats for credit teaching demos.",
  },
  "crossover-design-calculator": {
    lead: "2×2 crossover analysis estimates treatment, period, and carryover effects from AB/BA sequences on the same subjects.",
  },
  "betting-odds-calculator": {
    lead: "Convert decimal, fractional, or American betting odds to implied probability—arithmetic only, no live odds feed.",
    metaDescription:
      "Betting odds converter: decimal, fractional, and American odds to implied probability with clear formulas.",
  },
  "binomial-test-calculator": {
    lead: "Exact binomial test of a success count against p₀—prefer exact tails when n is small; note if a z-approx is shown instead.",
  },
  "mann-whitney-u-test-calculator": {
    lead: "Mann–Whitney U compares two independent samples on ranks without assuming normality—paste both groups and read U and p.",
  },
  "sample-size-and-power-analysis-calculator": {
    lead: "Plan sample size from α, power, and effect size (or margin of error) for means and proportions before you collect data.",
  },
  "two-sample-t-test-calculator": {
    lead: "Two-sample t-test compares independent group means—prefer Welch when variances may differ; paste both groups to get t, df, and p.",
  },
  "hypergeometric-distribution-calculator": {
    lead: "Hypergeometric probabilities for draws without replacement from a finite population with K successes in N items.",
  },
  "statistical-test-flow-chart": {
    lead: "Answer a few design questions to get a candidate statistical test—then open that calculator and verify assumptions.",
    metaDescription:
      "Statistical test selector: paired vs independent, groups, and outcome type → candidate tests (not a substitute for assumption checks).",
  },
  "kurtosis-calculator": {
    // keep strong slug copy; tighten lead if off-topic trading example flagged
    lead: "Measure excess kurtosis to see whether your sample has heavier or lighter tails than a normal distribution.",
    example:
      "Sample of 40 lab measurements with one extreme outlier can push excess kurtosis well above 0 even when the bulk looks bell-shaped—report n with g₂.",
  },
  "polynomial-regression-calculator": {
    lead: "Polynomial regression fits curvature with powers of x—paste paired x,y rows to read β coefficients and fit diagnostics.",
  },
  "wilcoxon-signed-rank-test-calculator": {
    lead: "Wilcoxon signed-rank tests paired differences for a zero median without assuming normality of the differences.",
  },
  "normality-test-calculator": {
    lead: "Screen a numeric sample for non-normal tails with Jarque–Bera-style skewness and kurtosis diagnostics—not a normal PDF calculator.",
  },
  "manova-calculator": {
    lead: "MANOVA tests whether multivariate mean vectors differ across groups on several correlated outcomes jointly.",
  },
  "repeated-measures-anova-calculator": {
    lead: "Repeated-measures ANOVA tests within-subject factor levels on the same units with a within-subjects F statistic.",
  },
  "three-way-anova-calculator": {
    lead: "Three-way ANOVA (Type II SS) for three factors and interactions—paste y, A, B, C rows to read main-effect and interaction F tests.",
  },
  "two-way-anova-calculator": {
    lead: "Two-way ANOVA (Type II SS) for factors A, B, and A×B—paste y, FactorA, FactorB rows; mains ignore interaction, matching statsmodels for balanced data.",
  },
  "scheffe-test-calculator": {
    lead: "Scheffé’s method controls family-wise error for pairwise and complex contrasts after ANOVA.",
  },
  "dunnetts-test-calculator": {
    lead: "Dunnett’s test compares each treatment mean to a designated control with multiplicity adjustment.",
  },
  "games-howell-test-calculator": {
    lead: "Games–Howell performs all pairwise comparisons under unequal variances using Welch-type standard errors.",
  },
  "levenes-test-calculator": {
    lead: "Brown–Forsythe (Levene) tests equal variances via absolute deviations from group medians—robust when normality is doubtful.",
  },
  "welch-anova-calculator": {
    lead: "Welch ANOVA compares means without assuming equal variances—prefer it when group spreads differ.",
  },
  "tukeys-hsd-test-calculator": {
    lead: "Tukey HSD follows ANOVA with all pairwise mean comparisons under family-wise error control.",
  },
  "critical-value-calculator": {
    lead: "Look up z, t, F, or χ² critical values for your α and degrees of freedom to build rejection regions.",
  },
  "dunns-test-calculator": {
    lead: "Dunn’s test supplies pairwise rank comparisons after Kruskal–Wallis with z statistics and multiplicity-adjusted p-values.",
  },
};
