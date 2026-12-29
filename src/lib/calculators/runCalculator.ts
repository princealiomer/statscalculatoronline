import { fieldsForEngine, type FieldDef } from "@/lib/calculators/fields";
import { isNumberList, isOptional, visibleFields } from "@/lib/calculators/fieldHelpers";
import { runEngine } from "@/lib/calculators/runEngine";
import { fmt, type CalcResult } from "@/lib/stats/format";
import { cleanNumericToken } from "@/lib/stats/parse";

type Values = Record<string, string>;

/** Strictly between 0 and 1; 95 is read as 95%. */
const OPEN_FRACTION = new Set(["alpha", "level", "power"]);

/** Between 0 and 1 inclusive, for the engines where the name is a probability. */
const PROBABILITY = new Set(["p0", "pA", "pB", "pAandB", "prior", "sensitivity", "specificity"]);
const P_IS_PROBABILITY = new Set([
  "dist-binom",
  "dist-geom",
  "dist-nbinom",
  "dist-invnorm",
  "sample-size",
  "survey-n",
  "moe",
  "stratified-n",
]);

const POSITIVE = new Set([
  ...["sd", "sigma", "sigma1", "sigma2", "df", "df1", "df2", "lambda", "shape", "scale", "moe", "delta"],
  ...["mass", "volume", "area", "coverage", "freq", "T", "V", "P", "width", "height", "depth", "depthIn"],
  ...["length", "gallons", "cycle", "bandwidth"],
]);

const NOT_NEGATIVE = new Set([
  ...["principal", "bill", "price", "cost", "amount", "total", "salary", "hourly", "years", "income", "debts"],
  ...["hits", "ab", "er", "ip", "homePrice", "downPayment", "people", "weight", "ft", "inches"],
]);

const WHOLE = new Set([
  ...["successes", "invited", "responses", "digits", "count", "picks", "arms", "centers", "compounds", "people"],
  ...["coats", "sides", "nX", "nFactors", "degree", "rows", "n1", "n2"],
]);
/** Engines where n / k is a count. */
const N_IS_COUNT =
  /^(one-prop-z|binomial-test|ci-prop|moe|multinomial|dist-|rng|monte-carlo|random|coin-flip|factorial|combinations|permutations|fibonacci)/;

/** Limits that the engines would otherwise clamp to silently. */
const LIMITS: Record<string, Record<string, [min: number, max: number]>> = {
  "coin-flip": { n: [1, 100000] },
  "pin-gen": { digits: [1, 100], count: [1, 50] },
  "rng-range": { n: [1, 10000] },
  "rng-1-10": { n: [1, 10000] },
  "rng-1-100": { n: [1, 10000] },
  rng: { n: [1, 10000] },
  "random-names": { picks: [1, 10000] },
  "random-cards": { n: [1, 52] },
  "random-letters": { n: [1, 1000], length: [1, 32] },
  "pascal-triangle": { rows: [1, 20] },
  "primes-list": { max: [2, 10000] },
  "dice-roll": { sides: [2, 1000000], count: [1, 100] },
  "password-gen": { length: [4, 128] },
  "monte-carlo": { n: [100, 100000] },
  "fractional-factorial": { k: [2, 6], p: [1, 5] },
  "plackett-burman": { k: [3, 27] },
  "box-behnken": { k: [3, 7], centers: [1, 1000] },
  "central-composite": { k: [2, 6], centers: [1, 1000] },
  "factorial-design": { k: [1, 10] },
  "hierarchical-cluster": { k: [1, 1000] },
  kmeans: { k: [1, 1000] },
  "dist-pois": { k: [0, 1000000] },
  "binomial-test": { n: [1, 1000000] },
  percentile: { percentile: [0, 100] },
  tip: { people: [1, 100000] },
  "compound-interest": { compounds: [1, 100000] },
  "apr-ear": { compounds: [1, 100000] },
  "paint-calc": { coats: [1, 100] },
  multifactorial: { k: [1, 1000] },
};

/** Results that are legitimately blank or infinite. */
const MAY_BE_UNDEFINED = new Set(["descriptive-full", "basic-stats", "fisher"]);

const shortLabel = (f: FieldDef) => f.label.replace(/\s*\((?!YYYY).*\)\s*$/, "") || f.label;

