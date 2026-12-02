import type { CalculatorGuideContent } from "./types";
import { clusterSlugGuides } from "./clusterRemediation";

export type SlugGuide = Partial<CalculatorGuideContent> & {
  metaDescription?: string;
  lead?: string;
  references?: { title: string; url?: string }[];
};

export const guidesBySlug: Record<string, SlugGuide> = {
  "gravel-calculator": {
    overview:
      "A gravel calculator turns a rectangular coverage area and depth into cubic yards (and often tons) of crushed stone or pea gravel. Landscapers order loose aggregate by the cubic yard; depth is usually entered in inches but converted to feet before multiplying length × width × depth. Bulk density lets you shift from volume to weight when the supplier quotes per ton.",
    whenToUse:
      "Use before ordering driveway base, French drain backfill, or patio sub-base so you do not short-order or overpay for haul-away.",
    howTo: [
      "Enter length and width of the area to cover (feet work best).",
      "Enter desired gravel depth in inches.",
      "Optional: set weight density (lb/ft³) if you need tonnage.",
      "Calculate cubic yards and adjust depth if the total exceeds your truck load limit.",
    ],
    formulas: [
      {
        label: "Volume (cubic feet)",
        latex: "V_{\\mathrm{ft}^{3}} = L \\times W \\times \\dfrac{d_{\\mathrm{in}}}{12}",
      },
      {
        label: "Cubic yards",
        latex: "V_{\\mathrm{yd}^{3}} = \\dfrac{V_{\\mathrm{ft}^{3}}}{27}",
      },
      {
        label: "Mass (optional)",
        latex: "M_{\\mathrm{tons}} \\approx \\dfrac{\\rho\\, V_{\\mathrm{ft}^{3}}}{2000}",
        note: "ρ in lb/ft³; typical crushed stone ≈ 100 lb/ft³.",
      },
    ],
    example:
      "A 12 ft × 20 ft pad at 4 in depth: depth in feet = 4/12 = 1/3 ft. Volume = 12 × 20 × (1/3) = 80 ft³. Cubic yards = 80 ÷ 27 ≈ 2.96 yd³. At ρ = 100 lb/ft³, weight ≈ 8,000 lb ≈ 4.0 tons.",
    interpretation: [
      "Cubic yards are what bulk suppliers invoice; round up for compaction loss (often 5–10%).",
      "Deeper base layers improve load spread but increase cost linearly with depth.",
    ],
    tips: [
      "Compact subgrade before measuring depth—settling makes thin lifts look thicker on paper.",
      "Order 3 yd³ minimum on small jobs; many quarries charge a short-load fee below that.",
      "Pea gravel has lower density than crushed limestone—do not reuse a generic 100 lb/ft³ blindly.",
    ],
    faq: [
      {
        q: "How many inches of gravel do I need under a shed slab?",
        a: "Often 4–6 in of compacted crushed stone for light structures; heavier loads may need 8–12 in engineered by your local code.",
      },
      {
        q: "Why divide by 27?",
        a: "One cubic yard equals 27 cubic feet (3 ft × 3 ft × 3 ft), so ft³ ÷ 27 converts to yd³.",
      },
      {
        q: "Should I add extra for compaction?",
        a: "Yes—add roughly 5–10% volume if the layer will be compacted mechanically; the settled thickness is what you modeled.",
      },
    ],
    metaDescription:
      "Gravel calculator: convert length, width, and depth to cubic yards and optional tons for driveways, patios, and drainage stone orders.",
    lead:
      "Enter a rectangle’s length, width, and gravel depth to get cubic yards and optional tonnage before you call the quarry—no guesswork on 27 ft³ per yard.",
    references: [
      { title: "NIST Guide for the Use of the International System of Units (SI)", url: "https://www.nist.gov/pml/special-publication-811" },
      { title: "ASTM D448 — Sizes of Aggregate for Road and Bridge Construction" },
    ],
  },

  "mulch-calculator": {
    overview:
      "Mulch calculators estimate how many cubic yards of bark, wood chips, or rubber mulch cover a planted bed. Unlike gravel, mulch is usually sold in bags (2 cu ft) or bulk yards; depth is shallow (2–4 in). The same L × W × (depth in feet) volume formula applies, but you typically add 10% for uneven beds and tree wells rather than compaction density.",
    whenToUse:
      "Use when refreshing landscape beds, playground safety surfacing, or estimating how many 2 cu ft bags equal a bulk delivery.",
    howTo: [
      "Measure bed outline as a rectangle (or approximate with the largest bounding box).",
      "Enter mulch depth in inches—3 in is common for weed suppression.",
      "Calculate cubic yards, then compare to bag count (bulk yd³ × 27 ÷ 2 for 2 cu ft bags).",
    ],
    formulas: [
      { label: "Bed volume", latex: "V_{\\mathrm{ft}^{3}} = L \\times W \\times \\dfrac{d_{\\mathrm{in}}}{12}" },
      { label: "Cubic yards", latex: "Y = \\dfrac{V_{\\mathrm{ft}^{3}}}{27}" },
      { label: "2 cu ft bags", latex: "N_{\\mathrm{bags}} = \\dfrac{V_{\\mathrm{ft}^{3}}}{2}" },
    ],
    example:
      "Bed 15 ft × 8 ft at 3 in: depth = 0.25 ft. Volume = 15 × 8 × 0.25 = 30 ft³. Yards = 30/27 ≈ 1.11 yd³. That is about 15 bags if each holds 2 cu ft.",
    interpretation: [
      "Shredded hardwood settles 10–20% in year one—budget a thin top-off next season.",
      "Rubber mulch is sold by weight more often; volume math still helps compare to bag labels.",
    ],
    tips: [
      "Pull mulch back from tree trunks (‘volcano mulching’ causes bark rot).",
      "Dyed mulch can stain concrete—use tarps when wheeling near paths.",
      "For irregular beds, split into rectangles and sum volumes.",
    ],
    faq: [
      {
        q: "Is 2 inches of mulch enough?",
        a: "For appearance only, yes; for weed control most landscapers use 3–4 in, refreshed annually.",
      },
      {
        q: "How do bulk yards compare to bags?",
        a: "One cubic yard = 27 cu ft ≈ thirteen to fourteen 2 cu ft bags; bulk is cheaper per cu ft if you need more than ~1 yd³.",
      },
      {
        q: "Does mulch type change volume?",
        a: "Volume is the same for a given depth; only bulk density changes if you convert to weight.",
      },
    ],
    metaDescription:
      "Mulch calculator: find cubic yards and bag counts from bed length, width, and mulch depth for landscaping and playground surfacing projects.",
    lead:
      "Size a mulch bed in feet, pick a depth in inches, and see cubic yards plus how many standard 2 cu ft bags that equals—built for bulk orders and garden-center runs.",
    references: [
      { title: "University of Missouri Extension — Mulch Basics" },
      { title: "Penn State Extension — Calculating Mulch Needs" },
    ],
  },

  "topsoil-calculator": {
    overview:
      "Topsoil calculators fill in how many cubic yards of loam you need to raise grade or top-dress turf. Gardeners specify depth in inches over a lawn or bed footprint; suppliers deliver by the yard. Because topsoil is loose, contractors often order 5–15% extra to account for wheelbarrow spill and uneven spreading.",
    whenToUse:
      "Use when leveling a lawn, building raised beds, or replacing stripped soil after construction—not for structural fill (use compacted aggregate instead).",
    howTo: [
      "Measure the area length and width in feet.",
      "Enter soil depth in inches (1 in top-dress vs 6 in new bed).",
      "Calculate cubic yards and schedule delivery; verify gate width for dump trucks.",
    ],
    formulas: [
      { label: "Volume", latex: "V = L \\times W \\times \\dfrac{d_{\\mathrm{in}}}{12}\\quad\\text{(ft}^{3}\\text{)}" },
      { label: "Yards", latex: "Y = V/27" },
    ],
    example:
      "Lawn patch 30 ft × 40 ft at 2 in topsoil: depth = 2/12 ≈ 0.167 ft. V = 30 × 40 × 0.167 ≈ 200 ft³. Y = 200/27 ≈ 7.4 yd³. With 10% spill allowance, order about 8.1 yd³.",
    interpretation: [
      "Screened loam weighs roughly 75–90 lb/ft³ moist—use density only when the quarry quotes tons.",
      "Deep lifts (>4 in) may need blending into subsoil to avoid layering problems.",
    ],
    tips: [
      "Ask for ‘screened’ topsoil if seeding; unscreened may contain rocks.",
      "Spread when soil is workable, not saturated, to avoid compaction.",
      "Divide huge lawns into zones and sum yardage per zone.",
    ],
    faq: [
      {
        q: "How much topsoil for a new 4×8 raised bed?",
        a: "Volume = 4 × 8 × (bed height in ft). A 12 in tall bed needs 4×8×1 = 32 ft³ ≈ 1.19 yd³.",
      },
      {
        q: "Topsoil vs garden soil mix?",
        a: "Topsoil is mineral loam; garden mixes add compost. Volume math is identical—only product choice differs.",
      },
      {
        q: "Will topsoil compact after delivery?",
        a: "Yes—loose fill settles; slightly over-order for permanent grade changes.",
      },
    ],
    metaDescription:
      "Topsoil calculator: compute cubic yards from area and soil depth for lawns, raised beds, and grade changes before scheduling bulk delivery.",
    lead:
      "Map your lawn or bed in feet, set how deep you want fresh loam, and get cubic yards with sensible overflow tips—made for truck loads, not bag guesswork.",
    references: [
      { title: "Cornell Cooperative Extension — Soil Organic Matter" },
      { title: "USDA NRCS — Soil Health" },
    ],
  },

  "rectangle-calculator": {
    overview:
      "A rectangle calculator solves area, perimeter, and diagonal length from side lengths. Area is length × width in consistent units; perimeter is 2(L + W); the diagonal follows the Pythagorean theorem. These three numbers appear in flooring quotes, screen sizing, and any problem where a rectangular footprint matters.",
    whenToUse:
      "Use when homework or a job asks for area in ft² or m², fencing perimeter, or the corner-to-corner diagonal of a panel or room.",
    howTo: [
      "Enter length L and width W (same units).",
      "Read area, perimeter, and diagonal.",
      "For mulch/gravel on a rectangular pad, pair with a volume calculator using depth.",
    ],
    formulas: [
      { label: "Area", latex: "A = L \\times W" },
      { label: "Perimeter", latex: "P = 2(L + W)" },
      { label: "Diagonal", latex: "d = \\sqrt{L^{2} + W^{2}}" },
    ],
    example: "L = 12 ft, W = 5 ft → A = 60 ft², P = 34 ft, d = √(12² + 5²) = √169 = 13 ft.",
    interpretation: [
      "Area units square the length unit (ft², m²).",
      "Diagonal is longer than either side but shorter than the perimeter.",
    ],
    tips: [
      "Convert mixed feet+inches to one decimal foot before calculating.",
      "Square is the special case L = W, where diagonal = L√2.",
    ],
    faq: [
      {
        q: "Can I enter length and area to get width?",
        a: "This tool expects both sides; width = area ÷ length if you only know area.",
      },
      {
        q: "Does it work for millimeters?",
        a: "Yes, if both inputs share the same unit; output area uses that unit squared.",
      },
      {
        q: "Is the diagonal the same as the hypotenuse?",
        a: "Yes—a rectangle’s diagonal is the hypotenuse of a right triangle with legs L and W.",
      },
    ],
    metaDescription:
      "Rectangle calculator: area, perimeter, and diagonal from length and width—for flooring, fencing, screens, and geometry homework.",
    lead:
      "Type length and width once to get area, perimeter, and the corner-to-corner diagonal—handy for rooms, plots, and any flat rectangular shape.",
    references: [
      { title: "Euclid, Elements, Book I — Properties of Rectangles" },
      { title: "NIST SP 811 — Unit Conversion" },
    ],
  },

  "cronbach-alpha-calculator": {
    overview:
      "Cronbach’s alpha measures internal consistency of a multi-item scale built from continuous or Likert-coded responses. Values near 1 mean items covary as if they tap one latent trait; low alpha suggests redundant, unrelated, or poorly worded items. Psychometrics textbooks treat alpha as a lower bound on reliability when τ-equivalent items hold.",
    whenToUse:
      "Use after piloting a survey or exam section with multiple questions meant to measure one construct—before reporting scale scores in research.",
    howTo: [
      "Enter item-level scores (rows = people, columns = items) or paste the item covariance matrix as the tool allows.",
      "Confirm the number of items k and sample size n.",
      "Read α and consider item-total correlations if the engine displays them.",
    ],
    formulas: [
      {
        label: "Cronbach’s alpha",
        latex: "\\alpha = \\dfrac{k}{k-1}\\left(1 - \\dfrac{\\sum_{i=1}^{k}\\sigma^{2}_{i}}{\\sigma^{2}_{X}}\\right)",
        note: "σ²ᵢ = variance of item i; σ²_X = variance of sum score.",
      },
      {
        label: "Standardized alpha",
        latex: "\\alpha_{\\mathrm{std}} = \\dfrac{k\\,\\bar{r}}{1 + (k-1)\\bar{r}}",
        note: "r̄ = mean inter-item correlation.",
      },
    ],
    example:
      "Six Likert items on n = 50 students: sum-score variance 42.0, sum of item variances 18.5. α = (6/5)(1 − 18.5/42) = 1.2 × 0.5595 ≈ 0.67. That is acceptable for exploratory classroom surveys but may need item pruning for publication.",
    interpretation: [
      "α = 0.70–0.80 is a common social-science rule of thumb; clinical scales often aim higher.",
      "Adding similar items inflates α even when construct validity is weak—inspect content, not only α.",
    ],
    tips: [
      "Reverse-code negatively keyed items before computing α.",
      "Very few items (k = 2) cap alpha mathematically—interpret cautiously.",
      "Report n and k with every α; alpha is not invariant across subsamples.",
    ],
    faq: [
      {
        q: "Is Cronbach’s alpha the same as test–retest reliability?",
        a: "No—alpha estimates internal consistency from one administration; stability needs two time points.",
      },
      {
        q: "Can alpha exceed 0.95?",
        a: "Yes, but extremely high α may mean redundant items rather than better measurement.",
      },
      {
        q: "Do I need normally distributed items?",
        a: "Classical alpha is widely used on Likert data; ordinal factor models are alternatives when assumptions are tight.",
      },
    ],
    metaDescription:
      "Cronbach’s alpha calculator: internal consistency from item variances and total score variance, with a worked survey example.",
    lead:
      "Paste multi-item Likert or numeric responses to estimate Cronbach’s alpha—see whether your scale items move together before you publish sum scores.",
    references: [
      { title: "Cronbach, L. J. (1951). Coefficient alpha and the internal structure of tests." },
      { title: "APA Standards for Educational and Psychological Testing" },
    ],
  },

  "cronbachs-alpha-reliability": {
    overview:
      "This reliability page focuses on Cronbach’s α as a scale-quality index for questionnaires and inventories. It complements generic descriptive stats by tying item noise to the variance of total scores. Researchers use it in scale development, employee engagement pulses, and clinical symptom checklists where a single composite score must be defensible.",
    whenToUse:
      "Use when the registry routes you from reliability analysis workflows and you need the same α machinery with reliability-first framing rather than descriptive-stats navigation.",
    howTo: [
      "Load item responses for n participants across k parallel items.",
      "Run the calculator to obtain α and optional standardized α.",
      "Compare against your field’s minimum acceptable reliability and document k and n.",
    ],
    formulas: [
      { label: "Alpha", latex: "\\alpha = \\dfrac{k}{k-1}\\left(1-\\dfrac{\\sum \\sigma_i^2}{\\sigma_T^2}\\right)" },
      { label: "SEM from alpha", latex: "\\mathrm{SEM} = s_X\\sqrt{1-\\alpha}" },
    ],
    example:
      "Burnout inventory k = 4, n = 120: item variances 2.1, 2.3, 1.9, 2.0 (sum 8.3), total-score variance σ²_T = 24.0. α = (4/3)(1 − 8.3/24) ≈ 0.87—above the common 0.70 reporting bar for this four-item scale.",
    interpretation: [
      "Pair α with mean inter-item correlation to see whether inflation comes from k or from homogeneity.",
      "Low α after translation may signal poor wording, not unstable constructs.",
    ],
    tips: [
      "Run α overall and per subgroup (e.g., language versions) when measurement invariance matters.",
      "If α jumps when one item is dropped, inspect that item’s loading and face validity.",
    ],
    faq: [
      {
        q: "How is this page different from Cronbach Alpha Calculator?",
        a: "Same engine—this slug sits under reliability analysis navigation for scale-validation workflows.",
      },
      {
        q: "What if items are binary (yes/no)?",
        a: "α is still computed on 0/1 items, but KR-20 is the classic binary analogue—interpret similarly.",
      },
      {
        q: "Should I use raw or standardized alpha?",
        a: "Report standard alpha when items use different Likert ranges; standardized alpha rescales items to unit variance first.",
      },
    ],
    metaDescription:
      "Cronbach’s alpha reliability for multi-item scales: compute internal consistency, interpret α against field norms, and plan item revisions.",
    lead:
      "Validate questionnaire reliability with Cronbach’s alpha on your item matrix—geared toward scale builders who need a defensible composite score.",
    references: [
      { title: "DeVellis, R. F. Scale Development (SAGE)" },
      { title: "Revelle, W. psych package documentation — alpha()" },
    ],
  },

  "interrater-reliability-calculator": {
    overview:
      "Interrater reliability quantifies how consistently two or more judges classify the same cases—common in medical imaging, essay grading, and behavioral coding. This calculator summarizes agreement beyond chance (Cohen’s κ for two raters, or related summary measures) from a contingency table of ratings.",
    whenToUse:
      "Use when independent raters label subjects with categorical codes and you must report whether scores are reproducible before using them in analysis.",
    howTo: [
      "Enter the cross-tab of rater A vs rater B (or summary counts the tool accepts).",
      "Calculate κ, percent agreement, and disagreement cells.",
      "Inspect cells with systematic bias (one rater always ‘mild’).",
    ],
    formulas: [
      {
        label: "Cohen’s κ (2 raters)",
        latex: "\\kappa = \\dfrac{p_o - p_e}{1 - p_e}",
        note: "p_o = observed agreement; p_e = chance agreement from marginals.",
      },
      { label: "Percent agreement", latex: "p_o = \\dfrac{\\sum_i n_{ii}}{N}" },
    ],
    example:
      "100 essays rated pass/fail: both pass 40, both fail 45, A pass B fail 10, A fail B pass 5. p_o = 85/100 = 0.85. Expected agreement p_e = (0.50)(0.55) + (0.50)(0.45) = 0.275 + 0.225 = 0.50. κ = (0.85 − 0.50)/(1 − 0.50) = 0.70 (substantial agreement).",
    interpretation: [
      "κ adjusts for baseline prevalence—high percent agreement can hide low κ when one category dominates.",
      "Landis–Koch: κ < 0.40 fair, 0.41–0.60 moderate, 0.61–0.80 substantial, > 0.80 almost perfect.",
    ],
    tips: [
      "Train raters on anchor examples before the live batch.",
      "Resolve ambiguous cases with a third rater rather than forcing binary disagreement.",
    ],
    faq: [
      {
        q: "When do I need Fleiss’ κ instead?",
        a: "Fleiss handles 3+ raters on the same subjects; Cohen’s κ is for exactly two raters.",
      },
      {
        q: "Is 90% agreement always good?",
        a: "Not if 90% of cases are ‘negative’—κ accounts for that; always report both.",
      },
      {
        q: "Can I use κ on ordinal scales?",
        a: "Weighted κ (linear/quadratic weights) is better for ordered categories; this tool focuses on nominal κ unless weights are provided.",
      },
    ],
    metaDescription:
      "Interrater reliability calculator: Cohen’s kappa and agreement from rater cross-tabs for coding, diagnosis, and grading studies.",
    lead:
      "Enter how two raters classified the same cases to get Cohen’s κ and percent agreement—see whether human judgments are reproducible enough to trust.",
    references: [
      { title: "Cohen, J. (1960). A coefficient of agreement for nominal scales." },
      { title: "Gwet, K. L. Handbook of Inter-Rater Reliability" },
    ],
  },

  "two-proportion-z-test-calculator": {
    overview:
      "The two-proportion z-test compares independent sample proportions p̂₁ and p̂₂ with a pooled standard error under H₀: p₁ = p₂. Marketing A/B tests and epidemiology cohort contrasts use it when counts are large enough for normal approximations to the binomial.",
    whenToUse:
      "Use with independent groups, binary outcomes, and expected successes/failures ≥ about 5 in each arm—or use Fisher’s exact for tiny counts.",
    howTo: [
      "Enter successes and sample sizes (or proportions) for group 1 and group 2.",
      "Two-tailed unless you set a one-sided alternative.",
      "Read z, p-value, and optional CI for p₁ − p₂.",
    ],
    formulas: [
      { label: "Test statistic", latex: "z = \\dfrac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_1}+\\frac{1}{n_2}\\right)}}" },
      { label: "Pooled proportion", latex: "\\hat{p} = \\dfrac{x_1 + x_2}{n_1 + n_2}" },
    ],
    example:
      "Arm A: 120 conversions of 1,000 (p̂₁ = 0.12). Arm B: 95 of 1,000 (p̂₂ = 0.095). Pooled p̂ = 215/2000 = 0.1075. SE = √(0.1075×0.8925×(1/1000+1/1000)) ≈ 0.01383. z = (0.12 − 0.095)/0.01383 ≈ 1.81, two-sided p ≈ 0.070.",
    interpretation: [
      "A non-significant p does not prove equality—pair with a CI for the difference.",
      "Very different n between arms widen or narrow SE asymmetrically.",
    ],
    tips: ["Check expected counts before z; switch to Fischer for sparse tables.", "Pre-specify two-sided tests for A/B platforms."],
    faq: [
      { q: "Pooled or unpooled SE?", a: "The classic z-test pools under H₀; unpooled SE is typical for confidence intervals of p₁ − p₂." },
      { q: "Can proportions be paired?", a: "No—paired binary outcomes need McNemar’s test, not this independent z-test." },
      { q: "What about three groups?", a: "Use chi-square homogeneity or pairwise z-tests with multiplicity control." },
    ],
    metaDescription:
      "Two-proportion z-test: compare independent conversion or success rates with pooled z, p-value, and optional difference confidence interval.",
    lead:
      "Compare two independent sample proportions with a z-test—enter successes and totals for each group to see whether rates differ beyond sampling noise.",
    references: [
      { title: "Agresti, A. Categorical Data Analysis" },
      { title: "OpenIntro Statistics — Inference for Proportions" },
    ],
  },

  "one-proportion-z-test-calculator": {
    overview:
      "A one-proportion z-test asks whether an observed success rate p̂ differs from a hypothesized p₀ using the standard error √(p₀(1−p₀)/n). Quality control (defect rate vs 2%) and survey margin checks use it when n is large.",
    whenToUse:
      "Use for a single binomial sample against a benchmark proportion, not for comparing two samples.",
    howTo: ["Enter number of successes x and sample size n (or p̂ and n).", "Set H₀ proportion p₀.", "Read z and two-sided p-value."],
    formulas: [
      { label: "Estimator", latex: "\\hat{p} = x/n" },
      { label: "z statistic", latex: "z = \\dfrac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}" },
    ],
    example: "Forty-nine defectives in 1,200 parts: p̂ = 0.04083. Test p₀ = 0.02. SE₀ = √(0.02×0.98/1200) ≈ 0.00404. z = (0.04083 − 0.02)/0.00404 ≈ 5.16, p < 0.001—reject H₀.",
    interpretation: ["Under H₀, z is approximately N(0,1) for large n.", "Wide gaps between p̂ and p₀ drive |z|."],
    tips: ["Wilson CI for p is often better calibrated than p₀-based SE for small n.", "Use exact binomial test when np₀ and n(1−p₀) are both small."],
    faq: [
      { q: "One- or two-tailed?", a: "Two-tailed is default; one-tailed if you only care whether p > p₀ (or < p₀) before seeing data." },
      { q: "Is this the same as a binomial test?", a: "Asymptotically yes; exact binomial avoids normal approximation failure." },
      { q: "Can p₀ be 0?", a: "No—variance under H₀ needs 0 < p₀ < 1." },
    ],
    metaDescription:
      "One-proportion z-test calculator: test a sample proportion against a benchmark p₀ with z statistic and p-value for QC and surveys.",
    lead:
      "Enter successes and sample size to test whether your observed proportion matches a target rate—a single-sample z-test for binomial benchmarks.",
    references: [{ title: "Moore, McCabe, Craig — Introduction to the Practice of Statistics" }, { title: "NIST Engineering Statistics Handbook — Binomial" }],
  },

  "proportion-calculator": {
    overview:
      "This confidence-interval tool for one proportion builds a Wald or Wilson interval around p̂ = x/n so you can report plausible population rates with a stated confidence level. Pollsters and clinicians use it when a single random sample estimates a yes/no prevalence.",
    whenToUse:
      "Use after estimating one proportion—not for difference of two arms (see difference-in-proportions calculator).",
    howTo: ["Enter x successes and n trials.", "Choose confidence level (often 95%).", "Read lower and upper bounds for p."],
    formulas: [
      { label: "Point estimate", latex: "\\hat{p} = x/n" },
      { label: "Wald 95% CI", latex: "\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}" },
      { label: "Wilson CI (schematic)", latex: "\\dfrac{\\hat{p} + \\frac{z^2}{2n} \\pm z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}+\\frac{z^2}{4n^2}}}{1+z^2/n}" },
    ],
    example: "220 agree of 400: p̂ = 0.55. Wald SE = √(0.55×0.45/400) = 0.0249. 95% CI: 0.55 ± 1.96×0.0249 ≈ (0.501, 0.599).",
    interpretation: ["If CI excludes a policy threshold, that threshold is inconsistent with data at the chosen α.", "Wilson stays inside [0,1] when p̂ is extreme and n is modest."],
    tips: ["Report x and n with every interval.", "Prefer Wilson for n < 40 or p̂ near 0 or 1."],
    faq: [
      { q: "Why not only Wald?", a: "Wald can yield limits outside [0,1]; Wilson is a common fix in modern practice." },
      { q: "Does confidence level change width?", a: "Yes—99% is wider than 95%." },
      { q: "Is this a hypothesis test?", a: "CI complements tests; if a null p₀ lies outside the CI, the two-sided z-test at matching α would reject." },
    ],
    metaDescription:
      "Confidence interval for one proportion: Wilson or Wald bounds from x/n for polls, clinical prevalence, and A/B single-arm reporting.",
    lead:
      "Build a confidence interval around a single sample proportion—enter successes and trials to bracket the true rate at 90%, 95%, or 99% confidence.",
    references: [{ title: "Brown, Cai, DasGupta (2001) — Interval Estimation for a Binomial Proportion" }],
  },

  "difference-in-proportions-calculator": {
    overview:
      "A confidence interval for p₁ − p₂ summarizes how much two independent sample proportions differ, with unpooled standard error √(p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂). If zero lies outside the interval, the two-proportion z-test at the matching α typically rejects equality.",
    whenToUse:
      "Use when reporting lift between treatment and control on a binary outcome with large enough counts per arm.",
    howTo: ["Enter (x₁, n₁) and (x₂, n₂).", "Pick confidence level.", "Read CI for p₁ − p₂ and implied significance vs 0."],
    formulas: [
      { label: "Difference", latex: "\\hat{p}_1 - \\hat{p}_2" },
      { label: "SE (unpooled)", latex: "SE = \\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1}+\\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}}" },
      { label: "CI", latex: "(\\hat{p}_1-\\hat{p}_2) \\pm z_{\\alpha/2}\\, SE" },
    ],
    example: "p̂₁ = 52/200 = 0.26, p̂₂ = 30/200 = 0.15. Diff = 0.11. SE = √(0.26×0.74/200 + 0.15×0.85/200) ≈ 0.040. 95% CI: 0.11 ± 1.96×0.040 ≈ (0.032, 0.188)—positive lift.",
    interpretation: ["CI width shrinks with larger n and moderate proportions.", "Includes 0 ⇒ no significant difference at chosen level."],
    tips: ["Use Newcombe hybrid intervals for small samples if offered.", "Match CI level to pre-registered α."],
    faq: [
      { q: "Why unpooled SE for CI but pooled for some z-tests?", a: "CIs estimate the observed difference; pooling applies under H₀ for the test statistic." },
      { q: "Relative vs absolute lift?", a: "This interval is absolute (percentage points); relative lift = (p̂₁−p̂₂)/p̂₂ is a different estimand." },
      { q: "Paired data?", a: "Use McNemar for matched pairs, not independent difference CIs." },
    ],
    metaDescription:
      "Confidence interval for difference in proportions: unpooled bounds for two independent rates—lift between treatment and control arms.",
    lead:
      "Quantify absolute lift between two independent proportions with a confidence interval—enter both arms to see whether zero is ruled out.",
    references: [{ title: "Agresti & Coull (1998) — Approximate Interval for Binomial" }],
  },

  "permutation-test-calculator": {
    overview:
      "Permutation tests compare group means (or other statistics) by shuffling group labels many times to build a null reference distribution—no normal assumption required. The p-value is the fraction of permuted statistics at least as extreme as the observed difference.",
    whenToUse:
      "Use with small n, heavy tails, or outliers that violate t-test assumptions when you can exchange labels under a sharp null.",
    howTo: [
      "Enter two group samples (or use the engine’s resampling settings).",
      "Choose the test statistic (mean difference is common).",
      "Run permutations; read empirical p-value and null histogram if shown.",
    ],
    formulas: [
      { label: "Observed statistic", latex: "T_{\\mathrm{obs}} = \\bar{x}_1 - \\bar{x}_2" },
      { label: "Permutation p-value", latex: "p = \\dfrac{\\#\\{|T^{*}_b| \\ge |T_{\\mathrm{obs}}|\\}}{B}" },
    ],
    example:
      "Group A: 12, 14, 16 (mean 14). Group B: 9, 11 (mean 10). Observed diff = 4. With 10 observations, only (5 choose 2)=10 label swaps—exact enumeration shows 2/10 two-sided p = 0.20 if none exceed |4| under reshuffles (illustrative; run full enumeration in tool).",
    interpretation: ["More permutations B smooth Monte Carlo error; 10,000+ is typical.", "One-sided p uses only one tail of the permutation distribution."],
    tips: ["Pair permutation with meaningful random seeds for reproducibility.", "Not a substitute for bad randomization in observational data."],
    faq: [
      { q: "Permutation vs bootstrap?", a: "Permutation shuffles labels under exchangeability; bootstrap resamples with replacement to estimate sampling variability." },
      { q: "Minimum sample size?", a: "Works at any n; power grows with n and effect size." },
      { q: "Can I test medians?", a: "Yes—use median difference as T; permute the same way." },
    ],
    metaDescription:
      "Permutation test calculator: resampling p-value for two-group mean differences without normality—exact or Monte Carlo label shuffles.",
    lead:
      "Shuffle group labels to see how often a mean gap as large as yours arises by chance—a resampling test when t-test assumptions look shaky.",
    references: [{ title: "Good, P. Permutation Tests (Springer)" }, { title: "Efron & Tibshirani — An Introduction to the Bootstrap" }],
  },

  "mcnemars-test-calculator": {
    overview:
      "McNemar’s test analyzes paired binary outcomes on the same subjects before/after treatment or under two conditions. Only the discordant pairs (b and c off the diagonal) drive χ² = (b−c)²/(b+c) with df = 1 when continuity correction is off.",
    whenToUse:
      "Use for matched pairs with 2×2 outcomes—never for independent proportions (use two-proportion z).",
    howTo: ["Fill the 2×2 paired table (or b discordant off-diagonals).", "Run McNemar; read χ² and p.", "Inspect which discordant direction dominates."],
    formulas: [
      { label: "McNemar χ²", latex: "\\chi^{2} = \\dfrac{(b-c)^{2}}{b+c}" },
      { label: "With correction", latex: "\\chi^{2} = \\dfrac{(|b-c|-1)^{2}}{b+c}" },
    ],
    example: "Before/after symptom: both yes 30, both no 25, before yes/after no b=12, before no/after yes c=5. χ² = (12−5)²/17 = 49/17 ≈ 2.88, p ≈ 0.089.",
    interpretation: ["Significant result means discordant counts are asymmetric.", "Large concordant cells (a,d) do not enter the statistic."],
    tips: ["Use exact binomial on b vs c when b+c < 25.", "Report the directional counts b and c in the write-up."],
    faq: [
      { q: "χ² independence vs McNemar?", a: "Independence treats rows/columns as independent samples; McNemar conditions on paired subjects." },
      { q: "More than two categories?", a: "Generalize to McNemar–Bowker for symmetric multinomial pairs." },
      { q: "Odds ratio for paired data?", a: "Paired OR ≈ b/c when appropriate; McNemar tests marginal homogeneity." },
    ],
    metaDescription:
      "McNemar’s test for paired binary data: χ² from discordant pairs in before-after or matched diagnostic tables.",
    lead:
      "Test whether paired yes/no outcomes shift systematically—McNemar uses only the mismatched pairs in a 2×2 table.",
    references: [{ title: "McNemar, Q. (1947). Note on the sampling error of the difference between correlated proportions." }],
  },

  "fishers-exact-test-calculator": {
    overview:
      "Fisher’s exact test evaluates association in a 2×2 table by summing hypergeometric probabilities of tables as extreme as the observed under fixed margins. It avoids χ² approximation failure when expected counts are tiny.",
    whenToUse:
      "Use for small samples or sparse 2×2 tables; common in case–control with rare exposure.",
    howTo: ["Enter the four cell counts with fixed row/column totals.", "Choose one- or two-tailed exact p.", "Compare to χ² only when expected counts are adequate."],
    formulas: [
      { label: "Hypergeometric PMF", latex: "P(X=a) = \\dfrac{\\binom{n_1}{a}\\binom{n_2}{b}}{\\binom{N}{n_{\\mathrm{row1}}}}" },
    ],
    example: "a=1, b=4, c=3, d=2 (N=10). Fisher two-sided p = 0.524 (exact enumeration under fixed margins). χ² can mislead here due to small expected counts.",
    interpretation: ["Two-sided sums probabilities of tables with P ≤ P_obs under doubling rule variants—note which definition the tool uses.", "Exact does not mean clinically important."],
    tips: ["For 2×K tables with small cells, consider exact extensions or simulation.", "Report cell counts, not only p."],
    faq: [
      { q: "Fisher vs chi-square?", a: "χ² approximates; Fisher is exact for 2×2 under independence with fixed margins." },
      { q: "Can margins be unequal?", a: "Yes—fixed margin totals are part of the conditioning." },
      { q: "Is this for paired data?", a: "Paired 2×2 often uses McNemar; Fisher treats independent sampling unless table is set up for paired discordants." },
    ],
    metaDescription:
      "Fisher’s exact test for 2×2 tables: exact p-value when chi-square approximation fails on small counts or sparse cells.",
    lead:
      "Get an exact two-sided p-value for a 2×2 contingency table—Fisher’s test when sample sizes are too small for chi-square.",
    references: [{ title: "Fisher, R. A. (1935). The logic of inductive inference." }],
  },

  "one-sample-z-test-calculator": {
    overview:
      "When population standard deviation σ is known, the one-sample z-test compares sample mean x̄ to null μ₀ via z = (x̄−μ₀)/(σ/√n). Process control and standardized exams use it when σ is established from prior calibration lots.",
    whenToUse:
      "Use with known σ and roughly normal sampling or large n—otherwise prefer t when σ is estimated from the same sample.",
    howTo: ["Enter n, x̄, μ₀, and σ.", "Choose α and one- or two-tailed.", "Read z, p-value, and mean CI if shown."],
    formulas: [
      { label: "z statistic", latex: "z = \\dfrac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}" },
      { label: "95% CI for μ", latex: "\\bar{x} \\pm z_{\\alpha/2}\\,\\dfrac{\\sigma}{\\sqrt{n}}" },
    ],
    example:
      "n = 25, x̄ = 104, μ₀ = 100, σ = 10. z = (104−100)/(10/√25) = 4/2 = 2.00. Two-sided p = 0.0455. 95% CI: 104 ± 1.96×2 = 104 ± 3.92 → (100.08, 107.92).",
    interpretation: ["Reject H₀: μ = μ₀ when |z| exceeds critical z at chosen α.", "CI uses σ, not sample s—distinct from t intervals."],
    tips: ["If σ is guessed from the same data, inflated z inflates Type I error—use t instead.", "Report whether σ was historical or assumed."],
    faq: [
      { q: "Why z = 2 gives p = 0.0455?", a: "Two-sided p = 2×P(Z > 2) ≈ 2×0.02275." },
      { q: "z-test with unknown σ?", a: "Replace σ with s and use Student t with df = n−1." },
      { q: "Minimum n?", a: "No hard minimum if normality holds; CLT helps for moderate skew when n is large." },
    ],
    metaDescription:
      "One-sample z-test when σ is known: z statistic, p-value, and CI example with n=25, x̄=104, μ₀=100, σ=10.",
    lead:
      "Test a sample mean against μ₀ with known σ—the z-test gives critical values and a precision interval without estimating spread from the sample.",
    references: [{ title: "Casella & Berger — Statistical Inference" }],
  },

  "one-sample-t-test-calculator": {
    overview:
      "The one-sample t-test compares x̄ to μ₀ when σ is unknown and estimated by sample s: t = (x̄−μ₀)/(s/√n) with df = n−1. It is the default for bench experiments and small clinical pilots with one measured outcome.",
    whenToUse:
      "Use for one numeric sample against a benchmark mean without an external σ—do not reuse one-sample z unless σ is independent of the data.",
    howTo: ["Enter raw data or summary x̄, s, n.", "Set μ₀.", "Read t, df, p, and CI."],
    formulas: [
      { label: "t statistic", latex: "t = \\dfrac{\\bar{x}-\\mu_0}{s/\\sqrt{n}}" },
      { label: "CI", latex: "\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\,\\dfrac{s}{\\sqrt{n}}" },
    ],
    example: "Sleep extension study: n=16, x̄=7.4 h, s=0.9 h, μ₀=7.0. t = (7.4−7.0)/(0.9/4) = 0.4/0.225 ≈ 1.78, df=15, two-sided p ≈ 0.096.",
    interpretation: ["Heavy-tailed t critical values widen CIs vs z for the same s and n.", "Outliers inflate s and dampen t."],
    tips: ["Check normality or use robust alternatives for tiny skewed n.", "One-sided t is appropriate only with pre-registered direction."],
    faq: [
      { q: "t vs Wilcoxon signed-rank?", a: "Wilcoxon tests median shifts with weaker distribution assumptions." },
      { q: "Can μ₀ be 0?", a: "Yes—common for difference scores or change scores centered at zero." },
      { q: "Effect size?", a: "Cohen d = (x̄−μ₀)/s pairs with t for magnitude, not only significance." },
    ],
    metaDescription:
      "One-sample t-test: compare a sample mean to μ₀ with unknown σ—t statistic, degrees of freedom, p-value, and confidence interval.",
    lead:
      "Challenge a benchmark mean with sample standard deviation unknown—the one-sample t-test is the textbook route for lab and field measurements.",
    references: [{ title: "Student (1908). The probable error of a mean." }],
  },

  "mean-median-mode-calculator": {
    overview:
      "This calculator returns three complementary centers for one numeric list: arithmetic mean (balance point), median (middle order statistic), and mode (most frequent value). Together they reveal whether a distribution is symmetric or pulled by outliers—something a mean alone hides.",
    whenToUse: "Use for homework prompts asking all three centers, or quick EDA before choosing mean vs median in reports.",
    howTo: ["Paste numbers separated by commas or new lines.", "Run calculate; note multiple modes if ties occur.", "Compare spread between mean and median."],
    formulas: [
      { label: "Mean", latex: "\\bar{x}=\\dfrac{1}{n}\\sum x_i" },
      { label: "Median", latex: "\\tilde{x}=x_{(\\lceil n/2\\rceil)}\\text{ (odd }n\\text{)}" },
      { label: "Mode", latex: "\\mathrm{mode}=\\arg\\max_{v}\\sum \\mathbf{1}(x_i=v)" },
    ],
    example: "72, 85, 85, 91, 120 → mean = 90.6, median = 85, mode = 85. Mean > median because of the high outlier 120.",
    interpretation: ["Mean tracks dollars and physics totals; median resists single extremes.", "Bimodal mode hints at two latent subgroups."],
    tips: ["Strip currency symbols before paste.", "For weighted data, use a weighted mean tool instead."],
    faq: [
      { q: "No unique mode?", a: "If every value appears once, every value is a mode—or report ‘no mode’ per instructor convention." },
      { q: "Even n median?", a: "Average the two middle sorted values." },
      { q: "Negative numbers?", a: "All three statistics handle negatives the same way." },
    ],
    metaDescription:
      "Mean median mode calculator: arithmetic average, middle value, and most frequent number from one data list—compare centers for skew.",
    lead:
      "Paste a list once to get mean, median, and mode side by side—the fastest read on whether your average is representative or skewed.",
    references: [{ title: "OpenStax Introductory Statistics — Measures of Center" }],
  },

  "sample-standard-deviation-calculator": {
    overview:
      "Sample standard deviation s measures typical distance of observations from x̄ using denominator n−1 so s is unbiased for population σ in random samples. Population SD uses N in the denominator when data are the entire population.",
    whenToUse: "Use sample (n−1) for inferential statistics; population (n) only when no generalization beyond the list.",
    howTo: ["Enter data.", "Toggle sample vs population.", "Read variance, s, and optionally CV."],
    formulas: [
      { label: "Sample variance", latex: "s^2=\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})^2" },
      { label: "Sample SD", latex: "s=\\sqrt{s^2}" },
    ],
    example: "Weights 64, 67, 68, 70, 72 kg: x̄=68.2. Σ(x−x̄)² = 36.8. s²=36.8/4=9.2, s≈3.03 kg.",
    interpretation: ["About 68% of normal data fall within x̄±s (rule of thumb, not exact for skewed n).", "larger s ⇒ more heterogeneous batch."],
    tips: ["SD has same units as data—variance is squared units.", "One outlier can inflate s sharply on small n."],
    faq: [
      { q: "Why n−1?", a: "Bessel correction offsets using x̄ estimated from the same sample." },
      { q: "SD of a constant list?", a: "s = 0 when all values match." },
      { q: "Compare two SDs?", a: "Use Levene or F-test for equality of variances, not eyeballing alone." },
    ],
    metaDescription:
      "Sample standard deviation calculator: unbiased s with n−1, variance, and optional population SD switch for spread analysis.",
    lead:
      "Compute sample or population standard deviation from raw numbers—see how tightly your measurements cluster around the mean.",
    references: [{ title: "NIST/SEMATECH e-Handbook — Process Capability" }],
  },

  "geometric-mean-calculator": {
    overview:
      "The geometric mean is the nth root of the product of positive numbers, equivalent to exp(mean(log x)). Investors use it for compounding returns; microbiologists use it for colony ratios when multiplicative effects dominate.",
    whenToUse: "Use for rates of change, ratios, or any positive multiplicative process—not for data with zero or negative values without shifting.",
    howTo: ["Enter positive values only.", "Calculate geometric mean and optionally n.", "Compare to arithmetic mean to gauge skew."],
    formulas: [
      { label: "Geometric mean", latex: "G = \\left(\\prod_{i=1}^{n}x_i\\right)^{1/n}" },
      { label: "Log form", latex: "\\ln G = \\dfrac{1}{n}\\sum \\ln x_i" },
    ],
    example: "Annual returns 8%, −3%, 12% as 1.08, 0.97, 1.12. G = (1.08×0.97×1.12)^(1/3) ≈ 1.0547 → ≈5.47% per year.",
    interpretation: ["G ≤ arithmetic mean with equality only if all values equal.", "Zeros force omission or offset—not valid inside log without adjustment."],
    tips: ["Convert percentages to growth factors before GM.", "For noisy zeros in revenue data, consider shifted GM only with disclosure."],
    faq: [
      { q: "GM vs harmonic mean?", a: "Harmonic mean suits rates with reciprocals (e.g., MPG); geometric suits product growth." },
      { q: "Negative returns?", a: "Factors below 1 still work; negative equity growth factors need careful definition past −100%." },
      { q: "Weighted geometric mean?", a: "Use exp(Σ wᵢ ln xᵢ) with weights summing to 1." },
    ],
    metaDescription:
      "Geometric mean calculator for positive numbers: compound growth rates, index ratios, and multiplicative averages via nth roots.",
    lead:
      "Average multiplicative change with the geometric mean—enter positive values or growth factors to summarize compounding correctly.",
    references: [{ title: "Hernández & Arnold — Probability and Statistics for Economists" }],
  },

  "harmonic-mean-calculator": {
    overview:
      "The harmonic mean of positive values is the reciprocal of the arithmetic mean of reciprocals. It answers questions like average speed over equal-distance legs or average resistance in parallel—situations where the denominator (time, conductance) adds.",
    whenToUse: "Use when averaging rates defined per unit of a shared denominator (mph over equal miles, parallel resistors).",
    howTo: ["Enter positive numbers.", "Calculate harmonic mean.", "Verify problem matches reciprocal structure."],
    formulas: [{ label: "Harmonic mean", latex: "H = \\dfrac{n}{\\sum_{i=1}^{n} \\frac{1}{x_i}}" }],
    example: "30 mph for 60 miles then 60 mph for 60 miles: H = 2/(1/30+1/60) = 2/(1/20) = 40 mph—not the 45 mph arithmetic mean of speeds.",
    interpretation: ["Harmonic mean favors smaller values in the set—penalizes slow legs more in speed averages.", "Undefined if any xᵢ = 0."],
    tips: ["Do not average mpg legs with harmonic mean unless distances match.", "For unequal distance legs, use total distance / total time instead."],
    faq: [
      { q: "Harmonic vs arithmetic?", a: "Arithmetic averages the rates themselves; harmonic averages reciprocals—pick based on whether time or distance is fixed." },
      { q: "Negative values?", a: "Standard harmonic mean requires positive inputs." },
      { q: "Weighted harmonic mean?", a: "H = (Σwᵢ)/(Σ wᵢ/xᵢ) with weights on legs or channels." },
    ],
    metaDescription:
      "Harmonic mean calculator: average rates and parallel-type quantities via reciprocals—classic equal-distance speed example included.",
    lead:
      "Average rates the right way with the harmonic mean—ideal for equal-distance travel times, parallel resistors, and other reciprocal-weighted setups.",
    references: [{ title: "Feller, An Introduction to Probability Theory" }],
  },

  "kurtosis-calculator": {
    overview:
      "Kurtosis describes tail heaviness relative to a normal bell curve—whether extreme values arrive more or less often than Gaussian. Excess kurtosis subtracts 3 so normal tails read near zero; leptokurtic distributions show fatter tails and sharper peaks.",
    whenToUse: "Use in risk modeling, QC normality checks, or when outliers drive decisions and skewness alone is insufficient.",
    howTo: ["Enter numeric sample.", "Read sample excess kurtosis (check if population or sample definition).", "Pair with a Q–Q plot when possible."],
    formulas: [
      { label: "Sample excess kurtosis (common)", latex: "g_2 = \\dfrac{n(n+1)}{(n-1)(n-2)(n-3)}\\sum\\left(\\dfrac{x_i-\\bar{x}}{s}\\right)^4 - \\dfrac{3(n-1)^2}{(n-2)(n-3)}" },
    ],
    example: "Simulated trading returns might show excess kurtosis ≈ 6 vs normal 0, flagging fat-tail risk even when mean and variance look tame.",
    interpretation: ["High excess kurtosis ⇒ more frequent large deviations than normal.", "Platykurtic < 0 ⇒ thinner tails."],
    tips: ["Small n makes kurtosis noisy—interpret with caution below n≈50.", "Outliers dominate the fourth moment."],
    faq: [
      { q: "Pearson vs excess?", a: "Pearson includes +3 baseline of normal; excess subtracts 3." },
      { q: "Does kurtosis measure peakedness only?", a: "Modern view: tail weight, not peak height alone." },
      { q: "Link to Jarque–Bera?", a: "JB combines skewness and kurtosis for normality testing." },
    ],
    metaDescription:
      "Kurtosis calculator: excess kurtosis and tail heaviness from a numeric sample—detect fat tails beyond skewness alone.",
    lead:
      "Quantify tail heaviness with sample kurtosis—see whether your data throw more extreme surprises than a normal bell curve would.",
    references: [{ title: "Westfall (2014) — Kurtosis as Peakedness, 1905–2014" }],
  },

  "skewness-calculator": {
    overview:
      "Skewness measures asymmetry: positive skew means a longer right tail (occasional large highs), negative skew a longer left tail. It guides whether mean or median better represents typical cases and whether transforms (log) might normalize data.",
    whenToUse: "Use during EDA before regression or when reporting typical salary or latency where extremes pull one side.",
    howTo: ["Paste data.", "Calculate sample skewness.", "Compare sign to histogram shape."],
    formulas: [
      { label: "Sample skewness (adjusted)", latex: "g_1 = \\dfrac{\\sqrt{n(n-1)}}{n-2}\\cdot\\dfrac{\\frac{1}{n}\\sum(x_i-\\bar{x})^3}{s^3}" },
    ],
    example: "House prices with a few mansions: skewness ≈ +2.5; median neighborhood price is more representative than mean.",
    interpretation: ["|skew| < 0.5 often treated as roughly symmetric in practice.", "Sign flips under reflection of data."],
    tips: ["Multiply by −1 if you reverse the outcome scale intentionally.", "Bootstrap CI on skew for small samples."],
    faq: [
      { q: "Pearson vs moment coefficient?", a: "This tool reports standard adjusted sample skew unless noted—check engine label." },
      { q: "Skewness vs outlier?", a: "One outlier can dominate cubed deviations—inspect plots anyway." },
      { q: "Transform to fix skew?", a: "Log or Box–Cox may reduce positive skew on strictly positive data." },
    ],
    metaDescription:
      "Skewness calculator: measure distribution asymmetry from sample data—positive right tail, negative left tail, with formula reference.",
    lead:
      "Check whether your histogram leans left or right with sample skewness—a quick guide to mean versus median and possible transforms.",
    references: [{ title: "Joanes & Gill (1998) — Comparing measures of sample skewness and kurtosis" }],
  },

  "variance-calculator": {
    overview:
      "Variance averages squared deviations from the mean, in squared units of the measurement. Sample variance divides by n−1; population variance divides by N when the list is complete. SD is the square root return to original units.",
    whenToUse: "Use before ANOVA, t-tests, or process capability—variance is the backbone of many inference formulas.",
    howTo: ["Enter data.", "Choose sample vs population.", "Read σ² or s² and SD."],
    formulas: [
      { label: "Sample", latex: "s^2=\\dfrac{\\sum(x_i-\\bar{x})^2}{n-1}" },
      { label: "Population", latex: "\\sigma^2=\\dfrac{\\sum(x_i-\\mu)^2}{N}" },
    ],
    example: "Scores 88, 91, 94, 97, 100: x̄=94. Squared deviations sum 90. s²=90/4=22.5, s≈4.74 points.",
    interpretation: ["Variance adds when independent errors combine (variances sum).", "Nonnegative by construction—zero only for constants."],
    tips: ["Report SD for interpretability, variance for algebra.", "Pooled variance underlies equal-variance two-sample t."],
    faq: [
      { q: "Variance of sums?", a: "If independent, Var(X+Y)=Var(X)+Var(Y)." },
      { q: "Units?", a: "Variance squares original units (kg²); SD returns to kg." },
      { q: "Robust spread?", a: "IQR or MAD resist outliers better than variance." },
    ],
    metaDescription:
      "Variance calculator: sample and population variance with standard deviation—squared spread for statistics and quality control.",
    lead:
      "Get variance and standard deviation from your data with the correct n or n−1 denominator—foundation for t-tests and ANOVA.",
    references: [{ title: "Rice, Mathematical Statistics and Data Analysis" }],
  },

  "absolute-value-calculator": {
    overview:
      "Absolute value maps every real number to its distance from zero: |x| = x if x ≥ 0 and |−x| if x < 0. Piecewise definitions solve distance and error problems without tracking sign separately.",
    whenToUse: "Use for distance |a−b|, margin of error magnitude, or simplifying piecewise linear expressions.",
    howTo: ["Enter one or more real numbers.", "Read |x|.", "Combine with difference calculator for |A−B|."],
    formulas: [
      { label: "Definition", latex: "|x| = \\begin{cases}x & x\\ge 0\\\\ -x & x<0\\end{cases}" },
      { label: "Difference distance", latex: "|a-b|=\\sqrt{(a-b)^2}" },
    ],
    example: "|−7.25| = 7.25. |3 − 11| = |−8| = 8.",
    interpretation: ["|x| ≥ 0 always.", "|x| = 0 iff x = 0."],
    tips: ["|x| = |−x|.", "Inequalities |x| < c become −c < x < c."],
    faq: [
      { q: "Absolute value of a complex number?", a: "This real calculator uses the real definition; complex modulus is different." },
      { q: "|−0|?", a: "Equals 0." },
      { q: "Solve |2x−1|=5?", a: "Split into 2x−1=5 or 2x−1=−5—use algebra tools for equation solving." },
    ],
    metaDescription:
      "Absolute value calculator: compute |x| for any real number—distance from zero for errors, differences, and piecewise math.",
    lead:
      "Strip the sign and keep the size—calculate absolute value instantly for distances, margins, and piecewise expressions.",
    references: [{ title: "Khan Academy — Absolute value" }],
  },

  "levenes-test-calculator": {
    overview:
      "Brown–Forsythe (Levene) assesses equality of variances across groups using absolute deviations from group medians. ANOVA and pooled t-tests assume homogeneity—this test flags when Welch or robust methods are safer.",
    whenToUse: "Use before one-way ANOVA or two-sample t when variances may differ with moderate non-normality.",
    howTo: ["Enter group samples.", "Run Levene.", "If p is small, prefer Welch t or Welch ANOVA."],
    formulas: [
      { label: "Levene statistic", latex: "W = \\dfrac{(N-k)\\sum n_j (\\bar{Z}_{j\\cdot}-\\bar{Z}_{\\cdot\\cdot})^2}{(k-1)\\sum\\sum (Z_{ij}-\\bar{Z}_{j\\cdot})^2}" },
      { label: "Z_{ij} (Brown–Forsythe)", latex: "Z_{ij}=|Y_{ij}-\\tilde{Y}_{j\\cdot}|" },
    ],
    example: "Two teaching methods: s₁=12, s₂=4 on n₁=n₂=20. Levene often yields p<0.05—use Welch two-sample t instead of pooled.",
    interpretation: ["Null: equal variances across groups.", "Levene is relatively robust to non-normality vs Bartlett."],
    tips: ["Visualize spreads with side-by-side boxplots anyway.", "Failure to reject does not prove equal variances—limited power."],
    faq: [
      { q: "Levene vs Bartlett?", a: "Bartlett needs near-normality; Levene is more robust." },
      { q: "More than two groups?", a: "Levene generalizes to k groups for ANOVA precondition checks." },
      { q: "What if unequal variances?", a: "Welch ANOVA, Games–Howell post hoc, or transformed data." },
    ],
    metaDescription:
      "Levene’s test for equal variances across groups—pre-check before ANOVA or pooled t with robust absolute-deviation statistic.",
    lead:
      "Test whether group spreads match before running ANOVA—Brown–Forsythe uses median-centered absolute deviations when normality is doubtful.",
    references: [{ title: "Levene, H. (1960). Robust tests for equality of variances." }],
  },

  "bartletts-test-calculator": {
    overview:
      "Bartlett’s test compares group variances under approximate normality by pooling within-group variances into a chi-square statistic. It is more powerful than Levene when normality holds but sensitive to heavy tails and outliers.",
    whenToUse: "Use as a homogeneity-of-variance check for ANOVA when QQ plots look normal and sample sizes are moderate.",
    howTo: ["Provide k group samples.", "Run Bartlett.", "If rejected, switch to Welch or robust tests."],
    formulas: [
      { label: "Bartlett χ²", latex: "\\chi^2 = \\dfrac{N}{k}\\ln s_p^2 - \\dfrac{1}{N}\\sum n_j \\ln s_j^2" },
      { label: "df", latex: "df = k-1" },
    ],
    example: "Three labs, each n=15 and nearly normal residuals: Bartlett p=0.28—fail to reject equal σ²; proceed to standard ANOVA cautiously.",
    interpretation: ["Significant χ² ⇒ evidence variances differ.", "Non-normal residuals inflate false positives."],
    tips: ["Pair with visual spread checks.", "Brown–Forsythe variant of Levene if outliers appear."],
    faq: [
      { q: "Bartlett with unequal n?", a: "Formula adjusts for group sizes; still needs normality." },
      { q: "Why not only Bartlett?", a: "Levene is safer under non-normal errors typical in applied work." },
      { q: "Impact on F-test?", a: "Unequal variances and unequal n bias ANOVA F—the direction depends on sample sizes." },
    ],
    metaDescription:
      "Bartlett’s test calculator: chi-square test of equal variances across normal groups—ANOVA homogeneity check when distributions look Gaussian.",
    lead:
      "Check homogeneity of variance with Bartlett’s test when residuals look normal—then decide whether standard ANOVA is defensible.",
    references: [{ title: "Bartlett, M. S. (1937). Properties of sufficiency and statistical tests." }],
  },

  "friedman-test-calculator": {
    overview:
      "The Friedman test is a nonparametric repeated-measures one-way ANOVA on ranks within each subject. It detects whether at least one treatment condition tends to produce higher ranked outcomes across blocks (people, plots, days).",
    whenToUse: "Use for k related samples per subject when normality or sphericity fails for repeated-measures ANOVA.",
    howTo: ["Enter k measurements per block.", "Calculate Friedman χ².", "Follow with Dunn or Wilcoxon post hoc if p is small."],
    formulas: [
      { label: "Friedman chi-square", latex: "\\chi_r^2 = \\dfrac{12}{nk(k+1)}\\sum R_j^2 - 3n(k+1)" },
      { label: "R_j", latex: "R_j = \\text{sum of ranks for condition }j" },
    ],
    example: "12 tasters rank 3 sauces (ranks 1–3 within taster; rank sums must total n·k(k+1)/2=72). Example R₁=30, R₂=24, R₃=18 → Friedman χ² is large and p<.05—sauce effects differ.",
    interpretation: ["Like Kruskal–Wallis but accounts for blocking.", "Significant ⇒ not all conditions same distribution."],
    tips: ["Break ties in ranks with average ranks.", "Report Kendall’s W for effect consistency across blocks."],
    faq: [
      { q: "Friedman vs repeated-measures ANOVA?", a: "ANOVA needs interval data and assumptions; Friedman uses ranks within subject." },
      { q: "Missing within block?", a: "Complete cases per block are required or use imputation methods outside this tool." },
      { q: "Post hoc?", a: "Dunn test with multiplicity control for pairwise condition comparisons." },
    ],
    metaDescription:
      "Friedman test calculator: nonparametric repeated-measures comparison of ranks across three or more related conditions per subject.",
    lead:
      "Compare three or more matched measurements without normality—the Friedman test ranks within each subject like a nonparametric RM-ANOVA.",
    references: [{ title: "Friedman, M. (1937). The use of ranks to avoid the assumption of normality." }],
  },

  "dunns-test-calculator": {
    overview:
      "Dunn’s test performs pairwise Mann–Whitney comparisons after Kruskal–Wallis (or related settings), adjusting p-values for multiplicity via Bonferroni or Holm. It pinpoints which groups differ in location when the global rank test is significant.",
    whenToUse: "Use after rejecting Kruskal–Wallis/Friedman when you need which pair differs without assuming normality.",
    howTo: ["Run global nonparametric test first.", "Select Dunn post hoc with chosen adjustment.", "Read adjusted p per pair."],
    formulas: [
      { label: "Z statistic for pair", latex: "z_{ij}=\\dfrac{\\bar{R}_i-\\bar{R}_j}{\\sqrt{\\dfrac{N(N+1)}{12}\\left(\\frac{1}{n_i}+\\frac{1}{n_j}\\right)}}" },
    ],
    example: "Kruskal–Wallis p=0.003 on three clinics. Dunn: A vs B p_adj=0.45, A vs C p_adj=0.002, B vs C p_adj=0.08—A and C differ most.",
    interpretation: ["Adjusted p controls family-wise error.", "Non-significant global test makes post hoc questionable."],
    tips: ["Report median differences alongside p for clinical meaning.", "Tie handling affects mean ranks."],
    faq: [
      { q: "Dunn vs Tukey HSD?", a: "Tukey follows Gaussian ANOVA; Dunn follows rank-based omnibus tests." },
      { q: "After Friedman?", a: "Use Dunn-style comparisons on related measures if engine supports blocked design." },
      { q: "Which adjustment?", a: "Holm is less conservative than Bonferroni with same FWER control." },
    ],
    metaDescription:
      "Dunn’s test post hoc after Kruskal–Wallis: pairwise rank comparisons with multiplicity-adjusted p-values for nonparametric groups.",
    lead:
      "After a significant Kruskal–Wallis, Dunn’s test shows which group pairs differ on ranks—with p-values adjusted for multiple comparisons.",
    references: [{ title: "Dunn, O. J. (1964). Multiple comparisons using rank sums." }],
  },

  "simple-interest-calculator": {
    overview:
      "Simple interest grows linearly: interest = principal × annual rate × time, with no compounding on prior interest. Short-term notes, some student loan disclosures, and pawn transactions often quote simple interest for partial years.",
    whenToUse: "Use when interest accrues only on the original principal—not for mortgages or savings with periodic compounding.",
    howTo: ["Enter principal P, annual rate r (decimal or %), time t in years.", "Calculate interest I and amount A = P + I."],
    formulas: [
      { label: "Interest", latex: "I = P \\cdot r \\cdot t" },
      { label: "Amount", latex: "A = P + I = P(1 + rt)" },
    ],
    example: "P = $8,000, r = 6% per year, t = 1.5 years. I = 8000 × 0.06 × 1.5 = $720. A = $8,720.",
    interpretation: ["Total grows in a straight line with time under fixed r.", "Converting months: t = months/12."],
    tips: ["Bank accounts usually compound—don’t model checking with simple interest unless stated.", "Rate per period must match time units."],
    faq: [
      { q: "Simple vs compound?", a: "Simple ignores interest-on-interest; compound reinvests each period." },
      { q: "Daily simple interest loans?", a: "Use t = days/365 (or 360 per contract) with disclosed daily rate." },
      { q: "Effective rate?", a: "For multi-year simple, effective annual equals stated r only on the principal portion." },
    ],
    metaDescription:
      "Simple interest calculator: I = Prt and total amount for loans and notes without compounding—linear growth from principal.",
    lead:
      "Calculate simple interest on a principal with rate and time in years—linear growth with no compounding, ideal for short notes and disclosed APR splits.",
    references: [{ title: "CFPB — How interest rates work" }],
  },

  "compound-interest-calculator": {
    overview:
      "Compound interest reinvests earned interest so each period’s base grows: A = P(1 + r/n)^(nt) for n compounds per year. Savings APY, retirement accounts, and inflation projections depend on compounding frequency and contribution timing.",
    whenToUse: "Use for multi-period growth with reinvestment—not for simple-interest-only contracts.",
    howTo: ["Enter P, annual r, years t, compounding n per year.", "Optionally add periodic deposits if the tool supports them.", "Read future value and total interest earned."],
    formulas: [
      { label: "Compound amount", latex: "A = P\\left(1+\\dfrac{r}{n}\\right)^{nt}" },
      { label: "Continuous", latex: "A = Pe^{rt}" },
    ],
    example: "P = $5,000, r = 7% APR, n = 12 monthly, t = 10 years. A = 5000×(1 + 0.07/12)^(120) ≈ $10,048 versus $8,500 simple interest total.",
    interpretation: ["More frequent n increases effective yield at fixed nominal r.", "Longer t magnifies curvature vs simple interest."],
    tips: ["Use APY when quoting comparable products.", "Inflation-adjust returns for real purchasing power."],
    faq: [
      { q: "APR vs APY?", a: "APR is nominal; APY includes compounding within the year." },
      { q: "Rule of 72?", a: "Years to double ≈ 72/r(%)—quick mental check on compound growth." },
      { q: "Contributions at period end?", a: "Annuity formulas differ from lump-sum FV—use future-value calculator with deposits if needed." },
    ],
    metaDescription:
      "Compound interest calculator: future value with P(1+r/n)^(nt), monthly compounding example, and contrast with simple interest.",
    lead:
      "Project savings with compound interest—set principal, APR, compounding frequency, and years to see how reinvestment curves your balance upward.",
    references: [{ title: "Federal Reserve Education — Interest compounding" }],
  },

  "welch-anova-calculator": {
    overview:
      "Welch’s one-way ANOVA compares means across groups without assuming equal variances. It adjusts degrees of freedom with the Welch–Satterthwaite equation and uses a heteroscedastic F statistic—appropriate when Levene rejects homogeneity.",
    whenToUse: "Use instead of classical one-way ANOVA when group SDs differ materially or sample sizes are unbalanced.",
    howTo: ["Enter group values.", "Run Welch ANOVA.", "If significant, follow with Games–Howell (not Tukey assuming equal variance)."],
    formulas: [
      { label: "Welch F", latex: "F_W = \\dfrac{\\sum w_j (\\bar{x}_j-\\bar{x}_w)^2/(k-1)}{1+\\dfrac{2(k-2)}{k^2-1}\\sum\\frac{(1-w_j/W)^2}{n_j-1}}" },
      { label: "Weight", latex: "w_j = n_j / s_j^2" },
    ],
    example: "Three vendors: n=10,12,8 with s=5,15,6. Classical ANOVA may mislead; Welch F might stay significant only for the widest-separated means with df≈14.2.",
    interpretation: ["Significant Welch F ⇒ at least one group mean differs.", "Does not identify which pair—need post hoc."],
    tips: ["Report group SDs in tables.", "Transform or use robust methods if outliers dominate."],
    faq: [
      { q: "Welch vs Brown–Forsythe?", a: "Brown–Forsythe adjusts one-way F using medians; Welch uses unequal-variance means test." },
      { q: "Two groups only?", a: "Welch two-sample t is the pairwise analogue." },
      { q: "Normality still needed?", a: "Means test is somewhat robust; heavy violations favor Kruskal–Wallis." },
    ],
    metaDescription:
      "Welch ANOVA calculator: one-way comparison of means with unequal variances and Welch–Satterthwaite degrees of freedom.",
    lead:
      "Run ANOVA when group variances are unequal—Welch’s F avoids the homogeneity assumption that classic one-way ANOVA requires.",
    references: [{ title: "Welch, B. L. (1951). On the comparison of several mean values." }],
  },

  "tukeys-hsd-test-calculator": {
    overview:
      "Tukey’s Honestly Significant Difference test compares all pairwise group means after a significant one-way ANOVA while controlling family-wise error. It uses the studentized range distribution with pooled MS_error from equal-variance ANOVA.",
    whenToUse: "Use after rejecting one-way ANOVA when variances and n are reasonably balanced—not after Welch without Games–Howell.",
    howTo: ["Have ANOVA output (MS_error, df_error, group means, n).", "Run Tukey HSD.", "Read simultaneous CIs for μᵢ−μⱼ."],
    formulas: [
      { label: "HSD critical", latex: "q_{\\alpha,k,df}\\cdot\\sqrt{\\dfrac{MS_E}{n}}" },
      { label: "Pair difference", latex: "\\bar{x}_i-\\bar{x}_j" },
    ],
    example: "Four class sections after ANOVA p=0.01: HSD shows A vs C diff 8.2 points exceeds HSD=5.9; B vs C does not.",
    interpretation: ["Non-overlapping CI for pair ⇒ significant at family α.", "Conservative when group sizes differ widely."],
    tips: ["Plot means with Tukey CIs for communication.", "If variances unequal, switch post hoc method."],
    faq: [
      { q: "Tukey without ANOVA significance?", a: "Follow-up is best justified when omnibus F rejects—though all-pairs CI is still valid as estimation." },
      { q: "Tukey vs Bonferroni t?", a: "Tukey is tailored for all pairwise means; Bonferroni is more general but conservative." },
      { q: "Unequal n?", a: "Use Tukey–Kramer adjustment if engine supports unbalanced n." },
    ],
    metaDescription:
      "Tukey HSD test calculator: pairwise mean comparisons after one-way ANOVA with studentized range and simultaneous confidence intervals.",
    lead:
      "After ANOVA finds a difference somewhere, Tukey HSD tells you which group means differ—all pairs with family-wise error control.",
    references: [{ title: "Tukey, J. W. (1953). The problem of multiple comparisons." }],
  },

  "ancova-calculator": {
    overview:
      "ANCOVA blends ANOVA with regression: compare group means of an outcome Y after adjusting for a continuous covariate X (baseline score, age, batch). Treatment effect is the difference among least-squares adjusted means at a common covariate level.",
    whenToUse: "Use in randomized trials with baseline measurements or observational group comparisons needing adjustment.",
    howTo: ["Enter group factor, outcome Y, covariate X.", "Check interaction (group×X) for parallel slopes.", "Read F for group after adjustment."],
    formulas: [
      { label: "Model", latex: "Y_{ij}=\\mu+\\alpha_j+\\beta X_{ij}+\\varepsilon_{ij}" },
      { label: "Adjusted mean", latex: "\\bar{Y}^*_j=\\bar{Y}_j-\\hat{\\beta}(\\bar{X}_j-\\bar{X}_{\\cdot\\cdot})" },
    ],
    example: "Training groups on post-test with pre-test covariate: raw means differ 5 points; adjusted treatment effect 3.2 points, p=0.04 after controlling pre-test.",
    interpretation: ["Parallel slopes assumption critical—test interaction first.", "Covariate should relate to Y and not be on causal path only."],
    tips: ["Center X for interpretable intercepts.", "Outliers in X leverage can distort β."],
    faq: [
      { q: "ANCOVA vs change scores?", a: "ANCOVA on post adjusting baseline is often more powerful than post minus pre when baseline measurement error exists." },
      { q: "Non-random assignment?", a: "ANCOVA does not fix confounding—causal claims need design." },
      { q: "Multiple covariates?", a: "Extend to multivariate ANCOVA or multiple regression with factors." },
    ],
    metaDescription:
      "ANCOVA calculator: compare group means adjusting for a covariate—adjusted treatment effects and parallel slopes checklist.",
    lead:
      "Compare treatments on an outcome while controlling a baseline covariate—ANCOVA estimates adjusted group means and cleaner treatment effects.",
    references: [{ title: "Miller & Chapman (2001) — Misunderstanding analysis of covariance." }],
  },

  "force-calculator": {
    overview:
      "Newton’s second law links net force, mass, and acceleration: F = ma in SI (newtons = kg·m/s²). The force calculator solves for any one variable given the other two, useful for introductory mechanics labs and free-body diagrams.",
    whenToUse: "Use for constant-acceleration point masses—not for rotating systems without including torque separately.",
    howTo: ["Enter any two of F, m, a.", "Solve the third.", "Keep units consistent (SI preferred)."],
    formulas: [
      { label: "Newton II", latex: "F = m a" },
      { label: "Solve mass", latex: "m = F/a" },
      { label: "Solve acceleration", latex: "a = F/m" },
    ],
    example: "Push a 12 kg crate with net 48 N. a = 48/12 = 4 m/s². Weight mg ≈ 117.6 N downward—distinct from applied horizontal F.",
    interpretation: ["Net force determines acceleration direction.", "Weight W = mg is a specific force near Earth surface."],
    tips: ["Convert grams to kg before calculating.", "Include friction in net F if the scenario describes it."],
    faq: [
      { q: "Force vs weight?", a: "Weight is gravitational force; F=ma uses net force along motion." },
      { q: "Imperial units?", a: "Use lb only with caution—engineering uses lbf with consistent slugs or convert to SI." },
      { q: "Multiple forces?", a: "Sum vector components first, then apply F=ma to the net." },
    ],
    metaDescription:
      "Force calculator F = ma: solve for newtons, mass, or acceleration in SI units for mechanics homework and free-body problems.",
    lead:
      "Apply Newton’s second law—enter any two of force, mass, and acceleration to solve the third with SI newtons and kg.",
    references: [{ title: "NIST SP 811 — SI units" }, { title: "Halliday, Resnick, Krane — Physics" }],
  },

  "ideal-gas-law-calculator": {
    overview:
      "The ideal gas law PV = nRT relates pressure P, volume V, moles n, temperature T, and gas constant R for many gases at moderate conditions. Hold any three variables to solve the fourth for stoichiometry and balloon/ cylinder estimates.",
    whenToUse: "Use when gas behaves ideally (low pressure, not near condensation)—not for extreme high P without real-gas correction.",
    howTo: ["Pick known variables with consistent units.", "Use R matching unit set (L·atm, J, etc.).", "Solve unknown and check STP if comparing."],
    formulas: [
      { label: "Ideal gas", latex: "P V = n R T" },
      { label: "STP hint", latex: "T=273.15\\text{ K},\\; P=1\\text{ atm},\\; V_m\\approx 22.414\\text{ L/mol}" },
    ],
    example: "n = 2.00 mol in 10.0 L at 25°C = 298.15 K. P = nRT/V = (2)(0.082057)(298.15)/10.0 ≈ 4.89 atm using R in L·atm/(mol·K).",
    interpretation: ["T must be absolute (kelvin).", "Doubling moles at fixed V,T doubles pressure."],
    tips: ["Convert °C to K before any calc.", "Dalton’s law sums partial pressures of mixtures."],
    faq: [
      { q: "Which R value?", a: "0.082057 L·atm/(mol·K) with atm and liters; 8.314 J/(mol·K) with Pa and m³." },
      { q: "Is CO₂ ideal?", a: "Near STP approximations work in class; high pressure needs compressibility factor." },
      { q: "Density from ideal gas?", a: "ρ = PM/(RT) with molar mass M." },
    ],
    metaDescription:
      "Ideal gas law calculator PV = nRT: solve pressure, volume, moles, or temperature with consistent R and kelvin temperature.",
    lead:
      "Solve PV = nRT for the missing gas variable—pressure, volume, moles, or temperature—with unit-aware R for chemistry and physics.",
    references: [{ title: "IUPAC — STP conventions" }],
  },

  "percentage-increase-calculator": {
    overview:
      "Percentage increase scales a base value by (1 + p/100). It answers “what is value after a p% markup?” distinct from percent change between two observed values.",
    whenToUse: "Use when applying a known percent markup to price, salary, or budget—not when inferring percent change from old and new.",
    howTo: ["Enter original value and increase percent.", "Calculate new value and absolute increase.", "Verify whether percent is markup on cost or margin on price if financial."],
    formulas: [
      { label: "New value", latex: "V_{\\text{new}} = V_{\\text{old}}\\left(1+\\dfrac{p}{100}\\right)" },
      { label: "Absolute increase", latex: "\\Delta V = V_{\\text{old}}\\cdot\\dfrac{p}{100}" },
    ],
    example: "Salary $52,000 with 4.5% raise: new = 52000×1.045 = $54,340; increase $2,340.",
    interpretation: ["Repeated +p% applies multiplicatively each period (compound), not additive.", "Negative p models decrease."],
    tips: ["Retail markup % is on cost; margin % is on selling price—don’t interchange.", "Round currency to cents last."],
    faq: [
      { q: "Increase vs percent change?", a: "Increase applies p to a base; percent change compares two outcomes (new−old)/old." },
      { q: "Tax included?", a: "This is gross scaling; add tax separately unless p already includes it." },
      { q: "Stacked increases?", a: "10% then 5% is 1.10×1.05, not 15% total." },
    ],
    metaDescription:
      "Percentage increase calculator: raise a value by p percent—new amount and dollar increase for salaries, prices, and budgets.",
    lead:
      "Apply a percent increase to any starting amount—see the new total and how many dollars were added without reverse-engineering percent change.",
    references: [{ title: "OpenStax — Percent increase and decrease" }],
  },

  "percent-difference-calculator": {
    overview:
      "Percent difference compares two values of the same kind using the average as reference: |V₁−V₂| / ((V₁+V₂)/2) × 100%. Lab comparisons and instrument agreement reports use it when neither value is a privileged “reference.”",
    whenToUse: "Use for symmetric comparison of two measurements—not for before/after percent change where the baseline is old value.",
    howTo: ["Enter V₁ and V₂.", "Read percent difference.", "Compare against lab tolerance spec."],
    formulas: [
      { label: "Percent difference", latex: "\\%\\,\\text{diff} = \\dfrac{|V_1-V_2|}{\\dfrac{V_1+V_2}{2}}\\times 100\\%" },
    ],
    example: "Gauge A 101.2 mm, gauge B 99.1 mm. Average 100.15. % diff = |2.1|/100.15×100 ≈ 2.10%.",
    interpretation: ["Zero only if values match.", "Uses mean denominator—differs from percent error vs theoretical."],
    tips: ["For reference vs measured, use percent error instead.", "Small denominators inflate %—report raw difference too."],
    faq: [
      { q: "Percent difference vs percent error?", a: "Error needs a accepted true value; difference symmetrically averages the two." },
      { q: "Negative values?", a: "Magnitude in numerator; ensure average denominator sign handled per tool definition." },
      { q: "Three instruments?", a: "Compare pairs pairwise or use ANOVA on measurements." },
    ],
    metaDescription:
      "Percent difference calculator: symmetric percent gap between two values using the average denominator—lab and gauge agreement.",
    lead:
      "Compare two measurements without picking a reference—percent difference uses their average as the baseline for agreement checks.",
    references: [{ title: "ASTM E177 — Use of terms precision and bias" }],
  },

  "prime-number-checker": {
    overview:
      "A prime has exactly two positive divisors: 1 and itself. Trial division through ⌊√n⌋ definitively tests primality for integers used in homework and casual crypto demos.",
    whenToUse: "Use to verify primality quickly—not for factorization of composites (use prime factors tool).",
    howTo: ["Enter integer n.", "Get Yes/No.", "For No, factor elsewhere."],
    formulas: [
      { label: "Primality", latex: "n>1\\text{ prime}\\iff\\forall d\\in[2,\\lfloor\\sqrt{n}\\rfloor],\\; n\\bmod d\\neq 0" },
    ],
    example: "89 is prime (no divisor ≤ 9). 87 = 3×29 is composite.",
    interpretation: ["2 is the only even prime.", "1 is neither prime nor composite by modern convention."],
    tips: ["Very large n needs advanced tests—this tool targets practical school-sized inputs."],
    faq: [
      { q: "Is 2 prime?", a: "Yes." },
      { q: "Negative primes?", a: "Primality is defined for positive integers >1 here." },
      { q: "Probability a random integer is prime?", a: "Roughly ~1/ln(n) for large n (Prime Number Theorem intuition)." },
    ],
    metaDescription:
      "Prime number checker: instant Yes/No primality test by trial division up to square root for integers in homework range.",
    lead:
      "Type any integer to learn if it is prime—trial division through √n gives a definitive classroom-scale answer in one step.",
    references: [{ title: "Hardy & Wright, An Introduction to the Theory of Numbers" }],
  },

  "fraction-calculator": {
    overview:
      "The fraction calculator adds, subtracts, multiplies, or divides two rational numbers and simplifies by GCD. It keeps exact rational arithmetic instead of rounding decimals prematurely.",
    whenToUse: "Use for rational homework operations; for decimal conversion use fraction-to-decimal tools.",
    howTo: ["Enter numerators/denominators.", "Pick operation.", "Read simplified result and mixed number if shown."],
    formulas: [
      { label: "Add", latex: "\\dfrac{a}{b}+\\dfrac{c}{d}=\\dfrac{ad+bc}{bd}" },
      { label: "Multiply", latex: "\\dfrac{a}{b}\\cdot\\dfrac{c}{d}=\\dfrac{ac}{bd}" },
      { label: "Divide", latex: "\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{ad}{bc}" },
    ],
    example: "3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12.",
    interpretation: ["Denominator cannot be zero.", "Sign may be carried on numerator after simplify."],
    tips: ["Cross-cancel before multiplying.", "Improper results display as mixed when enabled."],
    faq: [
      { q: "Unlike denominators?", a: "Find LCD via product or lcm for add/subtract." },
      { q: "Zero numerator?", a: "Gives 0 for nonzero denominator." },
      { q: "Large numerators?", a: "GCD step prevents overflow in display." },
    ],
    metaDescription:
      "Fraction calculator: add, subtract, multiply, divide two fractions and simplify—exact rational results with mixed-number display.",
    lead:
      "Run fraction arithmetic with automatic simplification—pick an operation on two fractions and get an exact reduced answer.",
    references: [{ title: "NCTM — Developing fraction understanding" }],
  },

  "normal-distribution-calculator": {
    overview:
      "The normal distribution N(μ, σ²) models many aggregate phenomena. PDF f(x), CDF Φ(z), and z-scores standardize values for probability between bounds and quantile lookup.",
    whenToUse: "Use when data are approximately normal or when CLT justifies mean modeling with known σ or large n.",
    howTo: ["Enter μ, σ, and x or probability.", "Choose PDF, CDF, or inverse CDF.", "Read z and tail probabilities."],
    formulas: [
      { label: "PDF", latex: "f(x)=\\dfrac{1}{\\sqrt{2\\pi}\\sigma}\\exp\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)" },
      { label: "Standardize", latex: "z=\\dfrac{x-\\mu}{\\sigma}" },
      { label: "CDF", latex: "P(X\\le x)=\\Phi(z)" },
    ],
    example: "μ=100, σ=15. P(X≤115)=Φ((115−100)/15)=Φ(1)≈0.8413. P(85≤X≤115)≈0.6827 (empirical rule band).",
    interpretation: ["Total area under PDF = 1.", "Symmetry: Φ(−z)=1−Φ(z)." ],
    tips: ["Use log-normal if data are multiplicative positive skew.", "Check QQ plot before trusting normality on small n."],
    faq: [
      { q: "Normal vs t?", a: "t replaces σ with s and heavier tails for small samples." },
      { q: "Bivariate normal?", a: "This tool is univariate; correlation needs joint model." },
      { q: "Discrete data?", a: "Continuity correction bridges to binomial approximations." },
    ],
    metaDescription:
      "Normal distribution calculator: PDF, CDF, z-scores, and probabilities between bounds for Gaussian μ and σ.",
    lead:
      "Compute normal probabilities and z-scores—enter mean and standard deviation to find tail areas or values for a given percentile.",
    references: [{ title: "Abramowitz & Stegun — Handbook of Mathematical Functions" }],
  },

  "p-value-calculator": {
    overview:
      "A p-value is the probability, if the null is true, of observing a test statistic at least as extreme as the data. This tool converts z, t, F, or χ² statistics into one- or two-tailed p-values for quick inference checks.",
    whenToUse: "Use when you already computed a test statistic—not as a substitute for study design or effect sizes.",
    howTo: ["Choose distribution.", "Enter statistic and df if needed.", "Select tail.", "Read p."],
    formulas: [
      { label: "Two-sided z", latex: "p = 2\\cdot(1-\\Phi(|z|))" },
      { label: "One-sided t", latex: "p = 1-F_t(t_{\\text{obs}};\\,df)" },
    ],
    example: "t = 2.45, df = 18 two-sided: p ≈ 0.024. z = 1.96 two-sided p = 0.05 exactly at boundary.",
    interpretation: ["Low p is evidence against null, not proof of effect size.", "p depends on sample size even for tiny effects."],
    tips: ["Pre-register one- vs two-sided.", "Report exact p when possible, not only p<0.05."],
    faq: [
      { q: "Can p-value prove H₀?", a: "No—non-significance is not proof of null; consider equivalence testing." },
      { q: "p-hacking?", a: "Multiple looks inflate false positives—adjust or preregister." },
      { q: "Bayesian alternative?", a: "Bayes factors quantify evidence differently—not interchangeable with p." },
    ],
    metaDescription:
      "P-value calculator: convert z, t, chi-square, or F test statistics to one- and two-tailed p-values with degrees of freedom.",
    lead:
      "Turn a test statistic into a p-value—pick the distribution, degrees of freedom, and tail to complete inference after z, t, F, or chi-square.",
    references: [{ title: "ASA Statement on p-Values (2016)" }],
  },

  "critical-value-calculator": {
    overview:
      "Critical values cut off rejection regions for z, t, F, and χ² tests at chosen α. Compare |t_obs| to t_crit or F_obs to F_crit to make decisions without integrating by hand.",
    whenToUse: "Use when learning hypothesis testing or verifying software table entries.",
    howTo: ["Select distribution and α.", "Enter df (and F numerator/denominator if needed).", "Read critical value(s)." ],
    formulas: [
      { label: "Two-sided z", latex: "z_{\\alpha/2}\\text{ e.g. }1.96\\text{ at }\\alpha=0.05" },
      { label: "t", latex: "t_{\\alpha,\\,df}" },
      { label: "F", latex: "F_{\\alpha,\\,df_1,df_2}" },
    ],
    example: "t two-sided α=0.05, df=20: t_crit≈±2.086. If |t_obs|=2.5, reject H₀.",
    interpretation: ["One-sided uses α not α/2 for z or t.", "Larger df → t approaches z."],
    tips: ["Match test tail to critical region.", "Confidence intervals use same t_crit as two-sided mean test."],
    faq: [
      { q: "Why 1.96?", a: "Standard normal 97.5th percentile for central 95%." },
      { q: "χ² one-sided?", a: "Variance tests often use upper-tail χ² critical values." },
      { q: "Sample size planning?", a: "Power analysis finds critical region and noncentrality—related but separate tool." },
    ],
    metaDescription:
      "Critical value calculator: z, t, F, and chi-square critical points at common alpha levels for hypothesis test rejection regions.",
    lead:
      "Look up critical values for z, t, F, and chi-square tests—match your alpha and degrees of freedom to draw rejection regions quickly.",
    references: [{ title: "NIST Engineering Statistics — Critical values" }],
  },

  "temperature-converter": {
    overview:
      "Temperature conversion moves between Celsius, Fahrenheit, kelvin, and Rankine with linear offsets and scaling. Water freezes at 0°C = 32°F = 273.15 K; only kelvin and Rankine share absolute zero at 0.",
    whenToUse: "Use for recipes, weather, lab notebooks, or thermodynamics homework crossing scales.",
    howTo: ["Enter value and source scale.", "Select target scale(s).", "Read converted temperatures."],
    formulas: [
      { label: "°C to °F", latex: "F = \\dfrac{9}{5}C + 32" },
      { label: "K to °C", latex: "C = K - 273.15" },
      { label: "°F to R", latex: "R = F + 459.67" },
    ],
    example: "Bake at 350°F: C = (350−32)×5/9 ≈ 176.7°C. Body 37°C ≈ 98.6°F.",
    interpretation: ["A 1°C change equals a 1 K change in size; °F steps are 5/9 as large.", "Negative Celsius exists; kelvin does not go below 0."],
    tips: ["In science, store kelvin for formulas like ideal gas.", "Rankine is Fahrenheit-based absolute scale."],
    faq: [
      { q: "Why 273.15?", a: "Celsius–kelvin offset by defined triple point of water (historical SI)." },
      { q: "Convert °F to K directly?", a: "K = (F−32)×5/9 + 273.15." },
      { q: "Room temperature?", a: "Roughly 20–22°C = 68–72°F." },
    ],
    metaDescription:
      "Temperature converter: Celsius, Fahrenheit, kelvin, and Rankine with formulas—kitchen, weather, and lab scale changes.",
    lead:
      "Convert temperatures across Celsius, Fahrenheit, kelvin, and Rankine—linear formulas with 273.15 K offset and °F anchors baked in.",
    references: [{ title: "BIPM — SI brochure (kelvin)" }],
  },

  "roman-numeral-converter": {
    overview:
      "Roman numerals represent integers with additive symbols I, V, X, L, C, D, M and subtractive pairs (IV, IX, XL, etc.). Converters parse bidirectional rules for clock faces, outlines, and heritage dates.",
    whenToUse: "Use for chapter labels, Super Bowl style numbers, or validating manuscript front matter—not for arithmetic.",
    howTo: ["Enter Arabic integer or Roman string.", "Convert.", "Reject strings with disallowed repeats (e.g., more than three I in a row)."],
    formulas: [
      { label: "Value map", latex: "I=1,\\;V=5,\\;X=10,\\;L=50,\\;C=100,\\;D=500,\\;M=1000" },
      { label: "Subtractive", latex: "IV=4,\\;IX=9,\\;XL=40,\\;XC=90,\\;CD=400,\\;CM=900" },
    ],
    example: "2024 = MMXXIV (M+M + XX + IV). 49 = XLIX not IL (classical subtractive form).",
    interpretation: ["Roman has no zero symbol—use 'N' only in special contexts.", "Modern standards limit subtractive to one smaller symbol before a larger."],
    tips: ["Uppercase only in strict mode.", "Unicode has single glyph Ⅳ but concatenated IV is standard."],
    faq: [
      { q: "Largest typical Roman?", a: "Practical notation repeats M; vinculum for thousands is archaic." },
      { q: "Is IIII on clocks?", a: "Typographic tradition, not mathematical rule." },
      { q: "Negative numbers?", a: "Not represented in classical Roman system." },
    ],
    metaDescription:
      "Roman numeral converter: translate integers to Roman symbols and back with standard subtractive notation IV, IX, XL, and more.",
    lead:
      "Switch between Arabic integers and Roman numerals—MMXXIV, chapter IV, or Super Bowl labels with standard subtractive rules.",
    references: [{ title: "Unicode TR35 — Roman numeral guidance" }],
  },

  "dice-roller": {
    overview:
      "A dice roller simulates rolling N dice with S sides each (NdS), sums faces, and shows individual outcomes. Uniform fair dice assign probability 1/S per face on each die—useful for tabletop games and probability demos.",
    whenToUse: "Use for D&D checks, board games, or classroom experiments—not for cryptographic randomness.",
    howTo: ["Set count N and sides S (e.g., 2d6).", "Roll.", "Record sum and optional individual faces."],
    formulas: [
      { label: "Single die PMF", latex: "P(X=k)=\\dfrac{1}{S},\\;k=1,\\ldots,S" },
      { label: "Expected sum NdS", latex: "E[\\text{sum}]=N\\cdot\\dfrac{S+1}{2}" },
    ],
    example: "2d6: roll 4 and 6 → sum 10. Expected sum 7; max 12, min 2.",
    interpretation: ["More dice create triangular-ish sum distributions peaked near the mean.", "Loaded dice are not modeled unless tool specifies bias."],
    tips: ["d20 critical hits are probability 1/20 per roll.", "Seed or log rolls if auditing a game session."],
    faq: [
      { q: "3d6 vs 1d18?", a: "Different distributions—3d6 clusters near 10–11; 1d18 is flat." },
      { q: "Exploding dice?", a: "Not default—reroll max faces only if house rules add that module." },
      { q: "Percentile dice?", a: "Often 1d100 or 2d10 tens/ones—pick S=100 or dedicated mode." },
    ],
    metaDescription:
      "Dice roller: simulate NdS fair dice, show individual faces and sum—2d6, d20, and custom sides for games and probability.",
    lead:
      "Roll any number of fair polyhedral dice—set NdS, see each face and the total for tabletop play or classroom probability demos.",
    references: [{ title: "Feller — Introduction to Probability, discrete uniform sums" }],
  },

  "batting-average-calculator": {
    overview:
      "Batting average is hits divided by at-bats (H/AB), rounded to three decimals in baseball tradition. A .300 line means 3 hits per 10 official at-bats, excluding walks and sacrifices from the denominator.",
    whenToUse: "Use when updating season stats from game logs—not for on-base percentage (needs plate appearances).",
    howTo: ["Enter hits H and at-bats AB.", "Calculate AVG.", "Compare to season benchmarks."],
    formulas: [
      { label: "Batting average", latex: "\\mathrm{AVG}=\\dfrac{H}{AB}" },
      { label: "Display", latex: "\\text{truncate or round to 3 decimals (e.g. }0.278\\text{)}" },
    ],
    example: "After a week: 14 hits in 52 at-bats. AVG = 14/52 = 0.269 ≈ .269. Two more singles in 4 AB → 16/56 ≈ .286.",
    interpretation: [".250 is near league median historically; .300 is strong.", "Small AB makes AVG volatile early in season."],
    tips: ["Do not count walks in AB.", "Use OBP slugging tools for fuller hitter profile."],
    faq: [
      { q: "Sacrifice bunt in AB?", a: "Sacrifice does not count as AB—only H and AB rules matter here." },
      { q: "1.000 average?", a: "Possible briefly with 1 hit in 1 AB—regresses with volume." },
      { q: "Softball vs baseball?", a: "Same H/AB definition; competition level changes typical ranges." },
    ],
    metaDescription:
      "Batting average calculator: hits divided by at-bats to three decimals—update H/AB for baseball and softball stat lines.",
    lead:
      "Compute batting average from hits and at-bats—classic H/AB to three decimal places for tracking hitters through the season.",
    references: [{ title: "MLB Official Baseball Rules — scoring (at-bats)" }, { title: "Baseball-Reference glossary" }],
  },
};

export function getSlugGuide(slug: string): SlugGuide | undefined {
  const base = guidesBySlug[slug];
  const cluster = clusterSlugGuides[slug];
  if (!base && !cluster) return undefined;
  return { ...base, ...cluster };
}