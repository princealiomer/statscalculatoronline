/**
 * Walk the calculator registry and flag content integrity issues.
 * Run: npx tsx scripts/content-integrity.mjs
 *  or: node --experimental-strip-types scripts/content-integrity.mjs
 */
import { calculators } from "../src/lib/calculators/registry.ts";
import { getCalculatorGuide, getSlugGuide } from "../src/lib/calculators/explain/index.ts";
import { calculatorAnswerBlock, calculatorMetaDescription } from "../src/lib/calculators/seo.ts";
import { calculatorDisplayTitle } from "../src/lib/calculators/displayTitle.ts";
import { fieldsForEngine } from "../src/lib/calculators/fields.ts";
import { FAIL_NOINDEX_SLUGS } from "../src/lib/calculators/failTools.ts";

const overviewByKey = new Map();
const formulaByKey = new Map();
const issues = [];

function push(slug, code, detail) {
  issues.push({ slug, code, detail });
}

for (const calc of calculators) {
  const guide = getCalculatorGuide(calc);
  const overview = (guide.overview ?? "").replace(/\s+/g, " ").trim();
  const formulaKey = (guide.formulas ?? []).map((f) => `${f.label}|${f.latex}`).join("||");

  const oList = overviewByKey.get(overview) ?? [];
  oList.push(calc);
  overviewByKey.set(overview, oList);

  if (formulaKey) {
    const fList = formulaByKey.get(formulaKey) ?? [];
    fList.push(calc);
    formulaByKey.set(formulaKey, fList);
  } else if (!FAIL_NOINDEX_SLUGS.has(calc.slug)) {
    // empty formulas ok for some tools; flag stats/math that usually need them
    if (
      ["hypothesis-testing", "descriptive-statistics", "probability", "confidence-interval"].includes(
        calc.category,
      )
    ) {
      push(calc.slug, "EMPTY_FORMULA", `${calc.engine} has no formula cards`);
    }
  }

  const lead = calculatorAnswerBlock(calc);
  const desc = calc.description.toLowerCase();
  if (lead.toLowerCase().includes(desc) && overview.toLowerCase().includes(desc)) {
    // only flag if lead literally doubles the short description awkwardly
    const display = calculatorDisplayTitle(calc);
    if (new RegExp(`${display.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+calculates\\s+${desc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(lead)) {
      push(calc.slug, "GARBLED_LEAD", lead.slice(0, 120));
    }
  }

  const meta = calculatorMetaDescription(calc);
  if (meta.includes("…") && meta.length >= 150) {
    push(calc.slug, "META_TRUNCATED", meta);
  }
  if (
    /enter the required inputs below/i.test(overview) ||
    /fill the labeled fields, then review/i.test(overview) ||
    /^use .+ when you need .+\. fill the labeled fields/i.test(overview)
  ) {
    push(calc.slug, "PLACEHOLDER_DEF", overview.slice(0, 120));
  }

  // Indexable pages must not advertise a stub/preview as the named tool
  if (
    !FAIL_NOINDEX_SLUGS.has(calc.slug) &&
    /(while .+ (?:is )?in qa|until .+ pass qa|stub(?:bed)?|frequency-bar preview|do not (?:publish|cite|treat))/i.test(
      overview,
    )
  ) {
    push(calc.slug, "OVERPROMISE_INDEXED", overview.slice(0, 140));
  }

  // Intentional SERP metaTitle overrides are OK; only flag when H1 and title share almost no tokens
  {
    const display = calculatorDisplayTitle(calc);
    const titleTokens = new Set(
      calc.title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((t) => t.length > 2 && t !== "calculator"),
    );
    const h1Tokens = display
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 2 && t !== "calculator" && t !== "online" && t !== "free");
    const overlap = h1Tokens.filter((t) => titleTokens.has(t)).length;
    if (titleTokens.size >= 2 && overlap === 0) {
      push(calc.slug, "TITLE_H1_MISMATCH", `title="${calc.title}" h1="${display}"`);
    }
  }

  // Tips mentioning fields not on the form
  const fields = fieldsForEngine(calc.engine);
  const fieldText = fields.map((f) => `${f.name} ${f.label}`).join(" ").toLowerCase();
  for (const tip of guide.tips ?? []) {
    if (/sample vs population/i.test(tip) && !/sampletype|sample vs population|data type/i.test(fieldText)) {
      push(calc.slug, "TIP_MISSING_FIELD", tip);
    }
    if (/\bα\b|significance level|alternative hypothesis/i.test(tip) && !/alpha|alternative/i.test(fieldText)) {
      push(calc.slug, "TIP_MISSING_FIELD", tip);
    }
    if (/confidence level/i.test(tip) && !/level|confidence/i.test(fieldText)) {
      push(calc.slug, "TIP_MISSING_FIELD", tip);
    }
  }

  const slugGuide = getSlugGuide(calc.slug);
  if (!slugGuide && overview.length < 80) {
    push(calc.slug, "THIN_OVERVIEW", `len=${overview.length}`);
  }
}

for (const [overview, list] of overviewByKey) {
  if (list.length < 2) continue;
  const engines = new Set(list.map((c) => c.engine));
  if (engines.size >= 2) {
    for (const c of list) {
      push(
        c.slug,
        "SHARED_OVERVIEW",
        `same overview as ${list.length} pages across engines: ${[...engines].slice(0, 6).join(", ")}`,
      );
    }
  }
}

for (const [key, list] of formulaByKey) {
  if (list.length < 2) continue;
  const engines = new Set(list.map((c) => c.engine));
  if (engines.size >= 2) {
    // Allow intentional formula aliases within a family, but flag cross-family reuse
    for (const c of list) {
      push(
        c.slug,
        "SHARED_FORMULAS",
        `formulas shared by ${list.length} pages / engines ${[...engines].slice(0, 8).join(", ")}`,
      );
    }
  }
}

const byCode = {};
for (const i of issues) {
  byCode[i.code] = (byCode[i.code] ?? 0) + 1;
}

console.log("Content integrity summary");
console.log("Calculators:", calculators.length);
console.log("Unique overviews:", overviewByKey.size);
console.log("Issues:", issues.length);
console.log(byCode);
console.log("\nSample (first 40):");
for (const i of issues.slice(0, 40)) {
  console.log(`- [${i.code}] ${i.slug}: ${i.detail.slice(0, 140)}`);
}
