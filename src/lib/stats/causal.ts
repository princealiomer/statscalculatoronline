import { mean, stdev, variance } from "./descriptive";
import { multipleLinearRegression, simpleLinearRegression } from "./regression";

export function twoStageLS(y: number[], x: number[], z: number[]) {
  const n = Math.min(y.length, x.length, z.length);
  const ys = y.slice(0, n);
  const xs = x.slice(0, n);
  const zs = z.slice(0, n);
  if (n < 3) throw new Error("Need at least 3 rows (y,x,z).");
  const first = simpleLinearRegression(zs, xs);
  const xhat = zs.map((zi) => first.intercept + first.slope * zi);
  const second = simpleLinearRegression(xhat, ys);
  const beta = second.slope;
  const residuals = ys.map((yi, i) => yi - second.intercept - beta * xhat[i]);
  const sse = residuals.reduce((s, e) => s + e * e, 0);
  const mxh = mean(xhat);
  const sxx = xhat.reduce((s, xh) => s + (xh - mxh) ** 2, 0);
  const se = sxx > 0 ? Math.sqrt(sse / Math.max(1, n - 2) / sxx) : NaN;
  return { beta, se, n, firstStageF: first.slope };
}

export function rddLocalLinear(y: number[], x: number[], cutoff: number, bandwidth?: number) {
  const n = y.length;
  if (n < 4) throw new Error("Need at least 4 observations.");
  let bw =
    bandwidth != null && Number.isFinite(bandwidth) && bandwidth > 0
      ? bandwidth
      : stdev(x, true) || Math.max(...x.map((xi) => Math.abs(xi - cutoff)), 1);
  const xc = x.map((xi) => xi - cutoff);
  const treat = x.map((xi) => (xi >= cutoff ? 1 : 0));
  const filter = (band: number) => {
    const Y: number[] = [];
    const Xcols: number[][] = [];
    for (let i = 0; i < n; i++) {
      if (Math.abs(xc[i]) > band) continue;
      Y.push(y[i]);
      Xcols.push([treat[i], xc[i], treat[i] * xc[i]]);
    }
    return { Y, Xcols };
  };
  let { Y, Xcols } = filter(bw);
  if (Y.length < 4) {
    bw = Math.max(...x.map((xi) => Math.abs(xi - cutoff)), bw);
    ({ Y, Xcols } = filter(bw));
  }
  if (Y.length < 4) throw new Error(`Too few points within bandwidth ${fmtNum(bw)}; widen bandwidth.`);
  const fit = multipleLinearRegression(Xcols, Y);
  const late = fit.beta[1];
  const fitted = Xcols.map((row) => fit.beta[0] + row.reduce((s, v, j) => s + v * fit.beta[j + 1], 0));
  const sse = Y.reduce((s, yi, i) => s + (yi - fitted[i]) ** 2, 0);
  const mse = sse / Math.max(1, Y.length - 4);
  const tMean = mean(Xcols.map((r) => r[0]));
  const sTT = Xcols.reduce((s, r) => s + (r[0] - tMean) ** 2, 0);
  const se = sTT > 0 ? Math.sqrt(mse / sTT) : NaN;
  return { late, se, n: Y.length, bandwidth: bw, cutoff };
}

function fmtNum(v: number) {
  return Math.round(v * 1e4) / 1e4;
}

export function panelFixedEffects(y: number[], x: number[], entity: (string | number)[]) {
  const n = y.length;
  if (n < 3) throw new Error("Need at least 3 rows (y,x,entity).");
  const entKey = entity.map(String);
  const sums = new Map<string, { sy: number; sx: number; c: number }>();
  for (let i = 0; i < n; i++) {
    const e = entKey[i];
    const cur = sums.get(e) ?? { sy: 0, sx: 0, c: 0 };
    cur.sy += y[i];
    cur.sx += x[i];
    cur.c++;
    sums.set(e, cur);
  }
  const yw: number[] = [];
  const xw: number[] = [];
  for (let i = 0; i < n; i++) {
    const m = sums.get(entKey[i])!;
    yw.push(y[i] - m.sy / m.c);
    xw.push(x[i] - m.sx / m.c);
  }
  const sxx = xw.reduce((s, xi) => s + xi * xi, 0);
  if (sxx < 1e-12) throw new Error("Within variation in x is zero after demeaning.");
  const beta = xw.reduce((s, xi, i) => s + xi * yw[i], 0) / sxx;
  const resid = yw.map((yi, i) => yi - beta * xw[i]);
  const sse = resid.reduce((s, e) => s + e * e, 0);
  const nEnt = sums.size;
  const df = Math.max(1, n - nEnt - 1);
  const se = Math.sqrt(sse / df / sxx);
  return { beta, se, n, entities: nEnt };
}

