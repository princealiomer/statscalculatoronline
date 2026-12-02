export function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return "—";
  // Explicit small digit counts are decimal places (money, percents) — not significant figures.
  if (digits <= 2) {
    return n.toFixed(digits);
  }
  if (Math.abs(n) >= 1e6 || (Math.abs(n) > 0 && Math.abs(n) < 1e-4)) {
    return n.toExponential(Math.min(digits, 6));
  }
  // Prefer fixed decimals so means (16.9167) and loadings (0.981) stay readable.
  if (Number.isInteger(n) || Object.is(n, -0) || n === Math.trunc(n)) {
    return String(Math.trunc(n));
  }
  const fixed = n.toFixed(digits);
  return fixed.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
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
};
