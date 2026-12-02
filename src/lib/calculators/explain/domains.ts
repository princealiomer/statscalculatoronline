import type { FaqItem, RoleUseCase, BenchmarkSegment } from "./types";

export type Domain =
  | "stats"
  | "chart"
  | "geometry"
  | "math"
  | "finance"
  | "credit"
  | "percent"
  | "grades"
  | "physics"
  | "chemistry"
  | "conversion"
  | "health"
  | "time"
  | "construction"
  | "text"
  | "random"
  | "general";

export function domainFor(category: string): Domain {
  if (category === "chart") return "chart";
  if (
    [
      "descriptive-statistics",
      "hypothesis-testing",
      "probability",
      "confidence-interval",
      "regression-analysis",
      "correlation",
      "multivariate-analysis",
      "survival-analysis",
      "experimental-design",
      "causal-inference",
      "reliability-analysis",
      "cluster-analysis",
      "measurement-systems",
      "matrix-algebra",
    ].includes(category)
  ) {
    return "stats";
  }
  if (category === "geometry-plane" || category === "geometry-solids") return "geometry";
  if (
    ["algebra", "fractions", "general-math", "discrete-mathematics", "trigonometry"].includes(
      category,
    )
  ) {
    return "math";
  }
  if (category === "percentages") return "percent";
  if (category === "academic-grades") return "grades";
  if (category === "finance") return "finance";
  if (category === "credit-analysis") return "credit";
  if (category === "physics") return "physics";
  if (category === "chemistry") return "chemistry";
  if (category === "conversions") return "conversion";
  if (category === "health") return "health";
  if (category === "time") return "time";
  if (category === "construction") return "construction";
  if (category === "text-tools") return "text";
  if (category === "random-tools" || category === "games") return "random";
  return "general";
}

