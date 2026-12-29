import { fmt, fmtPoly, type CalcResult } from "@/lib/stats/format";

type Input = Record<string, string>;

function ok(fields: CalcResult["fields"], steps: CalcResult["steps"]): CalcResult {
  return { fields, steps };
}

function num(input: Input, key: string, fallback?: number) {
  const v = Number(input[key] ?? fallback);
  if (!Number.isFinite(v)) throw new Error(`Enter a valid ${key}.`);
  return v;
}

function gcd(a: number, b: number): number {
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

function gcdBig(a: bigint, b: bigint): bigint {
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Decimal places in a number as typed (0.125 → 3; 1e-7 → 7). */
function decimals(x: number): number {
  const [m, e] = String(x).split("e");
  return Math.max(0, (m.split(".")[1] ?? "").length - Number(e ?? 0));
}

/** Scale a pair so both are whole numbers: 1.5 : 2 → 15 : 20. */
function toWhole(a: number, b: number): [number, number] {
  const f = 10 ** Math.max(decimals(a), decimals(b));
  const out: [number, number] = [Math.round(a * f), Math.round(b * f)];
  if (!out.every(Number.isSafeInteger)) throw new Error("These values have too many digits to simplify exactly.");
  return out;
}

const fracText = (n: number, d: number) => (d === 1 ? `${n}` : `${n}/${d}`);

function mixedText(n: number, d: number): string {
  const whole = Math.floor(Math.abs(n) / d);
  const rem = Math.abs(n) % d;
  const sign = n < 0 ? "-" : "";
  if (rem === 0) return `${sign}${whole}`;
  return whole === 0 ? `${sign}${rem}/${d}` : `${sign}${whole} ${rem}/${d}`;
}

/** Closest fraction with denominator ≤ maxDen (continued fractions with semiconvergents). */
function bestFraction(x: number, maxDen: number): { n: number; d: number } {
  let [n0, d0, n1, d1] = [0, 1, 1, 0];
  let v = Math.abs(x);
  for (let i = 0; i < 64; i++) {
    const a = Math.floor(v);
    const d2 = a * d1 + d0;
    if (d2 > maxDen) {
      const k = Math.floor((maxDen - d0) / d1);
      const semi = { n: k * n1 + n0, d: k * d1 + d0 };
      const err = (f: { n: number; d: number }) => Math.abs(f.n / f.d - Math.abs(x));
      const conv = { n: n1, d: d1 };
      const best = err(semi) < err(conv) ? semi : conv;
      return { n: Math.sign(x) * best.n, d: best.d };
    }
    [n0, d0, n1, d1] = [n1, d1, a * n1 + n0, d2];
    const frac = v - a;
    if (frac < 1e-12) break;
    v = 1 / frac;
  }
  return { n: Math.sign(x) * n1, d: d1 };
}

/** Shift the decimal point without binary rounding error (1.005 → 100.5). */
function shift(x: number, places: number): number {
  const [m, e] = String(x).split("e");
  return Number(`${m}e${Number(e ?? 0) + places}`);
}

/** Real roots of ax³+bx²+cx+d (Cardano / trigonometric form, polished by Newton). */
function cubicRealRoots(a: number, b: number, c: number, d: number): number[] {
  const [B, C, D] = [b / a, c / a, d / a];
  const p = C - (B * B) / 3;
  const q = (2 * B ** 3) / 27 - (B * C) / 3 + D;
  const disc = (q * q) / 4 + p ** 3 / 27;
  const scale = Math.max(1e-300, (q * q) / 4, Math.abs(p ** 3 / 27));
  let ts: number[];
  if (disc > 1e-12 * scale) {
    const s = Math.sqrt(disc);
    ts = [Math.cbrt(-q / 2 + s) + Math.cbrt(-q / 2 - s)];
  } else if (disc >= -1e-12 * scale) {
    const u = Math.cbrt(-q / 2);
    ts = [2 * u, -u, -u];
  } else {
    const r = 2 * Math.sqrt(-p / 3);
    const theta = Math.acos(Math.max(-1, Math.min(1, (3 * q) / (p * r)))) / 3;
    ts = [0, 1, 2].map((k) => r * Math.cos(theta - (2 * Math.PI * k) / 3));
  }
  return ts
    .map((t) => {
      let x = t - B / 3;
      for (let i = 0; i < 3; i++) {
        const df = (3 * x + 2 * B) * x + C;
        const step = (((x + B) * x + C) * x + D) / df;
        if (!Number.isFinite(step) || Math.abs(step) > 1e-3 * (1 + Math.abs(x))) break;
        x -= step;
      }
      return Math.abs(x) < 1e-12 ? 0 : x;
    })
    .toSorted((x, y) => x - y);
}

function simplify(n: number, d: number) {
  if (d === 0) throw new Error("Denominator cannot be 0.");
  [n, d] = toWhole(n, d);
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d);
  return { n: n / g || 0, d: d / g };
}

function parseFrac(input: Input, nKey: string, dKey: string, nd = 1, dd = 2) {
  const [n, d] = toWhole(num(input, nKey, nd), num(input, dKey, dd));
  if (d === 0) throw new Error("Denominator cannot be 0.");
  return d < 0 ? { n: -n, d: -d } : { n, d };
}

function wholeNumber(v: number): number {
  if (!Number.isInteger(v)) throw new Error("Enter a whole number.");
  if (!Number.isSafeInteger(v)) throw new Error("Enter a number with at most 15 digits.");
  return v;
}

function isPrime(n: number) {
  if (n < 2 || !Number.isInteger(n)) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
  return true;
}

function factorsOf(n: number) {
  n = Math.abs(Math.trunc(n));
  const out: number[] = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      out.push(i);
      if (i * i !== n) out.push(n / i);
    }
  }
  return out.toSorted((a, b) => a - b);
}

