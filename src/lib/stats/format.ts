export function fmt(n: number, digits = 4): string {
  if (Number.isNaN(n)) return "—";
  if (!Number.isFinite(n)) return n > 0 ? "∞" : "−∞";
  // Explicit small digit counts are decimal places (money, percents) — not significant figures.
  if (digits <= 2) {
    const s = n.toFixed(digits);
    return Number(s) === 0 ? s.replace("-", "") : s;
  }
  const abs = Math.abs(n);
  if (abs >= 1e15 || (abs > 0 && abs < 1e-4)) {
    return n.toExponential(Math.min(digits, 6));
  }
  if (Number.isInteger(n)) return String(n === 0 ? 0 : n);
  // Values under 1: keep 4 significant figures (0.0005609, 0.08312) instead of blunt 4 decimals.
  if (abs < 1) {
    const places = -Math.floor(Math.log10(abs)) + digits - 1;
    return trimZeros(n.toFixed(Math.min(places, 12)));
  }
  return trimZeros(n.toFixed(digits));
}

function trimZeros(s: string): string {
  return s.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
}

/** Format, treating floating-point residue (e.g. sin 180° = 1.2e-16) as exactly 0. */
export function fmtSnap(n: number, scale = 1): string {
  return fmt(Math.abs(n) < 1e-12 * Math.max(1, scale) ? 0 : n);
}

/** Join signed terms the way they are written by hand: x² − 3x + 2. */
export function fmtPoly(terms: [coef: number, suffix: string][]): string {
  let out = "";
  for (const [coef, suffix] of terms) {
    if (coef === 0) continue;
    const mag = fmt(Math.abs(coef));
    const body = suffix && mag === "1" ? suffix : `${mag}${suffix}`;
    if (!out) out = coef < 0 ? `−${body}` : body;
    else out += coef < 0 ? ` − ${body}` : ` + ${body}`;
  }
  return out || "0";
}

export function fmtP(p: number): string {
  if (!Number.isFinite(p)) return "—";
  if (p < 0.0001) return "< .0001";
  return p.toFixed(4).replace(/^0/, "");
}

export function apaTest(opts: {
  test: string;
  statistic: string;
  value: number;
  df?: number | string;
  p: number;
  alpha?: number;
}): string {
  const reject = opts.p < (opts.alpha ?? 0.05);
  const df =
    opts.df !== undefined
      ? `(${opts.df})`
      : "";
  return (
    `${opts.test}: ${opts.statistic}${df} = ${fmt(opts.value)}, p ${opts.p < 0.001 ? "< .001" : `= ${fmtP(opts.p)}`}. ` +
    `${reject ? "Reject" : "Fail to reject"} the null hypothesis at α = ${opts.alpha ?? 0.05}.`
  );
}

export type Step = { title: string; detail: string };
export type ResultField = { label: string; value: string | number };
export type CalcResult = {
  fields: ResultField[];
  steps: Step[];
  apa?: string;
  error?: string;
  /** Non-blocking remark about the input, e.g. entries that were skipped. */
  notice?: string;
};