function toNumber(raw: string): number {
  let s = cleanNumericToken(raw);
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  const frac = s.match(/^([+-]?[\d.]+)\s*\/\s*([\d.]+)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  return s === "" ? NaN : Number(s);
}

function checkNumber(engine: string, f: FieldDef, raw: string, notices: string[], kind?: string): string {
  const label = shortLabel(f);
  let v = toNumber(raw);
  if (!Number.isFinite(v)) {
    throw new Error(
      `“${raw.trim()}” is not a number. Check the ${label} field${/^\d+,\d+$/.test(raw.trim()) ? " and use a point for decimals" : ""}.`,
    );
  }
  const { name } = f;
  const isShape = engine === "dist-beta" && name === "alpha";
  const open = OPEN_FRACTION.has(name) && !isShape;
  const closed = PROBABILITY.has(name) || (name === "p" && P_IS_PROBABILITY.has(engine));
  // A margin of error for a proportion is a share; for a mean it is in the units of the data.
  const moeShare = name === "moe" && (engine === "stratified-n" || kind === "proportion");

  if (open || closed || moeShare) {
    const asPercent = raw.trim().endsWith("%") || (v > 1 && v <= 100);
    if (asPercent) {
      const share = Number((v / 100).toPrecision(12));
      if (!raw.trim().endsWith("%")) notices.push(`${label}: read ${fmt(v)} as ${fmt(v)}% (${share}).`);
      v = share;
    }
    if (open && !(v > 0 && v < 1)) throw new Error(`${label} must be between 0 and 1, for example ${f.defaultValue ?? "0.95"}.`);
    if ((closed || moeShare) && !(v >= 0 && v <= 1)) throw new Error(`${label} must be between 0 and 1.`);
  }
  if ((POSITIVE.has(name) || isShape || (engine === "dist-beta" && name === "beta") || (engine === "dist-exp" && name === "rate")) && v <= 0) {
    throw new Error(`${label} must be greater than 0.`);
  }
  if (NOT_NEGATIVE.has(name) && v < 0) throw new Error(`${label} cannot be negative.`);

  const limit = LIMITS[engine]?.[name];
  const whole = WHOLE.has(name) || (name !== "percentile" && limit) || (name === "n" && N_IS_COUNT.test(engine));
  if (whole && !Number.isInteger(v)) throw new Error(`${label} must be a whole number.`);
  if (limit && (v < limit[0] || v > limit[1])) {
    throw new Error(`${label} must be from ${limit[0]} to ${limit[1].toLocaleString("en-US")}.`);
  }
  return String(v);
}

function skippedTokens(raw: string): string[] {
  return raw
    .split(/[,;\s]+/)
    .map(cleanNumericToken)
    .filter((t) => t && !Number.isFinite(Number(t)));
}

/** Flag results that came out undefined instead of showing a bare dash. */
function checkResult(engine: string, result: CalcResult, notices: string[]) {
  if (result.error || MAY_BE_UNDEFINED.has(engine)) return;
  const bad = result.fields.filter((f) => /^(—|−?∞|NaN)%?$|NaN/.test(String(f.value).trim()));
  if (!bad.length) return;
  if (bad.length * 2 >= result.fields.length || /NaN|= —/.test(result.apa ?? "")) {
    throw new Error(
      "These inputs do not give a defined result. Common causes are identical values, no spread in a group, too few data points, or a number that is far too large.",
    );
  }
  notices.push(`Not defined for these inputs: ${bad.map((f) => f.label).join(", ")}.`);
}

/** Validate what the visitor typed, then run the engine on the fields that apply. */
export function runCalculator(engine: string, values: Values): CalcResult {
  const notices: string[] = [];
  try {
    const input: Values = {};
    for (const f of visibleFields(fieldsForEngine(engine), values)) {
      const raw = values[f.name] ?? (f.type === "select" ? (f.defaultValue ?? "") : "");
      if (!raw.trim()) {
        if (isOptional(f)) continue;
        throw new Error(`Fill in the ${shortLabel(f)} field.`);
      }
      input[f.name] = f.type === "number" ? checkNumber(engine, f, raw, notices, input.kind) : raw;
      if (isNumberList(f)) {
        const skipped = skippedTokens(raw);
        if (skipped.length) {
          const shown = skipped.slice(0, 3).map((t) => `“${t.slice(0, 20)}”`).join(", ");
          notices.push(
            `Skipped ${skipped.length} ${skipped.length === 1 ? "entry that is" : "entries that are"} not a number: ${shown}${skipped.length > 3 ? ", …" : ""}`,
          );
        }
      }
    }
    const result = runEngine(engine, input);
    checkResult(engine, result, notices);
    return notices.length && !result.error ? { ...result, notice: notices.join(" ") } : result;
  } catch (e) {
    return { fields: [], steps: [], error: e instanceof Error ? e.message : "Calculation failed." };
  }
}