function primeFactors(n: number) {
  n = Math.abs(Math.trunc(n));
  const out: number[] = [];
  for (let p = 2; p * p <= n; p++) {
    while (n % p === 0) {
      out.push(p);
      n /= p;
    }
  }
  if (n > 1) out.push(n);
  return out;
}

export function runSoupMath2(engine: string, input: Input): CalcResult | null {
  switch (engine) {
    case "frac-add":
    case "frac-sub":
    case "frac-mul":
    case "frac-div":
    case "frac-average":
    case "frac-all": {
      const a = parseFrac(input, "n1", "d1", 1, 2);
      const b = parseFrac(input, "n2", "d2", 1, 3);
      const op =
        engine === "frac-all"
          ? (input.op || "add")
          : engine === "frac-add"
            ? "add"
            : engine === "frac-sub"
              ? "sub"
              : engine === "frac-mul"
                ? "mul"
                : engine === "frac-div"
                  ? "div"
                  : "average";
      let n: number;
      let d: number;
      if (op === "add") {
        n = a.n * b.d + b.n * a.d;
        d = a.d * b.d;
      } else if (op === "sub") {
        n = a.n * b.d - b.n * a.d;
        d = a.d * b.d;
      } else if (op === "mul") {
        n = a.n * b.n;
        d = a.d * b.d;
      } else if (op === "average") {
        // ((a/b)+(c/d))/2 = (ad+bc)/(2bd)
        n = a.n * b.d + b.n * a.d;
        d = 2 * a.d * b.d;
      } else {
        if (b.n === 0) throw new Error("Cannot divide by zero.");
        n = a.n * b.d;
        d = a.d * b.n;
      }
      const s = simplify(n, d);
      const opLabel =
        op === "add" ? "+" : op === "sub" ? "−" : op === "mul" ? "×" : op === "div" ? "÷" : "avg";
      return ok(
        [
          { label: "Result", value: fracText(s.n, s.d) },
          { label: "Decimal", value: fmt(s.n / s.d) },
          { label: "Mixed", value: mixedText(s.n, s.d) },
        ],
        [
          {
            title: op === "average" ? "Average of fractions" : "Fraction arithmetic",
            detail:
              op === "average"
                ? `((${a.n}/${a.d}) + (${b.n}/${b.d})) / 2 = ${fracText(s.n, s.d)}`
                : `${a.n}/${a.d} ${opLabel} ${b.n}/${b.d} = ${fracText(s.n, s.d)}`,
          },
        ],
      );
    }

    case "frac-simplify": {
      const s = simplify(num(input, "n", 8), num(input, "d", 12));
      return ok(
        [
          { label: "Simplified", value: fracText(s.n, s.d) },
          { label: "Decimal", value: fmt(s.n / s.d) },
        ],
        [{ title: "Simplify", detail: `Divide by GCD` }],
      );
    }

    case "frac-compare": {
      const a = parseFrac(input, "n1", "d1", 2, 3);
      const b = parseFrac(input, "n2", "d2", 3, 5);
      const left = a.n * b.d;
      const right = b.n * a.d;
      const cmp = left === right ? "=" : left > right ? ">" : "<";
      return ok(
        [
          { label: "Comparison", value: `${a.n}/${a.d} ${cmp} ${b.n}/${b.d}` },
          { label: "A decimal", value: fmt(a.n / a.d) },
          { label: "B decimal", value: fmt(b.n / b.d) },
        ],
        [{ title: "Compare", detail: "Cross-multiply numerators and denominators" }],
      );
    }

    case "frac-to-dec": {
      const s = simplify(num(input, "n", 3), num(input, "d", 4));
      return ok(
        [
          { label: "Fraction", value: fracText(s.n, s.d) },
          { label: "Decimal", value: fmt(s.n / s.d) },
          { label: "Percent", value: `${fmt((s.n / s.d) * 100)}%` },
        ],
        [{ title: "Fraction → decimal", detail: "n ÷ d" }],
      );
    }

    case "dec-to-frac": {
      const x = num(input, "value", 0.75);
      const precision = Math.max(1, Math.floor(num(input, "precision", 10000)));
      const s = simplify(x, 1);
      const exact = s.d <= precision;
      const best = exact ? s : bestFraction(x, precision);
      // 0.3333 is usually meant as 1/3, so also offer a small-denominator reading.
      const simple = bestFraction(x, Math.min(100, precision));
      const places = decimals(x);
      const showSimple = simple.d < best.d && places >= 3 && Math.abs(simple.n / simple.d - x) <= 10 ** -places;
      return ok(
        [
          { label: "Decimal", value: String(x) },
          { label: "Fraction", value: fracText(best.n, best.d) },
          { label: "Mixed", value: mixedText(best.n, best.d) },
          ...(showSimple ? [{ label: "If the decimal repeats", value: `≈ ${fracText(simple.n, simple.d)}` }] : []),
        ],
        [
          {
            title: "Decimal → fraction",
            detail: exact
              ? `Write over a power of 10, then divide by the GCF: ${x} = ${fracText(s.n, s.d)}`
              : `Closest fraction with denominator ≤ ${precision}`,
          },
        ],
      );
    }

    case "mixed-to-improper": {
      const whole = num(input, "whole", 2);
      const n = num(input, "n", 1);
      const d = num(input, "d", 3);
      if (![whole, n, d].every(Number.isInteger) || n < 0 || d <= 0) {
        throw new Error("Enter whole numbers, with the sign on the whole part only.");
      }
      const improper = whole * d + (whole < 0 ? -n : n);
      const s = simplify(improper, d);
      return ok(
        [
          { label: "Improper", value: `${s.n}/${s.d}` },
          { label: "Decimal", value: fmt(s.n / s.d) },
        ],
        [{ title: "Mixed → improper", detail: `whole×d + n` }],
      );
    }

    case "improper-to-mixed": {
      const s = simplify(num(input, "n", 7), num(input, "d", 3));
      return ok(
        [
          { label: "Mixed", value: mixedText(s.n, s.d) },
          { label: "Decimal", value: fmt(s.n / s.d) },
        ],
        [{ title: "Improper → mixed", detail: "Divide numerator by denominator" }],
      );
    }

    case "gcf": {
      const nums = (input.data ?? "12,18,24")
        .split(/[,\s]+/)
        .map(Number)
        .filter((v) => Number.isFinite(v) && Number.isInteger(v));
      if (nums.length < 2) throw new Error("Enter at least two integers.");
      const g = nums.reduce((a, b) => gcd(a, b));
      return ok(
        [
          { label: "Numbers", value: nums.join(", ") },
          { label: "GCF / GCD", value: g },
        ],
        [{ title: "GCF", detail: "Euclidean algorithm across all values" }],
      );
    }

    case "lcm-calc": {
      const nums = (input.data ?? "4,6,8")
        .split(/[,\s]+/)
        .map(Number)
        .filter((v) => Number.isFinite(v) && Number.isInteger(v));
      if (nums.length < 2) throw new Error("Enter at least two integers.");
      if (nums.some((v) => v === 0)) throw new Error("Enter non-zero integers.");
      const L = String(
        nums.map((v) => BigInt(Math.abs(v))).reduce((a, b) => (a / gcdBig(a, b)) * b),
      );
      return ok(
        [
          { label: "Numbers", value: nums.join(", ") },
          { label: "LCM", value: L },
        ],
        [{ title: "LCM", detail: "|ab|/gcd(a,b) extended to the list" }],
      );
    }

    case "factors": {
      const n = wholeNumber(num(input, "n", 36));
      if (n === 0) throw new Error("Every integer divides 0. Enter a non-zero whole number.");
      const f = factorsOf(n);
      return ok(
        [
          { label: "n", value: n },
          { label: "Factor count", value: f.length },
          { label: "Factors", value: f.join(", ") },
        ],
        [{ title: "Factors", detail: `Positive divisors of ${n}` }],
      );
    }

    case "prime-factors": {
      const n = wholeNumber(num(input, "n", 84));
      if (n < 2) throw new Error("Enter an integer ≥ 2.");
      const pf = primeFactors(n);
      return ok(
        [
          { label: "n", value: n },
          { label: "Prime factors", value: pf.join(" × ") },
          { label: "Is prime?", value: isPrime(n) ? "Yes" : "No" },
        ],
        [{ title: "Prime factorization", detail: pf.join(" × ") }],
      );
    }

    case "prime-check": {
      const n = wholeNumber(num(input, "n", 97));
      const pf = n > 1 && !isPrime(n) ? primeFactors(n) : [];
      return ok(
        [
          { label: "n", value: n },
          { label: "Prime?", value: isPrime(n) ? "Yes" : "No" },
          ...(pf.length ? [{ label: "Prime factors", value: pf.join(" × ") }] : []),
          ...(n < 2 ? [{ label: "Why", value: "Primes are whole numbers greater than 1" }] : []),
        ],
        [{ title: "Primality", detail: "Trial division up to √n" }],
      );
    }

    case "primes-list": {
      const max = Math.min(10000, Math.max(2, Math.floor(num(input, "max", 100))));
      const primes: number[] = [];
      for (let i = 2; i <= max; i++) if (isPrime(i)) primes.push(i);
      return ok(
        [
          { label: "Up to", value: max },
          { label: "Count", value: primes.length },
          { label: "Primes", value: primes.join(", ") },
        ],
        [{ title: "Prime list", detail: `All primes ≤ ${max}` }],
      );
    }

    case "ratio-simplify": {
      const a = num(input, "a", 8);
      const b = num(input, "b", 12);
      if (a === 0 && b === 0) throw new Error("Both parts of the ratio are 0.");
      const [wa, wb] = toWhole(a, b);
      const g = gcd(wa, wb);
      return ok(
        [
          { label: "Original", value: `${fmt(a)} : ${fmt(b)}` },
          { label: "Simplified", value: `${wa / g} : ${wb / g}` },
          { label: "As fraction", value: `${wa / g}/${wb / g}` },
        ],
        [
          {
            title: "Simplify ratio",
            detail: `${wa === a && wb === b ? "" : `Clear decimals: ${wa} : ${wb}. `}Divide both parts by GCD=${g}`,
          },
        ],
      );
    }

    case "unit-rate": {
      const a = num(input, "a", 12);
      const b = num(input, "b", 3);
      if (b === 0) throw new Error("Second quantity cannot be 0.");
      return ok(
        [
          { label: "Unit rate", value: fmt(a / b) },
          { label: "Per 1", value: `${fmt(a / b)} per 1` },
        ],
        [{ title: "Unit rate", detail: `a ÷ b` }],
      );
    }

    case "sci-notation": {
      const x = num(input, "value", 12300);
      const e = x.toExponential();
      const [coef, expText] = e.split("e");
      const exp = Number(expText);
      return ok(
        [
          { label: "Scientific", value: `${coef} × 10^${exp}` },
          { label: "E notation", value: e },
        ],
        [{ title: "Scientific notation", detail: `a × 10^n with 1 ≤ |a| < 10` }],
      );
    }

    case "sig-figs": {
      const raw = String(input.value ?? "0.00340");
      const cleaned = raw.trim().replace(/,(?=\d{3})/g, "");
      if (!cleaned || !Number.isFinite(Number(cleaned))) throw new Error("Enter a numeric value.");
      const [mantissa] = cleaned.replace(/^[+-]/, "").split(/e/i);
      const hasPoint = mantissa.includes(".");
      const digits = mantissa.replace(".", "").replace(/^0+/, "");
      const plainInteger = !hasPoint && !/e/i.test(cleaned);
      const count = (plainInteger ? digits.replace(/0+$/, "") : digits).length || 1;
      const ambiguous = plainInteger && /0$/.test(digits);
      return ok(
        [
          { label: "Value", value: cleaned },
          { label: "Significant figures", value: count },
          ...(ambiguous
            ? [{ label: "Note", value: `Trailing zeros without a decimal point are ambiguous (up to ${digits.length} if they were measured)` }]
            : []),
        ],
        [{ title: "Sig figs", detail: "Standard significant-figure counting rules" }],
      );
    }

    case "modulo": {
      const a = num(input, "a", 17);
      const b = num(input, "b", 5);
      if (b === 0) throw new Error("Modulo by 0 is undefined.");
      return ok(
        [
          { label: "a mod b", value: fmt(((a % b) + b) % b) },
          { label: "Quotient", value: fmt(Math.trunc(a / b)) },
          { label: "Remainder", value: fmt(a % b) },
        ],
        [{ title: "Modulo", detail: `a = q·b + r` }],
      );
    }

    case "rounding": {
      const x = num(input, "value", 3.14159);
      const places = num(input, "places", 2);
      if (!Number.isInteger(places) || places < 0 || places > 12) {
        throw new Error("Decimal places must be a whole number from 0 to 12.");
      }
      const show = (scaled: number) => (shift(scaled, -places) || 0).toFixed(places);
      const s = shift(x, places);
      return ok(
        [
          { label: "Half-up", value: show(Math.sign(s) * Math.round(Math.abs(s))) },
          { label: "Floor", value: show(Math.floor(s)) },
          { label: "Ceil", value: show(Math.ceil(s)) },
          { label: "Trunc", value: show(Math.trunc(s)) },
        ],
        [{ title: "Rounding", detail: `${places} decimal place(s)` }],
      );
    }

    case "place-value": {
      const x = wholeNumber(num(input, "value", 3456));
      const s = String(Math.abs(x));
      const names = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands", "millions", "ten millions", "hundred millions", "billions"];
      const fields = [...s].toReversed().map((digit, i) => ({
        label: names[i] ?? `10^${i}`,
        value: digit,
      }));
      return ok(fields.toReversed(), [{ title: "Place value", detail: String(x) }]);
    }

    case "expanded-form": {
      const x = wholeNumber(num(input, "value", 3456));
      const s = String(Math.abs(x));
      const parts: string[] = [];
      for (let i = 0; i < s.length; i++) {
        const digit = Number(s[i]);
        if (!digit) continue;
        parts.push(String(digit * 10 ** (s.length - 1 - i)));
      }
      const joined = parts.join(" + ");
      const exp = x < 0 ? (parts.length > 1 ? `-(${joined})` : `-${joined}`) : joined;
      return ok(
        [{ label: "Expanded form", value: exp || "0" }],
        [{ title: "Expanded form", detail: exp }],
      );
    }

    case "log-eq": {
      const base = num(input, "base", 10);
      const arg = num(input, "arg", 1000);
      if (base <= 0 || base === 1) throw new Error("Base must be > 0 and ≠ 1.");
      if (arg <= 0) throw new Error("Argument must be > 0.");
      const value = Math.log(arg) / Math.log(base);
      return ok(
        [
          { label: `log_${fmt(base)}(${fmt(arg)})`, value: fmt(value) },
          { label: "ln", value: fmt(Math.log(arg)) },
          { label: "log10", value: fmt(Math.log10(arg)) },
        ],
        [{ title: "Logarithm", detail: `log_b(a) = ln(a)/ln(b)` }],
      );
    }

    case "radical-simplify": {
      const n = wholeNumber(num(input, "n", 72));
      if (n < 0) throw new Error("Enter a non-negative integer for this simplifier.");
      let m = n;
      let outside = 1;
      for (let i = 2; i * i <= m; i++) {
        while (m % (i * i) === 0) {
          outside *= i;
          m /= i * i;
        }
      }
      return ok(
        [
          { label: "Original", value: `√${n}` },
          { label: "Simplified", value: m === 1 ? `${outside}` : outside === 1 ? `√${m}` : `${outside}√${m}` },
        ],
        [{ title: "Simplify radical", detail: "Factor out perfect squares" }],
      );
    }

    case "foil": {
      const a = num(input, "a", 2);
      const b = num(input, "b", 3);
      const c = num(input, "c", 4);
      const d = num(input, "d", 5);
      // (ax+b)(cx+d)
      const A = a * c;
      const B = a * d + b * c;
      const C = b * d;
      return ok(
        [
          { label: "Expanded", value: fmtPoly([[A, "x²"], [B, "x"], [C, ""]]) },
          { label: "First", value: fmt(a * c) },
          { label: "Outer", value: fmt(a * d) },
          { label: "Inner", value: fmt(b * c) },
          { label: "Last", value: fmt(b * d) },
        ],
        [{ title: "FOIL", detail: `(${fmtPoly([[a, "x"], [b, ""]])})(${fmtPoly([[c, "x"], [d, ""]])})` }],
      );
    }

    case "diff-squares": {
      const a = num(input, "a", 5);
      const b = num(input, "b", 3);
      return ok(
        [
          { label: "a² − b²", value: fmt(a * a - b * b) },
          { label: "Factored", value: `(${fmt(a)} − ${b < 0 ? `(${fmt(b)})` : fmt(b)})(${fmt(a)} + ${b < 0 ? `(${fmt(b)})` : fmt(b)}) = ${fmt(a - b)} × ${fmt(a + b)}` },
        ],
        [{ title: "Difference of squares", detail: `a² − b² = (a−b)(a+b)` }],
      );
    }

    case "complete-square": {
      const a = num(input, "a", 1);
      const b = num(input, "b", -6);
      const c = num(input, "c", 5);
      if (a === 0) throw new Error("a cannot be 0.");
      const h = -b / (2 * a) || 0;
      const k = c - (b * b) / (4 * a);
      const square = h === 0 ? "x²" : `(x ${h < 0 ? "+" : "−"} ${fmt(Math.abs(h))})²`;
      return ok(
        [
          { label: "Vertex form", value: fmtPoly([[a, square], [k, ""]]) },
          { label: "h", value: fmt(h) },
          { label: "k", value: fmt(k) },
        ],
        [{ title: "Complete the square", detail: `a(x−h)² + k` }],
      );
    }

    case "cubic-eq": {
      const a = num(input, "a", 1);
      const b = num(input, "b", -6);
      const c = num(input, "c", 11);
      const d = num(input, "d", -6);
      if (a === 0) throw new Error("Leading coefficient a cannot be 0.");
      const roots = cubicRealRoots(a, b, c, d);
      const fields: CalcResult["fields"] = [
        { label: "Equation", value: `${fmtPoly([[a, "x³"], [b, "x²"], [c, "x"], [d, ""]])} = 0` },
      ];
      if (roots.length === 3) {
        roots.forEach((r, i) => fields.push({ label: `Root ${i + 1}`, value: fmt(r) }));
      } else {
        // Divide out the real root; the remaining quadratic has complex roots.
        const r = roots[0];
        const B = b + a * r;
        const C = c + B * r;
        const real = -B / (2 * a) || 0;
        const imag = Math.sqrt(Math.max(0, 4 * a * C - B * B)) / Math.abs(2 * a);
        fields.push(
          { label: "Real root", value: fmt(r) },
          { label: "Complex root 2", value: `${fmt(real)} + ${fmt(imag)}i` },
          { label: "Complex root 3", value: `${fmt(real)} − ${fmt(imag)}i` },
        );
      }
      return ok(fields, [{ title: "Cubic equation", detail: `ax³+bx²+cx+d=0` }]);
    }

    case "dot-product": {
      const a = (input.a ?? "1,2,3").trim().split(/[,\s]+/).map(Number);
      const b = (input.b ?? "4,5,6").trim().split(/[,\s]+/).map(Number);
      if (a.length !== b.length || !a.every(Number.isFinite) || !b.every(Number.isFinite)) {
        throw new Error("Enter equal-length numeric vectors.");
      }
      const dot = a.reduce((s, v, i) => s + v * b[i], 0);
      return ok(
        [
          { label: "Dimension", value: a.length },
          { label: "Dot product", value: fmt(dot) },
        ],
        [{ title: "Dot product", detail: `Σ a_i b_i` }],
      );
    }

    case "multifactorial": {
      const n = Math.trunc(num(input, "n", 10));
      const k = Math.max(1, Math.trunc(num(input, "k", 2)));
      if (n < 0) throw new Error("n must be ≥ 0.");
      if (n > 1000) throw new Error("Enter n up to 1000.");
      let r = BigInt(1);
      for (let i = n; i > 0; i -= k) r *= BigInt(i);
      return ok(
        [{ label: `${n}${ "!".repeat(Math.min(k, 6))}`, value: String(r) }],
        [{ title: "Multifactorial", detail: `n!... (${k} bangs)` }],
      );
    }

    default:
      return null;
  }
}
