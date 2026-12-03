import type { CalculatorGuideContent } from "./types";

/** Engine-level overviews for tools that previously fell back to templated copy. */
export const fallbackEngineGuides: Record<string, Partial<CalculatorGuideContent>> = {
  "ab-test": {
    overview: "The A/B testing calculator compares conversion rates between two arms, reporting lift, pooled or unpooled uncertainty, and a significance read against your α. It targets binomial outcomes such as click-through or signup rates per visitor.",
    whenToUse: "Use when each arm has successes and trials and you need a quick two-proportion test before deeper modeling.",
    formulas: [
          {
                "label": "Pooled proportion",
                "latex": "\\hat{p}=\\dfrac{x_1+x_2}{n_1+n_2}"
          }
    ],
  },

  "acre-sqft": {
    overview: "Acres to Square Feet estimates acres to ft² from the length, width, depth, or radius fields labeled on the page. Outputs help order concrete, paint, or fill in supplier units after you verify on-site measurements.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "age-calc": {
    overview: "The age calculator finds exact age in years, months, and days between a birth date and an end date (usually today). It handles leap years and varying month lengths so legal-age and milestone checks do not rely on mental calendar math.",
    whenToUse: "Use when you need a precise age breakdown rather than a rough year difference.",
  },

  "amortization-schedule": {
    overview: "Amortization Schedule estimates payment breakdown and loan schedule preview from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Amortization Schedule when your question matches: Payment breakdown and loan schedule preview.",
  },

  "angle-convert": {
    overview: "Angle Converter converts degrees ↔ radians with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Angle Converter when your question matches: Degrees ↔ radians.",
  },

  "apr-ear": {
    overview: "The effective annual rate calculator converts a nominal APR with compounding periods per year into EAR—the true yearly cost of borrowing. Compare loans quoted with different compounding conventions on an apples-to-apples basis.",
    whenToUse: "Use when a lender quotes APR but you need the annually compounded equivalent rate.",
    formulas: [
          {
                "label": "EAR",
                "latex": "\\mathrm{EAR}=\\left(1+\\dfrac{r}{m}\\right)^{m}-1"
          }
    ],
  },

  "area-convert": {
    overview: "Area Converter converts m², ft², acres, hectares, and more with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Area Converter when your question matches: m², ft², acres, hectares, and more.",
  },

  "aspect-ratio": {
    overview: "The aspect ratio tool simplifies a width:height pair to smallest whole-number terms and reports decimal ratio. Designers use it to match video, screens, and print crops without guessing GCD reductions.",
    whenToUse: "Use when you have pixel or inch dimensions and need a reduced ratio for layouts.",
  },

  "basic-stats": {
    overview: "Basic statistics summarizes a numeric list in one pass: minimum, maximum, sum, count, mean, median, mode, sample standard deviation, and variance. It is the fast dashboard for homework sets before opening heavier descriptive or chart tools.",
    whenToUse: "Use when you need the usual center-and-spread bundle for a single sample without skewness or outlier tables.",
    formulas: [
          {
                "label": "Sample mean",
                "latex": "\\bar{x}=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i"
          }
    ],
  },

  "box-behnken": {
    overview: "Box–Behnken design planning counts runs for a response-surface design with three-level factors using the 3^n corner/edge scheme. It helps you budget lab trials when you need curvature estimates with fewer runs than a full factorial.",
    whenToUse: "Use when scaling a DoE past two levels but wanting smaller run counts than central composite designs.",
  },

  "cagr": {
    overview: "CAGR estimates compound annual growth rate from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use CAGR when your question matches: Compound annual growth rate.",
    formulas: [
          {
                "label": "CAGR",
                "latex": "\\mathrm{CAGR}=\\left(\\dfrac{V_f}{V_i}\\right)^{1/n}-1"
          }
    ],
  },

  "car-afford": {
    overview: "Car Affordability estimates loan amount from a target monthly payment from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Car Affordability when your question matches: Loan amount from a target monthly payment.",
  },

  "central-composite": {
    overview: "Central Composite Design helps plan CCD run counts for k factors before you run the study. Treat outputs as planning estimates—confirm aliasing, blocking, and power assumptions against your protocol.",
    whenToUse: "Use when scoping runs or allocation before collecting experimental data.",
  },

  "char-count": {
    overview: "The character counter tallies characters with and without spaces, word count, line count, and basic frequency summaries for pasted text. Writers and form validators use it to enforce length limits before publishing.",
    whenToUse: "Use when you need counts and top token frequencies from a block of prose or code.",
  },

  "cm-in": {
    overview: "The cm to Inches tool converts Centimeters to inches and feet using standard fixed ratios between the units on the form. Enter the value you have, choose direction if needed, and read the converted magnitude with labels—handy for specs, travel, and science units.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "coin-flip": {
    overview: "The coin flipper simulates fair Bernoulli tosses and counts heads versus tails over many trials. It demonstrates long-run frequencies near 50/50 and supports classroom experiments in basic probability.",
    whenToUse: "Use when you want reproducible simulated coin data rather than physical flips.",
  },

  "combinations": {
    overview: "The combinations calculator evaluates C(n,r)—ways to choose r distinct items from n without regard to order and without replacement. It underpins lottery odds, committee selection, and binomial coefficients.",
    whenToUse: "Use when order does not matter and items are not returned between draws.",
    formulas: [
          {
                "label": "Combinations",
                "latex": "\\binom{n}{r}=\\dfrac{n!}{r!(n-r)!}"
          }
    ],
  },

  "combinations-rep": {
    overview: "Combinations with replacement count multisets: C(n+r−1,r) ways to choose r items from n types when repeats are allowed and order is ignored. Stars-and-bars proofs connect this to distributing identical objects into bins.",
    whenToUse: "Use for sampling with replacement when only the multiset of types matters, not sequence.",
    formulas: [
          {
                "label": "Multiset count",
                "latex": "\\binom{n+r-1}{r}"
          }
    ],
  },

  "complete-square": {
    overview: "Completing the Square evaluates Rewrite ax²+bx+c in vertex form numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
    formulas: [
          {
                "label": "Vertex form",
                "latex": "a(x-h)^{2}+k"
          }
    ],
  },

  "concrete-volume": {
    overview: "The concrete calculator estimates how many cubic yards of ready-mix you need for a rectangular slab or pad. Enter length, width, and thickness; the tool converts inches to feet, multiplies for ft³, then divides by 27 for supplier-ready cubic yards.",
    whenToUse: "Use when budgeting a driveway section, sidewalk pour, or small foundation pad before calling the plant.",
    formulas: [
          {
                "label": "Cubic yards",
                "latex": "V_{\\mathrm{yd}^{3}}=\\dfrac{L\\,W\\,D_{\\mathrm{ft}}}{27}"
          }
    ],
  },

  "cube": {
    overview: "The cube calculator raises a real number to the third power: for input x it returns x³. Use it for volume scaling, polynomial terms, and quick checks when a spreadsheet is overkill.",
    whenToUse: "Use when you need an exact third power of a single value, including negatives and decimals.",
    formulas: [
          {
                "label": "Cube",
                "latex": "x^{3}"
          }
    ],
  },

  "cubic-eq": {
    overview: "Cubic Equation estimates Approximate roots of ax³+bx²+cx+d=0 from the length, width, depth, or radius fields labeled on the page. Outputs help order concrete, paint, or fill in supplier units after you verify on-site measurements.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
  },

  "cubic-feet": {
    overview: "The cubic feet calculator finds the volume of a box from length, width, and height, reporting cubic feet and often cubic yards for construction and moving estimates. It applies the same rectangular prism formula used for storage and shipping calculations.",
    whenToUse: "Use when you know three orthogonal dimensions and need ft³ (and often yd³) for material or capacity planning.",
    formulas: [
          {
                "label": "Box volume",
                "latex": "V=L\\times W\\times H"
          }
    ],
  },

  "cubic-yards": {
    overview: "The cubic yards calculator turns a rectangular prism’s length, width, and depth into volume in cubic yards—common for concrete, gravel, and bulk soil orders. Depth in inches is converted to feet before multiplying, then ft³ is divided by 27.",
    whenToUse: "Use before ordering poured concrete, fill, or mulch when the supplier quotes cubic yards.",
    formulas: [
          {
                "label": "Volume (ft³)",
                "latex": "V=L\\times W\\times D_{\\mathrm{ft}}"
          },
          {
                "label": "Cubic yards",
                "latex": "V_{\\mathrm{yd}^{3}}=\\dfrac{V_{\\mathrm{ft}^{3}}}{27}"
          }
    ],
  },

  "date-diff": {
    overview: "The date difference calculator counts the days between two calendar dates inclusively or exclusively as labeled. It accounts for leap years so contract timelines and eligibility windows stay consistent.",
    whenToUse: "Use when you need an exact day span between ISO-style dates.",
  },

  "day-of-week": {
    overview: "The day-of-the-week calculator returns the weekday name for any Gregorian calendar date using a consistent calendar algorithm. It answers scheduling questions without opening a paper calendar.",
    whenToUse: "Use when you know month-day-year and need the weekday for planning or trivia checks.",
  },

  "dec-to-frac": {
    overview: "Decimal to Fraction performs Approximate a decimal as a fraction with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "decimal-time": {
    overview: "Decimal to Time performs Convert decimal hours to H:MM with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use for calendar, duration, or clock-format conversions on the labeled fields.",
  },

  "decimal-to-percent": {
    overview: "Decimal to Percent performs Convert a decimal to a percentage with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when translating between percent, decimal, and fraction forms in one step.",
  },

  "declining-balance": {
    overview: "Declining Balance Depreciation estimates year-by-year declining-balance schedule from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Declining Balance Depreciation when your question matches: Year-by-year declining-balance schedule.",
  },

  "descriptive-full": {
    overview: "The descriptive statistics calculator extends the basic summary with skewness, kurtosis, outlier flags, and additional shape diagnostics for one numeric sample. Paste raw data to inspect symmetry, tail weight, and leverage points in one table.",
    whenToUse: "Use when a report or QA check needs shape statistics beyond mean and standard deviation alone.",
    formulas: [
          {
                "label": "Sample SD",
                "latex": "s=\\sqrt{\\dfrac{1}{n-1}\\sum_{i=1}^{n}(x_i-\\bar{x})^{2}}"
          }
    ],
  },

  "did": {
    overview: "Difference-in-differences estimates a causal treatment effect by comparing pre–post changes between treated and control groups. The DiD coefficient is the extra change in the treated group after policy, net of the counterfactual trend.",
    whenToUse: "Use when you have two periods and two groups and parallel trends in the pre period is plausible.",
    formulas: [
          {
                "label": "DiD effect",
                "latex": "\\hat{\\tau}=(\\bar{Y}_{T,\\mathrm{post}}-\\bar{Y}_{T,\\mathrm{pre}})-(\\bar{Y}_{C,\\mathrm{post}}-\\bar{Y}_{C,\\mathrm{pre}})"
          }
    ],
  },

  "diff-squares": {
    overview: "Difference of Squares evaluates a² − b² and factored form numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
    formulas: [
          {
                "label": "Difference of squares",
                "latex": "a^{2}-b^{2}=(a-b)(a+b)"
          }
    ],
  },

  "dot-product": {
    overview: "Dot Product evaluates Dot product of two vectors numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
    formulas: [
          {
                "label": "Dot product",
                "latex": "\\mathbf{u}\\cdot\\mathbf{v}=\\sum u_i v_i"
          }
    ],
  },

  "emi": {
    overview: "EMI estimates equated monthly installment for a loan from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use EMI when your question matches: Equated monthly installment for a loan.",
    formulas: [
          {
                "label": "EMI",
                "latex": "\\mathrm{EMI}=P\\dfrac{r(1+r)^{n}}{(1+r)^{n}-1}"
          }
    ],
  },

  "era-calc": {
    overview: "The ERA (earned run average) calculator converts innings pitched and earned runs allowed into the standard baseball ERA formula. Lower ERA means fewer earned runs per nine innings; use the inputs exactly as shown for scorebook stats.",
    whenToUse: "Use during season stat tracking when you have earned runs and innings pitched totals.",
  },

  "exp-reg": {
    overview: "Exponential regression fits y ≈ A·e^(bx) (or equivalent log-linear form) when the outcome multiplies across equal steps in x. Logging y often linearizes the relationship before estimating b and A.",
    whenToUse: "Use for growth or decay that appears straight on a semi-log plot rather than on ordinary axes.",
    formulas: [
          {
                "label": "Exponential model",
                "latex": "y=Ae^{bx}"
          }
    ],
  },

  "expanded-form": {
    overview: "Expanded Form handles Write a number in expanded form for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "exponent": {
    overview: "Exponent evaluates Compute base^exponent numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
    formulas: [
          {
                "label": "Power",
                "latex": "b^{a}"
          }
    ],
  },

  "factorial": {
    overview: "The factorial calculator evaluates n! as the product 1×2×…×n for nonnegative integers n, with 0! defined as 1. Counting problems and combinatorics formulas depend on factorials for permutations and combinations.",
    whenToUse: "Use for homework combinatorics, probability counts, or verifying n! before plugging into nCr or nPr.",
    formulas: [
          {
                "label": "Factorial",
                "latex": "n!=\\prod_{k=1}^{n}k\\quad(0!=1)"
          }
    ],
  },

  "factors": {
    overview: "Factors handles List all positive factors of n for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "feet-inches": {
    overview: "The Feet and Inches calculator convert between ft+in and total inches. Supply the labeled inputs, run Calculate, and read the primary result plus any step-by-step work before you rely on the figure in a report or purchase decision.",
    whenToUse: "Use when planning material quantities from on-site dimensions.",
  },

  "fibonacci": {
    overview: "The Fibonacci calculator lists terms of the Fibonacci sequence starting from F₀=0 and F₁=1, each term the sum of the two before it. It supports combinatorics examples and recursive pattern homework.",
    whenToUse: "Use when you need the first n Fibonacci numbers without hand recursion.",
  },

  "fleiss-kappa": {
    overview: "Fleiss’ kappa measures agreement among multiple raters on nominal categories beyond chance. Paste the rating matrix counted by subject and category to read κ and an interpretive note for multi-rater reliability studies.",
    whenToUse: "Use when three or more raters classify the same items into fixed categories.",
  },

  "frac-add": {
    overview: "Add Fractions performs Add two fractions and simplify with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-average": {
    overview: "Fractions Average performs Average two fractions and simplify the result with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-compare": {
    overview: "Compare Fractions performs Compare two fractions with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-div": {
    overview: "Divide Fractions performs Divide two fractions and simplify with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-mul": {
    overview: "Multiply Fractions performs Multiply two fractions and simplify with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-simplify": {
    overview: "Simplify Fractions performs Reduce a fraction to lowest terms with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-sub": {
    overview: "Subtract Fractions performs Subtract two fractions and simplify with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "frac-to-dec": {
    overview: "Fraction to Decimal performs Convert a fraction to decimal and percent with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "fraction-to-percent": {
    overview: "Fraction to Percent performs Convert a fraction to a percentage with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when translating between percent, decimal, and fraction forms in one step.",
  },

  "fractional-factorial": {
    overview: "Fractional factorial design planning estimates run counts for 2^(k−p) experiments that screen k factors at two levels with a fraction 1/2^p of the full factorial. It trades resolution for economy in early process exploration.",
    whenToUse: "Use when full 2^k runs are too costly and you can accept aliasing among main effects.",
    formulas: [
          {
                "label": "Run count",
                "latex": "N=2^{k-p}"
          }
    ],
  },

  "ft-m": {
    overview: "The Feet to Meters tool converts Feet to meters and centimeters using standard fixed ratios between the units on the form. Enter the value you have, choose direction if needed, and read the converted magnitude with labels—handy for specs, travel, and science units.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "future-value": {
    overview: "Future Value estimates fV of principal plus optional deposits from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Future Value when your question matches: FV of principal plus optional deposits.",
  },

  "gas-mileage": {
    overview: "Gas Mileage estimates mPG and cost per mile from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Gas Mileage when your question matches: MPG and cost per mile.",
  },

  "gcf": {
    overview: "GCF / GCD handles Greatest common factor of integers for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "geo-annulus": {
    overview: "Annulus computes Area of a ring between two radii for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-midpoint": {
    overview: "Midpoint computes Midpoint of a line segment for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-parallelogram": {
    overview: "Parallelogram computes Area from base and height for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-pythagorean": {
    overview: "Pythagorean Theorem computes Solve for hypotenuse or a leg for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
    formulas: [
          {
                "label": "Pythagorean",
                "latex": "c^{2}=a^{2}+b^{2}"
          }
    ],
  },

  "geo-rhombus": {
    overview: "Rhombus computes Area and side from diagonals for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-right-triangle": {
    overview: "Right Triangle computes Hypotenuse, area, and perimeter for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-slope": {
    overview: "Slope computes Slope and angle between two points for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-square": {
    overview: "Square computes Area, perimeter, and diagonal for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-trapezoid": {
    overview: "Trapezoid computes Area from bases and height for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
  },

  "geo-triangle": {
    overview: "Triangle (Heron) computes Area and perimeter from three sides for a standard plane figure when you supply the measurements requested on the form. Verify that height, base, and radii use the same length unit before comparing area to real-world surveys.",
    whenToUse: "Use when you have the labeled measurements for a standard plane figure.",
    formulas: [
          {
                "label": "Heron",
                "latex": "A=\\sqrt{s(s-a)(s-b)(s-c)}"
          }
    ],
  },

  "heart-rate-zone": {
    overview: "Target heart rate zones estimate training bands from age using Karvonen-style reserve formulas when you supply resting HR. Each zone is a percentage band of heart-rate reserve added to resting pulse for cardio programming.",
    whenToUse: "Use for fitness planning—not for diagnosing cardiac conditions.",
  },

  "hierarchical-cluster": {
    overview: "Hierarchical cluster analysis here uses agglomerative single-linkage clustering on a pasted distance or feature matrix. Starting with each point as its own cluster, it repeatedly merges the closest pair until the dendrogram structure is fixed.",
    whenToUse: "Use for teaching dendrograms or exploring how single linkage chains elongated clusters when minimum inter-cluster distance drives merges.",
    formulas: [
          {
                "label": "Single linkage distance",
                "latex": "d(C_i,C_j)=\\min_{x\\in C_i,y\\in C_j}\\|x-y\\|",
                "note": "Nearest-neighbor linkage; can produce chaining."
          }
    ],
  },

  "hourly-salary": {
    overview: "Hourly to Salary estimates hourly wage to annual salary from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Hourly to Salary when your question matches: hourly wage to annual salary.",
  },

  "hours-minutes": {
    overview: "Hours and minutes arithmetic adds or subtracts clock durations and normalizes carries past 60 minutes. Payroll and time-log corrections use it when start/stop times are not decimal hours.",
    whenToUse: "Use when combining shift segments that are still in H:MM format.",
  },

  "house-afford": {
    overview: "House Affordability estimates home price estimate from income and debts from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use House Affordability when your question matches: Home price estimate from income and debts.",
  },

  "improper-to-mixed": {
    overview: "Improper to Mixed performs Convert an improper fraction to a mixed number with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "in-cm": {
    overview: "The Inches to cm tool converts Inches to centimeters and millimeters using standard fixed ratios between the units on the form. Enter the value you have, choose direction if needed, and read the converted magnitude with labels—handy for specs, travel, and science units.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "inflation": {
    overview: "Inflation estimates future cost under constant inflation from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Inflation when your question matches: Future cost under constant inflation.",
  },

  "kg-lb": {
    overview: "The Kilograms to Pounds tool converts kg to lb using standard fixed ratios between the units on the form. Enter the value you have, choose direction if needed, and read the converted magnitude with labels—handy for specs, travel, and science units.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "km": {
    overview: "The Kaplan–Meier estimator builds a stepwise survival curve from time-to-event data with censoring. Each drop marks an observed failure; flat segments represent periods where censored subjects contribute risk but do not force an event.",
    whenToUse: "Use when some subjects are still at risk at study end or lost to follow-up before the event.",
    formulas: [
          {
                "label": "KM survival",
                "latex": "\\hat{S}(t)=\\prod_{t_i\\leq t}\\left(1-\\dfrac{d_i}{n_i}\\right)"
          }
    ],
  },

  "lb-kg": {
    overview: "The Pounds to Kilograms tool converts lb to kg using standard fixed ratios between the units on the form. Enter the value you have, choose direction if needed, and read the converted magnitude with labels—handy for specs, travel, and science units.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "lcm-calc": {
    overview: "LCM handles Least common multiple of integers for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "length-convert": {
    overview: "Length Converter converts m, km, cm, mm, mi, yd, ft, in with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Length Converter when your question matches: m, km, cm, mm, mi, yd, ft, in.",
  },

  "log-eq": {
    overview: "Logarithm evaluates log base b of a, plus ln and log10 numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
  },

  "log-reg": {
    overview: "Logistic regression models a binary outcome with a sigmoid link: P(y=1|x) = 1/(1+e^{-(a+bx)}). Coefficients are on the log-odds scale; exp(b) is the odds ratio per unit of x.",
    whenToUse: "Use for yes/no outcomes with one or more predictors when you need odds ratios, not just classification accuracy.",
    formulas: [
          {
                "label": "Logit",
                "latex": "\\log\\dfrac{p}{1-p}=a+bx"
          }
    ],
  },

  "lottery": {
    overview: "The lottery number generator draws unique integers within a chosen range without replacement, mimicking many ball-draw games. It is for casual play simulations—not for predicting real draws or bypassing lottery rules.",
    whenToUse: "Use when you need a quick unique number set for friendly pools or demos.",
  },

  "margin": {
    overview: "Profit Margin fits Margin from cost and selling price to pasted numeric columns by the method named on the form. Review coefficients, fit statistics, and residuals before extrapolating beyond the observed x range.",
    whenToUse: "Use for quick what-if estimates before relying on lender or tax authority quotes.",
  },

  "military-time": {
    overview: "The Military Time calculator convert between 12-hour and 24-hour time. Supply the labeled inputs, run Calculate, and read the primary result plus any step-by-step work before you rely on the figure in a report or purchase decision.",
    whenToUse: "Use for calendar, duration, or clock-format conversions on the labeled fields.",
  },

  "mixed-to-improper": {
    overview: "Mixed to Improper performs Convert a mixed number to an improper fraction with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when checking fraction arithmetic or format conversions by hand.",
  },

  "mlr": {
    overview: "Multiple linear regression fits y = β₀ + β₁x₁ + … + βₖxₖ by OLS on pasted rows with several predictors. Coefficients describe conditional associations holding other predictors fixed; check multicollinearity before interpreting individual βᵢ.",
    whenToUse: "Use when one outcome depends on two or more numeric or coded predictors in the same table.",
    formulas: [
          {
                "label": "Matrix form",
                "latex": "\\hat{\\boldsymbol{\\beta}}=(\\mathbf{X}^{\\top}\\mathbf{X})^{-1}\\mathbf{X}^{\\top}\\mathbf{y}"
          }
    ],
  },

  "modulo": {
    overview: "Modulo handles a mod b with quotient and remainder for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "mortgage-payment": {
    overview: "Mortgage Payment estimates home loan payment from price, down payment, and rate from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Mortgage Payment when your question matches: Home loan payment from price, down payment, and rate.",
  },

  "multifactorial": {
    overview: "Multifactorial n!!, n!!!, and higher multi-factorials multiply every r-th integer down from n (double factorial skips by two, and so on). They appear in semifactorial counting and physics formulas for even/odd integer products.",
    whenToUse: "Use when a problem states double or triple factorial notation rather than ordinary n!.",
    formulas: [
          {
                "label": "Double factorial",
                "latex": "n!!=\\begin{cases}n\\cdot(n-2)\\cdots 1 & n\\text{ odd}\\\\ n\\cdot(n-2)\\cdots 2 & n\\text{ even}\\end{cases}"
          }
    ],
  },

  "npv": {
    overview: "Net Present Value estimates nPV of a cash-flow series from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Net Present Value when your question matches: NPV of a cash-flow series.",
    formulas: [
          {
                "label": "NPV",
                "latex": "\\mathrm{NPV}=\\sum_{t}\\dfrac{C_t}{(1+r)^{t}}"
          }
    ],
  },

  "nth-root": {
    overview: "Nth Root evaluates Compute the n-th root of x numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
    formulas: [
          {
                "label": "Nth root",
                "latex": "x^{1/n}"
          }
    ],
  },

  "pace": {
    overview: "The pace calculator converts among pace per mile/km, speed, time, and distance for running or walking. Given any two of time, distance, and pace, it solves the third using consistent unit labels.",
    whenToUse: "Use when swapping between min/mile splits and mph for training logs.",
  },

  "paint-calc": {
    overview: "Paint estimates Gallons needed from area and coats from the length, width, depth, or radius fields labeled on the page. Outputs help order concrete, paint, or fill in supplier units after you verify on-site measurements.",
    whenToUse: "Use when planning material quantities from on-site dimensions.",
  },

  "pascal-triangle": {
    overview: "Pascal’s triangle builds rows of binomial coefficients C(n,k), each entry the sum of the two above it. The triangle links combinatorics, polynomial expansion, and probability for small n.",
    whenToUse: "Use when you need coefficient rows for binomial expansions or n choose k tables.",
    formulas: [
          {
                "label": "Pascal rule",
                "latex": "\\binom{n}{k}=\\binom{n-1}{k-1}+\\binom{n-1}{k}"
          }
    ],
  },

  "password-gen": {
    overview: "The password generator assembles random character strings from length and charset options you select. Outputs are for examples and rotation reminders—use a trusted manager for production secrets.",
    whenToUse: "Use when you need a one-off random string sample with chosen complexity rules.",
  },

  "percent-decrease": {
    overview: "Percentage Decrease performs Decrease a value by a given percent with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when translating between percent, decimal, and fraction forms in one step.",
  },

  "percent-to-decimal": {
    overview: "Percent to Decimal performs Convert a percentage to a decimal with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when translating between percent, decimal, and fraction forms in one step.",
  },

  "percent-to-fraction": {
    overview: "Percent to Fraction performs Convert a percentage to a simplified fraction with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when translating between percent, decimal, and fraction forms in one step.",
  },

  "percent-tolerance": {
    overview: "Percent Tolerance performs Check whether a measurement is within tolerance with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use when translating between percent, decimal, and fraction forms in one step.",
  },

  "permutations": {
    overview: "The permutations calculator returns P(n,r)—the number of ordered r-tuples of distinct items chosen from n without replacement. It answers seating charts, ranking problems, and password counts without repeated symbols.",
    whenToUse: "Use when order matters and each chosen item is used at most once.",
    formulas: [
          {
                "label": "Permutations",
                "latex": "P(n,r)=\\dfrac{n!}{(n-r)!}"
          }
    ],
  },

  "permutations-circular": {
    overview: "Circular permutations arrange n distinct items around a ring, counting (n−1)! because rotations are equivalent. Use it for necklaces, round-table seating, and cyclic shift equivalence classes.",
    whenToUse: "Use when only relative order around a circle matters, not an absolute starting point.",
    formulas: [
          {
                "label": "Circular",
                "latex": "(n-1)!"
          }
    ],
  },

  "permutations-rep": {
    overview: "Permutations with replacement count n^r ordered selections when each of r positions can be any of n symbols independently. Dice rolls, PIN digits with repetition, and hash collisions use this counting rule.",
    whenToUse: "Use when positions are ordered and the same symbol may appear multiple times.",
    formulas: [
          {
                "label": "Ordered with replacement",
                "latex": "n^{r}"
          }
    ],
  },

  "phys-accel-motion": {
    overview: "Uniform Acceleration evaluates v and s from u, a, t from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "suvat",
                "latex": "v=u+at"
          }
    ],
  },

  "phys-density": {
    overview: "Density evaluates ρ = m / V from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Density",
                "latex": "\\rho=\\dfrac{m}{V}"
          }
    ],
  },

  "phys-emc2": {
    overview: "E = mc² evaluates Mass–energy equivalence from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Mass–energy",
                "latex": "E=mc^{2}"
          }
    ],
  },

  "phys-hooke": {
    overview: "Hooke’s Law evaluates Spring force and elastic PE from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Hooke's law",
                "latex": "F=-kx"
          }
    ],
  },

  "phys-kinetic": {
    overview: "Kinetic Energy evaluates KE = ½mv² from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Kinetic energy",
                "latex": "KE=\\tfrac{1}{2}mv^{2}"
          }
    ],
  },

  "phys-momentum": {
    overview: "Momentum evaluates p = m·v from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Momentum",
                "latex": "p=mv"
          }
    ],
  },

  "phys-pressure": {
    overview: "Pressure evaluates P = F / A from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Pressure",
                "latex": "P=\\dfrac{F}{A}"
          }
    ],
  },

  "phys-velocity-avg": {
    overview: "Average Velocity evaluates v = Δx / Δt from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Average velocity",
                "latex": "v=\\dfrac{\\Delta x}{\\Delta t}"
          }
    ],
  },

  "phys-wavelength": {
    overview: "Wavelength evaluates λ = v / f from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Wavelength",
                "latex": "\\lambda=\\dfrac{v}{f}"
          }
    ],
  },

  "phys-weight": {
    overview: "Weight evaluates W = m·g from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Weight",
                "latex": "W=mg"
          }
    ],
  },

  "phys-work": {
    overview: "Work evaluates W = F·d from mass, length, time, or force inputs in consistent units. Use it to sanity-check lab setups after you align unit prefixes with the labels on the page.",
    whenToUse: "Use when plugging given SI (or labeled) values into the shown physics relation.",
    formulas: [
          {
                "label": "Work",
                "latex": "W=Fd\\cos\\theta"
          }
    ],
  },

  "pin-gen": {
    overview: "The PIN generator creates numeric codes with optional bans on repeated digits and fixed length. It suits lock demos and classroom randomness exercises, not banking PIN issuance policies.",
    whenToUse: "Use when you need a batch of random numeric PINs with the constraints on the form.",
  },

  "place-value": {
    overview: "Place Value handles Break a number into place values for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "plackett-burman": {
    overview: "Plackett–Burman screening counts runs for estimating main effects of many factors at two levels with a fractional foldover design. It prioritizes factor screening over curvature when you cannot afford 2^k corners.",
    whenToUse: "Use when you need a compact two-level screening matrix before factorial follow-up.",
  },

  "ppi-calc": {
    overview: "The PPI calculator estimates pixels per inch from horizontal resolution, vertical resolution, and diagonal screen size. Sharpness comparisons across phones, monitors, and prints start from correct PPI, not megapixel counts alone.",
    whenToUse: "Use when comparing display sharpness from spec-sheet resolution and diagonal.",
    formulas: [
          {
                "label": "PPI",
                "latex": "\\mathrm{PPI}=\\dfrac{\\sqrt{w^{2}+h^{2}}}{d_{\\mathrm{in}}}"
          }
    ],
  },

  "present-value": {
    overview: "Present Value estimates discount a future amount to today from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Present Value when your question matches: Discount a future amount to today.",
  },

  "prime-factors": {
    overview: "Prime Factors handles Prime factorization of n for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "primes-list": {
    overview: "Prime Numbers List handles List primes up to a limit for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "quad-reg": {
    overview: "Quadratic regression fits y = a + bx + cx² to capture curvature in a single predictor. The squared term models bends that a straight line misses; inspect the sign of c for concavity direction.",
    whenToUse: "Use when a scatterplot shows a clear parabolic trend rather than monotone linear growth.",
    formulas: [
          {
                "label": "Model",
                "latex": "y=a+bx+cx^{2}"
          }
    ],
  },

  "radical-simplify": {
    overview: "Simplify Radicals evaluates Pull perfect squares out of √n numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
  },

  "random-cards": {
    overview: "The random card generator shuffles a standard 52-card deck and draws without replacement for the count you request. Each draw removes a card from the virtual deck until you reset or exhaust the shoe.",
    whenToUse: "Use for probability demos or tabletop games needing fair virtual deals.",
  },

  "random-letters": {
    overview: "Random letter sets produce strings of uppercase or mixed letters with optional uniqueness constraints. Linguistics drills and CAPTCHA-style examples use it when you need arbitrary letter tokens.",
    whenToUse: "Use when you need random alphabetic strings rather than numbers or words.",
  },

  "random-names": {
    overview: "The random name picker uniformly selects one or more names from a list you paste. Classroom cold calls and giveaway drawings use it so selection bias does not favor the top of the roster.",
    whenToUse: "Use when every pasted name should have equal chance to be chosen.",
  },

  "randomize": {
    overview: "The randomization calculator assigns experimental units to treatment arms with optional balance constraints. It produces a reproducible allocation table for lab or classroom designs before you collect outcomes.",
    whenToUse: "Use when you need an impartial assignment list rather than ad hoc alternating treatments.",
  },

  "ratio-simplify": {
    overview: "Ratio Simplifier handles Simplify a:b using GCD for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "resize-image": {
    overview: "The image resize calculator scales width and height while preserving aspect ratio from a known original size and one target dimension. Prevents stretched thumbnails when only width or height is fixed.",
    whenToUse: "Use when you know one output dimension and need the paired value at the same ratio.",
  },

  "reverse-sales-tax": {
    overview: "Reverse Sales Tax estimates back out pre-tax amount from a total from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Reverse Sales Tax when your question matches: Back out pre-tax amount from a total.",
  },

  "rng-1-10": {
    overview: "The Random Number 1–10 calculator pick random integers from 1 to 10. Supply the labeled inputs, run Calculate, and read the primary result plus any step-by-step work before you rely on the figure in a report or purchase decision.",
    whenToUse: "Use when you need unbiased random draws or shuffles for games or demos.",
  },

  "rng-1-100": {
    overview: "The Random Number 1–100 calculator pick random integers from 1 to 100. Supply the labeled inputs, run Calculate, and read the primary result plus any step-by-step work before you rely on the figure in a report or purchase decision.",
    whenToUse: "Use when you need unbiased random draws or shuffles for games or demos.",
  },

  "rng-range": {
    overview: "The random number range generator samples integers between minimum and maximum bounds, optionally requiring unique values. Custom contest draws and simulation seeds use bounded uniform integers rather than 1–10 presets.",
    whenToUse: "Use when your draw needs arbitrary inclusive bounds or uniqueness across picks.",
  },

  "rounding": {
    overview: "Rounding handles Round, floor, ceil, and truncate for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "rule-of-72": {
    overview: "Rule of 72 estimates years to double an investment from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Rule of 72 when your question matches: Years to double an investment.",
    formulas: [
          {
                "label": "Rule of 72",
                "latex": "T_{\\mathrm{double}}\\approx\\dfrac{72}{r\\%}"
          }
    ],
  },

  "salary-hourly": {
    overview: "Salary to Hourly estimates annual salary to hourly wage from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Salary to Hourly when your question matches: annual salary to hourly wage.",
  },

  "sales-tax": {
    overview: "Sales Tax estimates tax amount and total with tax from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Sales Tax when your question matches: Tax amount and total with tax.",
  },

  "sci-notation": {
    overview: "Scientific Notation handles Convert a number to scientific notation for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "sig-figs": {
    overview: "Significant Figures handles Count significant figures in a number for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "slope-test": {
    overview: "Regression Slope Test fits t-test and CI for the slope to pasted numeric columns by the method named on the form. Review coefficients, fit statistics, and residuals before extrapolating beyond the observed x range.",
    whenToUse: "Use when paired numeric columns match the regression family on the form.",
  },

  "slr": {
    overview: "Simple linear regression fits the line y = a + bx to paired (x, y) data by ordinary least squares, then reports slope inference, R², and residual diagnostics when enabled. It is the baseline model for one predictor and one outcome.",
    whenToUse: "Use for two-column numeric data when you need the best-fit line and uncertainty on the slope.",
    formulas: [
          {
                "label": "OLS slope",
                "latex": "b=\\dfrac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^{2}}"
          }
    ],
  },

  "speed-convert": {
    overview: "Speed Converter converts mph, km/h, m/s, knots, ft/s with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Speed Converter when your question matches: mph, km/h, m/s, knots, ft/s.",
  },

  "speed-distance-time": {
    overview: "Speed Distance Time handles Solve for speed, distance, or time for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "sqft-acre": {
    overview: "Square Feet to Acres estimates ft² to acres and m² from the length, width, depth, or radius fields labeled on the page. Outputs help order concrete, paint, or fill in supplier units after you verify on-site measurements.",
    whenToUse: "Use when you need an exact unit conversion with standard ratios, not mental math.",
  },

  "sqft-calc": {
    overview: "Square Footage estimates Area from length and width from the length, width, depth, or radius fields labeled on the page. Outputs help order concrete, paint, or fill in supplier units after you verify on-site measurements.",
    whenToUse: "Use when planning material quantities from on-site dimensions.",
  },

  "square-root": {
    overview: "Square Root evaluates Compute √x numerically from the coefficients and values you enter. Read the printed steps when shown, and use exact algebra tools if you need symbolic factoring instead of floats.",
    whenToUse: "Use for symbolic numeric evaluation on the exact form shown on the page.",
    formulas: [
          {
                "label": "Principal root",
                "latex": "x^{1/2}"
          }
    ],
  },

  "storage-convert": {
    overview: "Computer Storage converts b, KB, MB, GB, TB, PB (binary) with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Computer Storage when your question matches: B, KB, MB, GB, TB, PB (binary).",
  },

  "straight-line-depr": {
    overview: "Depreciation estimates straight-line annual depreciation expense from the money inputs on this page. Results are educational what-if figures—confirm rates, fees, and tax rules with your lender or tax authority before deciding.",
    whenToUse: "Use Depreciation when your question matches: Straight-line annual depreciation expense.",
  },

  "stratified-n": {
    overview: "Sample size with finite population correction (FPC) plans survey n when the sampling fraction is not tiny. Start from the infinite-population proportion formula, then shrink n when population size N is known so you do not over-sample.",
    whenToUse: "Use for stratified or simple random surveys when N is finite and you already chose margin E and confidence level.",
    formulas: [
          {
                "label": "Initial n₀ (proportion)",
                "latex": "n_{0}=\\dfrac{z^{2}p(1-p)}{E^{2}}"
          },
          {
                "label": "FPC-adjusted n",
                "latex": "n'=\\dfrac{n_{0}}{1+\\dfrac{n_{0}-1}{N}}"
          }
    ],
  },

  "survey-n": {
    overview: "Survey sample size for proportions solves n from confidence level, margin of error E, and assumed proportion p before fielding a questionnaire. It uses the normal approximation to the binomial margin unless you switch modes on the form.",
    whenToUse: "Use when planning a simple random survey and you can state E, z, and a planning value for p.",
    formulas: [
          {
                "label": "Proportion n",
                "latex": "n\\approx\\dfrac{z^{2}p(1-p)}{E^{2}}"
          }
    ],
  },

  "tank-volume": {
    overview: "Tank Volume estimates Rectangular or cylindrical tank volume/gallons from the length, width, depth, or radius fields labeled on the page. Outputs help order concrete, paint, or fill in supplier units after you verify on-site measurements.",
    whenToUse: "Use when planning material quantities from on-site dimensions.",
  },

  "time-to-decimal": {
    overview: "Time to Decimal performs Convert H:MM to decimal hours with step-by-step arithmetic where shown. Enter numerators and denominators exactly as printed so GCD reduction and mixed-number forms stay consistent with your worksheet.",
    whenToUse: "Use for calendar, duration, or clock-format conversions on the labeled fields.",
  },

  "time-unit-convert": {
    overview: "Time Unit Converter converts seconds, minutes, hours, days, weeks with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Time Unit Converter when your question matches: Seconds, minutes, hours, days, weeks.",
  },

  "trig-functions": {
    overview: "The trigonometric functions calculator evaluates sin, cos, tan, and reciprocals for an angle in degrees or radians as labeled. It returns numeric values and common identities for quick trig homework checks.",
    whenToUse: "Use when you have one angle and need standard trig ratios in the chosen unit.",
  },

  "trig-inverse": {
    overview: "Inverse trig functions return arcsin, arccos, and arctan of a numeric ratio in degrees or radians. They invert the principal branches expected in most introductory courses when the input lies in domain.",
    whenToUse: "Use when solving for an angle given a sine, cosine, or tangent value.",
  },

  "unit-rate": {
    overview: "Unit Rate handles Compute a per-1 unit rate for classroom-style integers and decimals. It is meant for quick verification of by-hand work, not symbolic proof or arbitrary-precision number theory.",
    whenToUse: "Use for elementary number tasks without opening a full CAS.",
  },

  "volume-convert": {
    overview: "Volume Converter converts liters, gallons, cups, cubic feet, and more with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Volume Converter when your question matches: Liters, gallons, cups, cubic feet, and more.",
  },

  "weight-convert": {
    overview: "Weight Converter converts kg, g, mg, lb, oz, ton with standard unit factors. Enter a value, choose the from/to units when offered, and read the equivalent with units labeled.",
    whenToUse: "Use Weight Converter when your question matches: kg, g, mg, lb, oz, ton.",
  },

  "word-count": {
    overview: "The word counter splits pasted prose on whitespace to count words and surfaces the most frequent tokens. Editors use it alongside character limits for essays, meta descriptions, and readability checks.",
    whenToUse: "Use when you need word count plus a quick frequency snapshot of a draft.",
  },

  "work-hours": {
    overview: "Work hours subtracts unpaid break minutes from start and end clock times to yield total hours worked. Hourly payroll estimates use the decimal or H:MM total the form prints for a single shift.",
    whenToUse: "Use when logging one shift with an unpaid lunch break.",
  },

  "zscore": {
    overview: "The z-score calculator standardizes a value x relative to a stated mean μ and standard deviation σ, returning how many SDs x sits above or below average. It connects raw measurements to normal tables and outlier rules.",
    whenToUse: "Use when you know μ and σ (or sample summaries) and need comparability across scales.",
    formulas: [
          {
                "label": "Z-score",
                "latex": "z=\\dfrac{x-\\mu}{\\sigma}"
          }
    ],
  },

};