/** Short domain FAQs — prefer slug/engine faq when present. Keep ≤3 items. */
export function faqForDomain(domain: Domain, tool: string): FaqItem[] {
  switch (domain) {
    case "health":
      return [
        {
          q: `Is ${tool} medical advice?`,
          a: "No. Results are educational estimates only and do not diagnose or replace clinical care.",
        },
        {
          q: "Why might another app differ?",
          a: "Dating rules, rounding, and optional fields differ. Compare the formula cards on this page.",
        },
        {
          q: "What date format should I use?",
          a: "Prefer YYYY-MM-DD unless the field label says otherwise.",
        },
      ];
    case "chart":
      return [
        {
          q: `Why isn’t my ${tool} showing?`,
          a: "Enter numeric values (and labels if asked). Empty or non-numeric cells leave nothing to plot.",
        },
        {
          q: "Which chart type is drawn?",
          a: "The preview matches this page’s chart title (pie, box, Bland–Altman, density, and so on). Download PNG or SVG under the chart when you need an export.",
        },
        {
          q: "Can I download the chart?",
          a: "When a preview is shown, use the download controls under the chart.",
        },
      ];
    case "stats":
      return [
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Fill required fields. For lists, separate numbers with commas, spaces, or new lines—remove letters and blank rows.",
        },
        {
          q: "Sample vs population?",
          a: "Choose Sample (n−1) when data are a subset; choose Population (n) only when the list is the entire population—and only if that control appears on this form.",
        },
        {
          q: "Can I cite the export?",
          a: "Yes for homework and drafts. For publication, restate assumptions and confirm the method matches your protocol.",
        },
      ];
    case "finance":
      return [
        {
          q: "Is this financial advice?",
          a: "No. Outputs are educational estimates. Real loans may include fees or day-count rules not modeled here.",
        },
        {
          q: "Monthly vs annual rate?",
          a: "Read the field label. Many tools take an annual percent and convert internally.",
        },
        {
          q: `Why doesn’t ${tool} match my bank?`,
          a: "Banks may use different compounding or fees. Compare the on-page formula steps.",
        },
      ];
    case "geometry":
      return [
        {
          q: "Do units have to match?",
          a: "Yes—keep every length in the same unit before calculating.",
        },
        {
          q: "Radius vs diameter?",
          a: "Enter exactly what the field asks for. Radius is half the diameter.",
        },
        {
          q: `Where is the ${tool} formula?`,
          a: "Formula cards on this page show the relation; steps reuse it with your numbers.",
        },
      ];
    case "conversion":
      return [
        {
          q: "Which unit do I pick first?",
          a: "Match the unit of the number you already have, then convert to the unit you need.",
        },
        {
          q: "Temperature vs length?",
          a: "Celsius ↔ Fahrenheit needs an offset; most length/mass conversions are pure scale factors.",
        },
        {
          q: "Why slight differences vs another site?",
          a: "Rounding and published factors can differ at many decimal places.",
        },
      ];
    case "construction":
      return [
        {
          q: "Do I need matching units?",
          a: "Yes—feet with feet or meters with meters. Convert before mixing.",
        },
        {
          q: "Should I add waste?",
          a: "Add your own contingency if the page does not include waste or extra coats.",
        },
        {
          q: "Is this a contractor quote?",
          a: "No—planning estimate only. Confirm product coverage on the label.",
        },
      ];
    case "random":
      return [
        {
          q: "Are results cryptographic?",
          a: "Game and demo draws are not for passwords or security unless the page says otherwise.",
        },
        {
          q: "Can I replay a sequence?",
          a: "Each run is independent unless a seed is shown.",
        },
        {
          q: `Why isn’t ${tool} producing a result?`,
          a: "Set valid options (count, range, sides) then generate again.",
        },
      ];
    case "physics":
    case "chemistry":
      return [
        {
          q: "Which units should I use?",
          a: "Keep inputs in the unit system implied by the labels (often SI).",
        },
        {
          q: "Why doesn’t this match a table?",
          a: "Constants and significant figures can differ—check the formula and your inputs.",
        },
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Enter every required quantity; zero or negative values may be invalid for some formulas.",
        },
      ];
    case "percent":
      return [
        {
          q: "Percent of vs percent change?",
          a: "Percent-of compares a part to a whole. Percent change compares an old value to a new value.",
        },
        {
          q: "Do I enter 5 or 0.05?",
          a: "Follow the field label—most pages want 5 for 5%.",
        },
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Enter the labeled numbers; blank fields or zero denominators block the result.",
        },
      ];
    case "grades":
      return [
        {
          q: "Is this official?",
          a: "No—planning estimate only. Your instructor or registrar is authoritative.",
        },
        {
          q: "How should weights be entered?",
          a: "Match your syllabus (percents to 100 or credit hours)—don’t mix systems.",
        },
        {
          q: "Why doesn’t this match my portal?",
          a: "Portals may drop scores or round differently. Compare steps to your syllabus.",
        },
      ];
    case "math":
      return [
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Fill every required field. Watch for division by zero or domain errors.",
        },
        {
          q: "My answer looks different from the textbook.",
          a: "Check fraction vs decimal form and rounding rules first.",
        },
        {
          q: "Can I trust the steps?",
          a: "Steps follow the formula on this page—use them to find where handwritten work diverges.",
        },
      ];
    case "time":
      return [
        {
          q: "Inclusive vs exclusive days?",
          a: "Read the result labels and steps for how this page counts.",
        },
        {
          q: "What format should I use?",
          a: "Prefer YYYY-MM-DD for dates and 24-hour HH:MM for times unless AM/PM is offered.",
        },
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Enter dates or times in the format shown on each label.",
        },
      ];
    case "text":
      return [
        {
          q: "Are spaces counted?",
          a: "Follow the result labels—character counts may include or exclude spaces.",
        },
        {
          q: "Is my text stored?",
          a: "Calculation runs in the browser for this page. Do not paste secrets.",
        },
        {
          q: `Why isn’t ${tool} working?`,
          a: "Paste or type text into the input; empty input yields empty results.",
        },
      ];
    case "credit":
      return [
        {
          q: "Is this lending advice?",
          a: "No—educational portfolio summaries only, not credit decisions.",
        },
        {
          q: "Why don’t two vintages match?",
          a: "Align cohort definitions and observation windows before comparing.",
        },
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Enter cohort fields as labeled with numeric values.",
        },
      ];
    default:
      return [
        {
          q: `Why isn’t ${tool} calculating?`,
          a: "Fill every required field using the format on the labels.",
        },
        {
          q: "Why doesn’t this match another calculator?",
          a: "Compare definitions and units, then re-run both with identical inputs.",
        },
        {
          q: "Where do I see the method?",
          a: `Formula cards and steps on this ${tool} page show what was applied.`,
        },
      ];
  }
}

export type DomainSections = {
  problemSolved: string;
  keyComponents: string[];
  value: string;
  withoutIt: string;
  whenToRely: string;
  roles: RoleUseCase[];
  scenario: string;
  variableHints: string[];
  sampleCalculation: string;
  decoding: string[];
  redFlags: string[];
  hiddenWins: string[];
  impact: string;
  workflow: { audit: string; diagnose: string; execute: string; measure: string };
  benchmarks: BenchmarkSegment[];
  integrations: string[];
  uiHints: string[];
};

/**
 * Short UX shells only — SEO-length definition/scenario/example live in
 * bySlug / engineExtras / engineGuides so pages stop sharing 75%+ boilerplate.
 */