export function parseCrossoverRows(
  data: string,
): { period1: number[]; period2: number[]; sequence: string[] } {
  const lines = data
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const period1: number[] = [];
  const period2: number[] = [];
  const sequence: string[] = [];
  for (const line of lines) {
    const p = line.split(/[,;\t]+/).map((s) => s.trim());
    if (p.length >= 4) {
      period1.push(Number(p[1]));
      period2.push(Number(p[2]));
      sequence.push(p[3]);
    } else if (p.length >= 3) {
      period1.push(Number(p[0]));
      period2.push(Number(p[1]));
      sequence.push(p[2]);
    }
  }
  return { period1, period2, sequence };
}

/**
 * Hills–Armitage 2×2 crossover treatment effect:
 * τ̂ = (δ̄_AB − δ̄_BA) / 2 where δ = period2 − period1,
 * SE from pooled within-sequence variance of period differences.
 */
export function crossoverTreatmentEffect(
  period1: number[],
  period2: number[],
  sequence: string[],
): { effect: number; se: number; n: number } {
  const n = Math.min(period1.length, period2.length, sequence.length);
  if (n < 2) throw new Error("Need at least 2 subjects.");
  const ab: number[] = [];
  const ba: number[] = [];
  for (let i = 0; i < n; i++) {
    const seq = sequence[i].trim().toUpperCase();
    const delta = period2[i] - period1[i];
    if (seq === "AB") ab.push(delta);
    else if (seq === "BA") ba.push(delta);
    else throw new Error(`Sequence must be AB or BA (row ${i + 1}: ${sequence[i]}).`);
  }
  if (ab.length < 1 || ba.length < 1) {
    throw new Error("Need at least one subject in each of AB and BA.");
  }
  const effect = (mean(ab) - mean(ba)) / 2;
  const df = ab.length + ba.length - 2;
  const ss =
    (ab.length > 1 ? variance(ab, true) * (ab.length - 1) : 0) +
    (ba.length > 1 ? variance(ba, true) * (ba.length - 1) : 0);
  const sp2 = df > 0 ? ss / df : 0;
  const se = Math.sqrt((sp2 / 4) * (1 / ab.length + 1 / ba.length));
  return { effect, se, n };
}

export type VintageSummary = {
  cohorts: number;
  ages: number;
  overallMean: number;
  table: { cohort: string; age: number; mean: number; n: number }[];
};

export function vintageSummary(
  cohort: string[],
  age: number[],
  rate: number[],
): VintageSummary {
  const n = Math.min(cohort.length, age.length, rate.length);
  const key = (c: string, a: number) => `${c}|${a}`;
  const buckets = new Map<string, { sum: number; c: number; cohort: string; age: number }>();
  for (let i = 0; i < n; i++) {
    const k = key(cohort[i], age[i]);
    const cur = buckets.get(k) ?? { sum: 0, c: 0, cohort: cohort[i], age: age[i] };
    cur.sum += rate[i];
    cur.c++;
    buckets.set(k, cur);
  }
  const table = [...buckets.values()]
    .map((b) => ({ cohort: b.cohort, age: b.age, mean: b.sum / b.c, n: b.c }))
    .toSorted((a, b) => a.cohort.localeCompare(b.cohort) || a.age - b.age);
  const overallMean = n > 0 ? rate.slice(0, n).reduce((a, b) => a + b, 0) / n : 0;
  const cohorts = new Set(cohort.slice(0, n)).size;
  const ages = new Set(age.slice(0, n)).size;
  return { cohorts, ages, overallMean, table };
}