export function sectionsForDomain(
  domain: Domain,
  tool: string,
  catName: string,
  _category: string,
): DomainSections {
  const toolLower = tool.toLowerCase();

  const roles: RoleUseCase[] = [
    {
      role: "Students",
      uses: [`Check ${toolLower} homework against the on-page formula.`, "Show steps in a write-up."],
    },
    {
      role: "Analysts & practitioners",
      uses: [`Get a quick ${toolLower} result with transparent working.`, "Export notes when available."],
    },
    {
      role: "Teachers",
      uses: ["Demo a known example live.", "Point learners to related tools below."],
    },
  ];

  const base: DomainSections = {
    problemSolved: `Get a clear ${toolLower} result from the inputs on this page.`,
    keyComponents: [
      `Inputs labeled for ${toolLower}`,
      "On-page formula (when a closed form exists)",
      "Step-by-step working after Calculate",
    ],
    value: `Use ${tool} when you need this specific computation with visible method—not a neighboring tool’s formula.`,
    withoutIt: `Mixing methods or units without a checked ${toolLower} step leads to the wrong number in homework or reports.`,
    whenToRely: `Use ${tool} when your question matches this page’s title and inputs.`,
    roles,
    scenario: `Enter the labeled inputs for ${tool}, click Calculate, then match the primary result to the formula cards when shown.`,
    variableHints: [
      "Match each symbol on the formula cards to the field labels above.",
      "Keep units consistent across every numeric input.",
    ],
    sampleCalculation: `Enter a small known case for ${tool}, click Calculate, and confirm the on-screen result.`,
    decoding: ["Read the primary result row first.", "Use secondary outputs only after the primary makes sense."],
    redFlags: [
      "Inputs that do not match the field labels or units.",
      "Treating a neighboring tool’s formula as if it applied here.",
    ],
    hiddenWins: [
      "Catching a unit or label mismatch before you reuse the number.",
      "Matching a known example before a harder case.",
    ],
    impact: `Apply the ${tool} result only after the steps match the method you intended.`,
    workflow: {
      audit: `Fill the required fields for ${tool}.`,
      diagnose: "If the result looks wrong, re-check units and required fields.",
      execute: "Use the primary result in your next step.",
      measure: "Re-run when any driving input changes.",
    },
    benchmarks: [
      { segment: "Homework", guidance: `Show inputs, formula, and the ${tool} result together.` },
      { segment: "Reporting", guidance: "State units and assumptions next to the number." },
    ],
    integrations: [`Open a related ${catName} calculator below when you need a neighboring method.`],
    uiHints: ["Use the calculator at the top of this page.", "Click Calculate after every input change you care about."],
  };

  switch (domain) {
    case "geometry":
      return {
        ...base,
        redFlags: [
          "Mixing length units before multiplying.",
          "Entering diameter when the field asks for radius (or the reverse).",
        ],
        variableHints: [
          "Use one length unit for every dimension.",
          "Area is square units; volume is cubic units of that length.",
        ],
      };
    case "finance":
      return {
        ...base,
        redFlags: [
          "Entering a monthly rate when the field expects an annual percent.",
          "Treating the estimate as a binding lender quote.",
        ],
      };
    case "chart":
      return {
        ...base,
        scenario: `Enter the numeric series this ${tool} asks for, then check that the preview matches those values.`,
        redFlags: [
          "Non-numeric cells in a numeric series.",
          "Assuming a pie/Sankey/box preview when only a bar preview is drawn.",
        ],
      };
    case "construction":
      return {
        ...base,
        redFlags: [
          "Mixing feet with meters.",
          "Forgetting waste or extra coats when the page does not add them.",
        ],
      };
    case "conversion":
      return {
        ...base,
        sampleCalculation: `Enter a value in the from-unit for ${tool}, convert, and confirm the to-unit label.`,
        redFlags: ["Swapping from/to units.", "Treating temperature like a pure multiply without the offset."],
      };
    case "health":
      return {
        ...base,
        redFlags: [
          "Treating educational estimates as clinical advice.",
          "Wrong date format (prefer YYYY-MM-DD).",
        ],
      };
    case "random":
      return {
        ...base,
        redFlags: [
          "Using game draws for passwords or security.",
          "Expecting the same sequence without a seed.",
        ],
        decoding: ["Each run is a new draw unless a seed is shown."],
      };
    case "stats":
      return {
        ...base,
        redFlags: [
          "Letters or blank rows in a numeric list.",
          "Using a test’s p-value as the probability that H₀ is true.",
        ],
      };
    default:
      return base;
  }
}
