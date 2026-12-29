import jStat from "jstat";
import { mean, median, stdev, variance } from "./descriptive";

export type Alternative = "two-sided" | "less" | "greater";

export function pFromT(t: number, df: number, alt: Alternative): number {
  if (alt === "two-sided") {
    return 2 * (1 - jStat.studentt.cdf(Math.abs(t), df));
  }
  if (alt === "greater") return 1 - jStat.studentt.cdf(t, df);
  return jStat.studentt.cdf(t, df);
}

export function pFromZ(z: number, alt: Alternative): number {
  if (alt === "two-sided") return 2 * (1 - jStat.normal.cdf(Math.abs(z), 0, 1));
  if (alt === "greater") return 1 - jStat.normal.cdf(z, 0, 1);
  return jStat.normal.cdf(z, 0, 1);
}

export function oneSampleT(
  data: number[],
  mu0: number,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  const n = data.length;
  const m = mean(data);
  const s = stdev(data, true);
  if (s === 0) throw new Error("Every value is identical, so there is no variation to test.");
  const se = s / Math.sqrt(n);
  const t = (m - mu0) / se;
  const df = n - 1;
  const p = pFromT(t, df, alt);
  const crit =
    alt === "two-sided"
      ? jStat.studentt.inv(1 - alpha / 2, df)
      : jStat.studentt.inv(1 - alpha, df);
  const moe = crit * se;
  const ci =
    alt === "two-sided"
      ? ([m - moe, m + moe] as const)
      : alt === "greater"
        ? ([m - moe, Infinity] as const)
        : ([-Infinity, m + moe] as const);
  const d = (m - mu0) / s;
  return { n, mean: m, sd: s, se, t, df, p, ci, d, alpha, reject: p < alpha };
}

export function oneSampleZ(
  data: number[],
  mu0: number,
  sigma: number,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  const n = data.length;
  const m = mean(data);
  const se = sigma / Math.sqrt(n);
  const z = (m - mu0) / se;
  const p = pFromZ(z, alt);
  const crit =
    alt === "two-sided"
      ? jStat.normal.inv(1 - alpha / 2, 0, 1)
      : jStat.normal.inv(1 - alpha, 0, 1);
  const moe = crit * se;
  return {
    n,
    mean: m,
    se,
    z,
    p,
    ci: [alt === "less" ? -Infinity : m - moe, alt === "greater" ? Infinity : m + moe] as const,
    alpha,
    reject: p < alpha,
  };
}

export function pairedT(
  x: number[],
  y: number[],
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  const n = Math.min(x.length, y.length);
  const d = Array.from({ length: n }, (_, i) => x[i] - y[i]);
  return { ...oneSampleT(d, 0, alt, alpha), differences: d };
}

export function twoSampleT(
  a: number[],
  b: number[],
  equalVar: boolean,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  const n1 = a.length;
  const n2 = b.length;
  const m1 = mean(a);
  const m2 = mean(b);
  const s1 = stdev(a, true);
  const s2 = stdev(b, true);
  if (s1 === 0 && s2 === 0) throw new Error("Both groups have no variation, so a t-test is undefined.");
  let se: number;
  let df: number;
  let t: number;
  if (equalVar) {
    const sp = Math.sqrt(
      ((n1 - 1) * s1 ** 2 + (n2 - 1) * s2 ** 2) / (n1 + n2 - 2),
    );
    se = sp * Math.sqrt(1 / n1 + 1 / n2);
    df = n1 + n2 - 2;
    t = (m1 - m2) / se;
  } else {
    se = Math.sqrt(s1 ** 2 / n1 + s2 ** 2 / n2);
    // Welch–Satterthwaite df: both terms use (n − 1), not (n₂ − 2).
    const num = (s1 ** 2 / n1 + s2 ** 2 / n2) ** 2;
    const den =
      (s1 ** 2 / n1) ** 2 / (n1 - 1) + (s2 ** 2 / n2) ** 2 / (n2 - 1);
    df = num / den;
    t = (m1 - m2) / se;
  }
  const p = pFromT(t, df, alt);
  const crit = jStat.studentt.inv(1 - alpha / 2, df);
  const moe = crit * se;
  const pooled = equalVar
    ? Math.sqrt(((n1 - 1) * s1 ** 2 + (n2 - 1) * s2 ** 2) / (n1 + n2 - 2))
    : Math.sqrt((s1 ** 2 + s2 ** 2) / 2);
  const d = pooled === 0 ? 0 : (m1 - m2) / pooled;
  return {
    n1,
    n2,
    m1,
    m2,
    s1,
    s2,
    se,
    t,
    df,
    p,
    ci: [m1 - m2 - moe, m1 - m2 + moe] as const,
    d,
    alpha,
    reject: p < alpha,
    equalVar,
  };
}

export function twoSampleZ(
  a: number[],
  b: number[],
  sigma1: number,
  sigma2: number,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  const n1 = a.length;
  const n2 = b.length;
  const m1 = mean(a);
  const m2 = mean(b);
  const se = Math.sqrt(sigma1 ** 2 / n1 + sigma2 ** 2 / n2);
  const z = (m1 - m2) / se;
  const p = pFromZ(z, alt);
  return { n1, n2, m1, m2, se, z, p, alpha, reject: p < alpha };
}

export function oneWayAnova(groups: number[][]) {
  const k = groups.length;
  const ns = groups.map((g) => g.length);
  const N = ns.reduce((a, b) => a + b, 0);
  const means = groups.map(mean);
  const grand =
    groups.flat().reduce((a, b) => a + b, 0) / N;
  const ssb = means.reduce((s, m, i) => s + ns[i] * (m - grand) ** 2, 0);
  const ssw = groups.reduce(
    (s, g, i) => s + g.reduce((ss, x) => ss + (x - means[i]) ** 2, 0),
    0,
  );
  const dfb = k - 1;
  const dfw = N - k;
  const msb = ssb / dfb;
  if (dfw < 1) throw new Error("At least one group needs 2 or more values.");
  if (ssw <= 1e-12 * ssb || ssw + ssb === 0) {
    throw new Error("There is no variation within the groups, so F is undefined.");
  }
  const msw = ssw / dfw;
  const F = msb / msw;
  const p = 1 - jStat.centralF.cdf(F, dfb, dfw);
  return { k, N, means, grand, ssb, ssw, dfb, dfw, msb, msw, F, p };
}

/** Welch one-way ANOVA (unequal variances). */
export function welchAnova(groups: number[][]) {
  const k = groups.length;
  if (k < 2) throw new Error("Welch ANOVA needs 2+ groups.");
  const ns = groups.map((g) => g.length);
  const means = groups.map(mean);
  const vars = groups.map((g) => variance(g, true));
  for (let i = 0; i < k; i++) {
    if (ns[i] < 2) throw new Error("Each group needs at least 2 observations for Welch ANOVA.");
    if (vars[i] <= 0) throw new Error("Welch ANOVA needs positive within-group variance.");
  }
  const weights = ns.map((n, i) => n / vars[i]);
  const W = weights.reduce((a, b) => a + b, 0);
  const grand = weights.reduce((s, w, i) => s + w * means[i], 0) / W;
  const numerator = weights.reduce((s, w, i) => s + w * (means[i] - grand) ** 2, 0) / (k - 1);
  let lambda = 0;
  for (let i = 0; i < k; i++) {
    lambda += (1 - weights[i] / W) ** 2 / (ns[i] - 1);
  }
  const denomAdj = 1 + (2 * (k - 2) * lambda) / (k * k - 1);
  const F = numerator / denomAdj;
  const df1 = k - 1;
  const df2 = (k * k - 1) / (3 * lambda);
  const p = 1 - jStat.centralF.cdf(F, df1, df2);
  return { k, ns, means, vars, weights, F, df1, df2, p, grand };
}

/** Successes must be a whole number from 0 to n. */
export function checkProportion(x: number, n: number) {
  if (!Number.isInteger(n) || n < 1) throw new Error("The sample size n must be a whole number of 1 or more.");
  if (!Number.isInteger(x) || x < 0 || x > n) {
    throw new Error(`Successes must be a whole number from 0 to n (${n}).`);
  }
}

export function oneProportionZ(
  successes: number,
  n: number,
  p0: number,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  checkProportion(successes, n);
  if (!(p0 > 0 && p0 < 1)) throw new Error("The null proportion must be between 0 and 1.");
  const phat = successes / n;
  const se = Math.sqrt((p0 * (1 - p0)) / n);
  const z = (phat - p0) / se;
  const p = pFromZ(z, alt);
  return { phat, se, z, p, alpha, reject: p < alpha, n, successes };
}

/** Exact binomial test (Clopper–style two-sided via likelihood / density method). */
export function binomialTest(
  successes: number,
  n: number,
  p0: number,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  if (!Number.isFinite(successes) || !Number.isFinite(n) || !Number.isFinite(p0)) {
    throw new Error("Provide successes, n, and p0.");
  }
  if (n <= 0 || !Number.isInteger(n)) throw new Error("n must be a positive integer.");
  if (successes < 0 || successes > n || !Number.isInteger(successes)) {
    throw new Error("successes must be an integer between 0 and n.");
  }
  if (p0 < 0 || p0 > 1) throw new Error("p0 must be between 0 and 1.");

  const phat = successes / n;
  // Logs avoid underflow: p0ⁿ is 0 in floating point once n is in the thousands.
  const logN = jStat.gammaln(n + 1);
  const pmf = (k: number) => {
    if (p0 === 0) return Number(k === 0);
    if (p0 === 1) return Number(k === n);
    return Math.exp(
      logN - jStat.gammaln(k + 1) - jStat.gammaln(n - k + 1) + k * Math.log(p0) + (n - k) * Math.log1p(-p0),
    );
  };
  const between = (from: number, to: number) => {
    let sum = 0;
    for (let k = from; k <= to; k++) sum += pmf(k);
    return Math.min(1, sum);
  };
  let p: number;
  if (alt === "greater") {
    p = between(successes, n);
  } else if (alt === "less") {
    p = between(0, successes);
  } else {
    // Two-sided: every outcome no more likely than the observed one.
    const cutoff = pmf(successes) * (1 + 1e-7);
    let sum = 0;
    for (let k = 0; k <= n; k++) {
      const pk = pmf(k);
      if (pk <= cutoff) sum += pk;
    }
    p = Math.min(1, sum);
  }
  return { phat, p, alpha, reject: p < alpha, n, successes, method: "exact" as const };
}

export function twoProportionZ(
  x1: number,
  n1: number,
  x2: number,
  n2: number,
  alt: Alternative = "two-sided",
  alpha = 0.05,
) {
  checkProportion(x1, n1);
  checkProportion(x2, n2);
  const p1 = x1 / n1;
  const p2 = x2 / n2;
  const pPool = (x1 + x2) / (n1 + n2);
  const se = Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2));
  if (se === 0) throw new Error("Both groups are all successes or all failures, so there is no difference to test.");
  const z = (p1 - p2) / se;
  const p = pFromZ(z, alt);
  return { p1, p2, pPool, se, z, p, alpha, reject: p < alpha };
}

export function chiSquareGof(observed: number[], expected?: number[]) {
  const n = observed.reduce((a, b) => a + b, 0);
  if (observed.some((o) => o < 0) || n <= 0) throw new Error("Observed counts must be 0 or more, with a positive total.");
  let exp = expected ?? observed.map(() => n / observed.length);
  if (exp.length !== observed.length) {
    throw new Error(`Enter one expected value per category: ${observed.length} observed, ${exp.length} expected.`);
  }
  if (exp.some((e) => !(e > 0))) throw new Error("Every expected value must be greater than 0.");
  // Expected proportions or ratios (e.g. 9:3:3:1) are scaled to the observed total.
  const expTotal = exp.reduce((a, b) => a + b, 0);
  if (Math.abs(expTotal - n) > 1e-9 * n) exp = exp.map((e) => (e * n) / expTotal);
  const chi2 = observed.reduce(
    (s, o, i) => s + (o - exp[i]) ** 2 / exp[i],
    0,
  );
  const df = observed.length - 1;
  const p = 1 - jStat.chisquare.cdf(chi2, df);
  return { chi2, df, p, expected: exp, observed };
}

export function chiSquareIndependence(table: number[][]) {
  const rows = table.length;
  const cols = table[0].length;
  const rowSums = table.map((r) => r.reduce((a, b) => a + b, 0));
  const colSums = Array.from({ length: cols }, (_, j) =>
    table.reduce((s, r) => s + r[j], 0),
  );
  const N = rowSums.reduce((a, b) => a + b, 0);
  if (rows < 2 || cols < 2) throw new Error("The table needs at least 2 rows and 2 columns.");
  if (table.some((r) => r.some((v) => v < 0))) throw new Error("Counts cannot be negative.");
  if (rowSums.some((v) => v === 0) || colSums.some((v) => v === 0)) {
    throw new Error("A row or column adds up to 0. Remove it before running the test.");
  }
  let chi2 = 0;
  const expected: number[][] = [];
  for (let i = 0; i < rows; i++) {
    expected[i] = [];
    for (let j = 0; j < cols; j++) {
      const e = (rowSums[i] * colSums[j]) / N;
      expected[i][j] = e;
      chi2 += (table[i][j] - e) ** 2 / e;
    }
  }
  const df = (rows - 1) * (cols - 1);
  const p = 1 - jStat.chisquare.cdf(chi2, df);
  return { chi2, df, p, expected, N };
}

const logFactorial = (n: number): number => jStat.gammaln(n + 1);

export function fishersExact(a: number, b: number, c: number, d: number) {
  if (![a, b, c, d].every((v) => Number.isInteger(v) && v >= 0)) {
    throw new Error("Fisher’s exact test needs whole-number counts of 0 or more.");
  }
  const n = a + b + c + d;
  if (n === 0) throw new Error("The table is empty.");
  const row1 = a + b;
  const col1 = a + c;
  const logFixed =
    logFactorial(row1) + logFactorial(n - row1) + logFactorial(col1) + logFactorial(n - col1) - logFactorial(n);
  const prob = (x: number) =>
    Math.exp(
      logFixed -
        logFactorial(x) -
        logFactorial(row1 - x) -
        logFactorial(col1 - x) -
        logFactorial(n - row1 - col1 + x),
    );
  // Two-sided: sum every table with the same margins that is no more likely than the observed one.
  const pObs = prob(a);
  let p = 0;
  for (let x = Math.max(0, row1 + col1 - n); x <= Math.min(row1, col1); x++) {
    const px = prob(x);
    if (px <= pObs * (1 + 1e-7)) p += px;
  }
  const oddsRatio = b * c === 0 ? (a * d === 0 ? NaN : Infinity) : (a * d) / (b * c);
  return { p: Math.min(1, p), oddsRatio };
}

/**
 * Number of ways to choose `take` of the integers 1…n with each possible sum.
 * Counting by dynamic programming keeps exact rank tests instant at any size used here.
 */
function rankSumCounts(n: number, take: number): number[] {
  const maxSum = (n * (n + 1)) / 2;
  const ways = Array.from({ length: take + 1 }, () => new Array<number>(maxSum + 1).fill(0));
  ways[0][0] = 1;
  for (let r = 1; r <= n; r++) {
    for (let k = Math.min(take, r); k >= 1; k--) {
      for (let s = maxSum; s >= r; s--) ways[k][s] += ways[k - 1][s - r];
    }
  }
  return ways[take];
}

/** Tail p-value for a discrete null distribution given as counts per value. */
function exactTail(counts: number[], observed: number, alt: Alternative): number {
  let total = 0;
  let below = 0;
  let above = 0;
  counts.forEach((c, v) => {
    total += c;
    if (v <= observed) below += c;
    if (v >= observed) above += c;
  });
  if (alt === "less") return below / total;
  if (alt === "greater") return above / total;
  return Math.min(1, (2 * Math.min(below, above)) / total);
}

const tieSum = (values: number[]): number => {
  const counts = new Map<number, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  let s = 0;
  for (const t of counts.values()) s += t ** 3 - t;
  return s;
};

export function mannWhitney(
  a: number[],
  b: number[],
  alt: Alternative = "two-sided",
) {
  const n1 = a.length;
  const n2 = b.length;
  const N = n1 + n2;
  const pooled = [...a, ...b];
  const ranks = averageRanks(pooled);
  const R1 = ranks.slice(0, n1).reduce((s, r) => s + r, 0);
  const U1 = R1 - (n1 * (n1 + 1)) / 2;
  const U2 = n1 * n2 - U1;
  const U = Math.min(U1, U2);
  const mu = (n1 * n2) / 2;
  const ties = tieSum(pooled);
  const sigma = Math.sqrt(((n1 * n2) / 12) * (N + 1 - ties / (N * (N - 1))));
  if (sigma === 0) throw new Error("All values are identical, so the groups cannot be compared.");

  const useExact = ties === 0 && n1 <= 20 && n2 <= 20;
  let z = (U - mu) / sigma;
  let p: number;
  if (useExact) {
    p = exactTail(rankSumCounts(N, n1).slice((n1 * (n1 + 1)) / 2), U1, alt);
  } else {
    // Tie-corrected normal approximation with a 0.5 continuity correction.
    z = Math.min(0, U - mu + 0.5) / sigma;
    if (alt === "two-sided") p = Math.min(1, 2 * jStat.normal.cdf(z, 0, 1));
    else if (alt === "less") p = jStat.normal.cdf((U1 - mu + 0.5) / sigma, 0, 1);
    else p = 1 - jStat.normal.cdf((U1 - mu - 0.5) / sigma, 0, 1);
  }
  return {
    U,
    U1,
    U2,
    z,
    p,
    R1,
    method: useExact ? ("exact" as const) : ("asymptotic" as const),
  };
}

export function wilcoxonSignedRank(x: number[], y?: number[], alt: Alternative = "two-sided") {
  const d = (y ? x.map((v, i) => v - y[i]) : x)
    // Remove float residue so that 0.3 − 0.2 and 0.2 − 0.1 are recognized as ties.
    .map((v) => Number(v.toPrecision(12)))
    .filter((v) => v !== 0);
  const n = d.length;
  if (n < 1) throw new Error("Every difference is 0, so there is nothing to rank.");
  const abs = d.map(Math.abs);
  const ranks = averageRanks(abs);
  let Wplus = 0;
  let Wminus = 0;
  d.forEach((v, i) => {
    if (v > 0) Wplus += ranks[i];
    else Wminus += ranks[i];
  });
  const W = Math.min(Wplus, Wminus);
  const mu = (n * (n + 1)) / 4;
  const ties = tieSum(abs);
  const sigma = Math.sqrt((n * (n + 1) * (2 * n + 1)) / 24 - ties / 48);
  const z = (W - mu) / sigma;
  // With ties, doubling the average ranks makes them whole numbers, so the exact count still works.
  const useExact = n <= (ties === 0 ? 50 : 25);
  let p: number;
  if (useExact) {
    const counts = new Array<number>(n * (n + 1) + 1).fill(0);
    counts[0] = 1;
    for (const rank of ranks) {
      const r = Math.round(2 * rank);
      for (let s = counts.length - 1; s >= r; s--) counts[s] += counts[s - r];
    }
    p = exactTail(counts, 2 * Wplus, alt);
  } else {
    p = pFromZ((Wplus - mu) / sigma, alt);
  }
  return { W, Wplus, Wminus, z, p, n, method: useExact ? ("exact" as const) : ("asymptotic" as const) };
}

/** Friedman test: average ranks within blocks, with tie correction. */
export function friedmanTest(matrix: number[][]) {
  const b = matrix.length;
  const k = matrix[0].length;
  const rankSums: number[] = Array(k).fill(0);
  let ties = 0;
  for (const row of matrix) {
    averageRanks(row).forEach((r, j) => (rankSums[j] += r));
    ties += tieSum(row);
  }
  const raw = (12 / (b * k * (k + 1))) * rankSums.reduce((s, r) => s + r * r, 0) - 3 * b * (k + 1);
  const correction = 1 - ties / (b * k * (k * k - 1));
  if (correction <= 0) throw new Error("Every block has identical values, so there is nothing to rank.");
  const chi2 = raw / correction;
  const df = k - 1;
  return { chi2, df, p: 1 - jStat.chisquare.cdf(chi2, df), rankSums, b, k };
}

export function kruskalWallis(groups: number[][]) {
  const flat = groups.flatMap((g, gi) => g.map((v) => ({ v, g: gi })));
  const rankedFlat = flat.toSorted((a, b) => a.v - b.v);
  const N = flat.length;
  const ranks = new Array(N);
  let i = 0;
  let tieCorrection = 0;
  while (i < N) {
    let j = i;
    while (j < N && rankedFlat[j].v === rankedFlat[i].v) j++;
    const tieSize = j - i;
    if (tieSize > 1) tieCorrection += tieSize ** 3 - tieSize;
    const avg = (i + 1 + j) / 2;
    for (let k = i; k < j; k++) ranks[k] = avg;
    i = j;
  }
  const k = groups.length;
  const R = Array(k).fill(0);
  rankedFlat.forEach((item, idx) => {
    R[item.g] += ranks[idx];
  });
  const ns = groups.map((g) => g.length);
  const Hraw =
    (12 / (N * (N + 1))) *
      R.reduce((s, r, idx) => s + r ** 2 / ns[idx], 0) -
    3 * (N + 1);
  const denom = 1 - tieCorrection / (N ** 3 - N);
  if (denom <= 0) throw new Error("Every value is identical, so there is no variation to test.");
  const H = Hraw / denom;
  const df = k - 1;
  const p = 1 - jStat.chisquare.cdf(H, df);
  return { H, df, p, rankSums: R };
}

export function grubbsOutliers(data: number[], alpha = 0.05) {
  const n = data.length;
  const m = mean(data);
  const s = stdev(data, true);
  if (s === 0) throw new Error("Every value is identical, so there is no variation to test.");
  const indexed = data.map((v, i) => ({ v, i, g: Math.abs(v - m) / s }));
  const rankedIndexed = indexed.toSorted((a, b) => b.g - a.g);
  const G = rankedIndexed[0].g;
  const tcrit = jStat.studentt.inv(1 - alpha / (2 * n), n - 2);
  const Gcrit =
    ((n - 1) / Math.sqrt(n)) *
    Math.sqrt(tcrit ** 2 / (n - 2 + tcrit ** 2));
  return {
    suspect: rankedIndexed[0],
    G,
    Gcrit,
    isOutlier: G > Gcrit,
    mean: m,
    sd: s,
  };
}

export function shapiroWilkApprox(data: number[]) {
  // Jarque–Bera using population (1/n) moments — matches common textbook/scipy defaults.
  const n = data.length;
  const m = mean(data);
  const s2 = data.reduce((a, x) => a + (x - m) ** 2, 0) / n;
  const s = Math.sqrt(s2);
  if (s === 0) throw new Error("Every value is identical, so there is no variation to test.");
  const m3 = data.reduce((a, x) => a + ((x - m) / s) ** 3, 0) / n;
  const m4 = data.reduce((a, x) => a + ((x - m) / s) ** 4, 0) / n;
  const JB = (n / 6) * (m3 ** 2 + ((m4 - 3) ** 2) / 4);
  const p = 1 - jStat.chisquare.cdf(JB, 2);
  return { JB, p, skewness: m3, kurtosis: m4 - 3, n };
}

/** Levene / Brown–Forsythe (median center) test via one-way ANOVA on |x − center|. */
export function leveneTest(groups: number[][], useMedianCenter = true) {
  const zGroups = groups.map((g) => {
    const c = useMedianCenter ? median(g) : mean(g);
    return g.map((x) => Math.abs(x - c));
  });
  return oneWayAnova(zGroups);
}

export type PairwiseResult = {
  i: number;
  j: number;
  diff: number;
  statistic: number;
  p: number;
};

/** Scheffé post-hoc: F = diff² / ((k−1) · SE²), p = 1 − Fcdf(F, k−1, dfw). */
export function scheffePostHoc(
  groups: number[][],
  anova: ReturnType<typeof oneWayAnova>,
): PairwiseResult[] {
  const k = groups.length;
  const results: PairwiseResult[] = [];
  const { means, msw, dfw } = anova;
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      const ni = groups[i].length;
      const nj = groups[j].length;
      const diff = means[i] - means[j];
      const se2 = msw * (1 / ni + 1 / nj);
      const Fstat = (diff * diff) / ((k - 1) * se2);
      const p = 1 - jStat.centralF.cdf(Fstat, k - 1, dfw);
      results.push({ i, j, diff, statistic: Fstat, p });
    }
  }
  return results;
}

const phi = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
const Phi = (z: number): number => jStat.normal.cdf(z, 0, 1);

/**
 * E[g(S)] for S = √(χ²_df / df), integrated over u = ln S with the trapezoid rule
 * (spectrally accurate here because the integrand decays smoothly at both ends).
 */
function overScale(df: number, g: (s: number) => number): number {
  if (df > 20000) return g(1);
  const spread = 1 / Math.sqrt(2 * df);
  const h = 0.2 * spread;
  const logC = Math.LN2 + (df / 2) * Math.log(df / 2) - jStat.gammaln(df / 2);
  let sum = 0;
  for (const dir of [1, -1]) {
    for (let i = dir === 1 ? 0 : 1; ; i++) {
      const u = dir * i * h;
      const density = Math.exp(logC + df * u - (df / 2) * Math.exp(2 * u));
      if (density < 1e-14) break;
      sum += density * g(Math.exp(u));
    }
  }
  return sum * h;
}

/** E[g(Z)] for standard normal Z. */
function overNormal(g: (z: number) => number): number {
  const h = 0.1;
  let sum = 0;
  for (let i = -80; i <= 80; i++) sum += phi(i * h) * g(i * h);
  return sum * h;
}

/** Two-sided Dunnett p: P(max |T_i| ≥ t) for comparisons that share the control group. */
function dunnettFwerP(absT: number, df: number, ns: number[]): number {
  if (ns.length < 2 || !(absT > 0)) return 1;
  const loadings = ns.slice(1).map((ni) => Math.sqrt(ni / (ns[0] + ni)));
  const inside = overScale(df, (s) =>
    overNormal((z) =>
      loadings.reduce((prod, b) => {
        const r = Math.sqrt(1 - b * b);
        return prod * (Phi((absT * s - b * z) / r) - Phi((-absT * s - b * z) / r));
      }, 1),
    ),
  );
  return Math.min(1, Math.max(0, 1 - inside));
}

/** Dunnett: each treatment vs first group (control). */
export function dunnettPostHoc(
  groups: number[][],
  anova: ReturnType<typeof oneWayAnova>,
): PairwiseResult[] {
  const { means, msw, dfw } = anova;
  const ns = groups.map((g) => g.length);
  const results: PairwiseResult[] = [];
  const n0 = ns[0];
  for (let i = 1; i < groups.length; i++) {
    const ni = ns[i];
    const diff = means[i] - means[0];
    const se = Math.sqrt(msw * (1 / ni + 1 / n0));
    const t = diff / se;
    const p = dunnettFwerP(Math.abs(t), dfw, ns);
    results.push({ i: 0, j: i, diff, statistic: t, p });
  }
  return results;
}

/** P(Q_{k,ν} > q) for the studentized range, by numerical integration. */
export function studentizedRangeP(q: number, k: number, df: number): number {
  if (!(q > 0) || k < 2 || !(df > 0)) return 1;
  const inside = overScale(df, (s) => k * overNormal((z) => (Phi(z) - Phi(z - q * s)) ** (k - 1)));
  return Math.min(1, Math.max(0, 1 - inside));
}

/** Games–Howell: Welch pairwise t; p from studentized range with |t|√2. */
export function gamesHowellPostHoc(groups: number[][]): PairwiseResult[] {
  const k = groups.length;
  const means = groups.map(mean);
  const results: PairwiseResult[] = [];
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      const ni = groups[i].length;
      const nj = groups[j].length;
      const si = stdev(groups[i], true);
      const sj = stdev(groups[j], true);
      const diff = means[i] - means[j];
      const se = Math.sqrt(si ** 2 / ni + sj ** 2 / nj);
      const t = se > 0 ? diff / se : 0;
      const num = (si ** 2 / ni + sj ** 2 / nj) ** 2;
      const den = (si ** 2 / ni) ** 2 / (ni - 1) + (sj ** 2 / nj) ** 2 / (nj - 1);
      const df = den > 0 ? num / den : 1;
      const q = Math.abs(t) * Math.SQRT2;
      const p = studentizedRangeP(q, k, df);
      results.push({ i, j, diff, statistic: t, p });
    }
  }
  return results;
}

/** Average ranks for pooled sample (handles ties). */
function averageRanks(values: number[]): number[] {
  const indexed = values.map((v, i) => ({ v, i })).toSorted((a, b) => a.v - b.v);
  const ranks = new Array(values.length);
  let p = 0;
  while (p < indexed.length) {
    let q = p;
    while (q < indexed.length && indexed[q].v === indexed[p].v) q++;
    const avg = (p + 1 + q) / 2;
    for (let k = p; k < q; k++) ranks[indexed[k].i] = avg;
    p = q;
  }
  return ranks;
}

/** Dunn: rank-based pairwise z after pooled ranking, Bonferroni-adjusted p. */
export function dunnPostHoc(groups: number[][]): PairwiseResult[] {
  const flat = groups.flat();
  const ranks = averageRanks(flat);
  let idx = 0;
  const meanRanks = groups.map((g) => {
    const sum = ranks.slice(idx, idx + g.length).reduce((a, b) => a + b, 0);
    idx += g.length;
    return sum / g.length;
  });
  const N = flat.length;
  // Tie correction for average ranks SE
  const tieCounts = new Map<number, number>();
  for (const v of flat) tieCounts.set(v, (tieCounts.get(v) ?? 0) + 1);
  let tieTotal = 0;
  for (const t of tieCounts.values()) {
    if (t > 1) tieTotal += t ** 3 - t;
  }
  const denom = Math.sqrt(((N * (N + 1)) / 12 - tieTotal / (12 * (N - 1))));
  const m = (groups.length * (groups.length - 1)) / 2;
  const results: PairwiseResult[] = [];
  for (let i = 0; i < groups.length; i++) {
    for (let j = i + 1; j < groups.length; j++) {
      const ni = groups[i].length;
      const nj = groups[j].length;
      const diff = meanRanks[i] - meanRanks[j];
      const se = denom * Math.sqrt(1 / ni + 1 / nj);
      const z = se > 0 ? diff / se : 0;
      const pRaw = 2 * (1 - jStat.normal.cdf(Math.abs(z), 0, 1));
      const p = Math.min(1, pRaw * m);
      results.push({ i, j, diff, statistic: z, p });
    }
  }
  return results;
}

/** One-way repeated-measures ANOVA (subjects × conditions matrix). */
export function repeatedMeasuresAnova(matrix: number[][]) {
  const n = matrix.length;
  if (n < 2) throw new Error("Need at least 2 subjects.");
  const k = matrix[0].length;
  if (k < 2 || matrix.some((r) => r.length !== k)) {
    throw new Error("Each row must list the same number of conditions.");
  }
  const conditionMeans = Array.from({ length: k }, (_, j) =>
    mean(matrix.map((r) => r[j])),
  );
  const subjectMeans = matrix.map((r) => mean(r));
  const grand = mean(matrix.flat());

  const ssCond = n * conditionMeans.reduce((s, m) => s + (m - grand) ** 2, 0);
  const ssSubj = k * subjectMeans.reduce((s, m) => s + (m - grand) ** 2, 0);
  const ssTotal = matrix.reduce(
    (s, row) => s + row.reduce((ss, x) => ss + (x - grand) ** 2, 0),
    0,
  );
  const ssError = Math.max(0, ssTotal - ssCond - ssSubj);
  const dfCond = k - 1;
  const dfError = (k - 1) * (n - 1);
  const msCond = ssCond / dfCond;
  const msError = ssError / dfError;
  const F = msError > 0 ? msCond / msError : NaN;
  const p = 1 - jStat.centralF.cdf(F, dfCond, dfError);
  return { n, k, conditionMeans, F, dfCond, dfError, msCond, msError, p, ssCond, ssError };
}

function uniqueLevels(values: string[]): string[] {
  return [...new Set(values)];
}

function buildDummy(
  factor: string[],
  levels: string[],
): number[][] {
  return factor.map((v) => {
    const row = levels.slice(1).map((lvl) => (v === lvl ? 1 : 0));
    return row;
  });
}

/** Column-bind design matrices (one row per observation). */
function cbind(...blocks: number[][][]): number[][] {
  const n = blocks[0]?.length ?? 0;
  return Array.from({ length: n }, (_, i) => {
    const row: number[] = [];
    for (const block of blocks) {
      const r = block[i] ?? [];
      for (const v of r) row.push(v);
    }
    return row;
  });
}

/** OLS fit y ~ X (X columns, no intercept — intercept added). */
function olsFit(y: number[], X: number[][]) {
  const n = y.length;
  const p = X[0]?.length ?? 0;
  const aug = X.map((row) => [1, ...row]);
  const q = p + 1;
  const ata: number[][] = Array.from({ length: q }, () => Array(q).fill(0));
  const aty = Array(q).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < q; j++) {
      aty[j] += aug[i][j] * y[i];
      for (let k = 0; k < q; k++) ata[j][k] += aug[i][j] * aug[i][k];
    }
  }
  const beta = solveLinear(ata, aty);
  const fitted = aug.map((row) => row.reduce((s, v, j) => s + v * beta[j], 0));
  const my = mean(y);
  const sst = y.reduce((s, yi) => s + (yi - my) ** 2, 0);
  const sse = y.reduce((s, yi, i) => s + (yi - fitted[i]) ** 2, 0);
  if (n <= q) {
    throw new Error("There are no replicates left to estimate error. Add more observations per group or cell.");
  }
  const mse = sse / (n - q);
  return { beta, fitted, sse, mse, n, q, sst };
}

function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col];
    if (Math.abs(div) < 1e-12 * Math.max(Math.abs(A[col][col]), 1e-300)) {
      throw new Error("Some factor combinations have no observations (or a covariate repeats another column), so the effects cannot be separated.");
    }
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      for (let j = col; j <= n; j++) M[r][j] -= f * M[col][j];
    }
  }
  return M.map((row) => row[n]);
}

type AnovaEffect = { name: string; df: number; ss: number; ms: number; F: number; p: number };

type OlsFit = ReturnType<typeof olsFit>;

/**
 * Nested SSE for an effect, always using MSE / dfError from the saturated error model
 * (full factorial with interactions). This is what statsmodels / R report for Type II.
 */
function anovaEffect(
  y: number[],
  modelX: number[][],
  reducedX: number[][],
  label: string,
  errorFit: OlsFit,
): AnovaEffect {
  const model = olsFit(y, modelX);
  const red = olsFit(y, reducedX);
  const df = Math.max(0, model.q - red.q);
  const ss = Math.max(0, red.sse - model.sse);
  const ms = df > 0 ? ss / df : 0;
  const dfError = errorFit.n - errorFit.q;
  const F = df > 0 && errorFit.mse > 0 ? ms / errorFit.mse : NaN;
  const p =
    df > 0 && dfError > 0 && Number.isFinite(F)
      ? 1 - jStat.centralF.cdf(F, df, dfError)
      : NaN;
  return { name: label, df, ss, ms, F, p };
}

/** Two-way ANOVA with interaction (Type II SS — matches statsmodels/R for balanced designs). */
export function twoWayAnova(rows: { y: number; factors: string[] }[]) {
  if (rows.length < 4) throw new Error("Need enough observations for two-way ANOVA.");
  const y = rows.map((r) => r.y);
  const aVals = rows.map((r) => r.factors[0]);
  const bVals = rows.map((r) => r.factors[1]);
  const aLev = uniqueLevels(aVals);
  const bLev = uniqueLevels(bVals);
  const dA = buildDummy(aVals, aLev);
  const dB = buildDummy(bVals, bLev);
  const dAB = dA.map((ra, i) => {
    const rb = dB[i];
    return ra.flatMap((va) => rb.map((vb) => va * vb));
  });

  const additive = cbind(dA, dB);
  const fullX = cbind(dA, dB, dAB);
  const errorFit = olsFit(y, fullX);
  // Type II: mains ignore interaction; interaction after both mains
  const effects = [
    anovaEffect(y, additive, dB, "Factor A", errorFit),
    anovaEffect(y, additive, dA, "Factor B", errorFit),
    anovaEffect(y, fullX, additive, "A × B", errorFit),
  ];
  return { effects, dfError: errorFit.n - errorFit.q, mse: errorFit.mse, n: errorFit.n, aLev, bLev };
}

/**
 * Three-way ANOVA (Type II SS).
 * Mains: adjust for other mains + 2-way interactions that do not contain the factor.
 * Two-ways: adjust for all mains + other 2-ways. Three-way: after all lower terms.
 */
export function threeWayAnova(rows: { y: number; factors: string[] }[]) {
  if (rows.length < 8) throw new Error("Need enough observations for three-way ANOVA.");
  const y = rows.map((r) => r.y);
  const vals = [0, 1, 2].map((fi) => rows.map((r) => r.factors[fi]));
  const levels = vals.map(uniqueLevels);
  const dummies = vals.map((v, fi) => buildDummy(v, levels[fi]));
  const [dA, dB, dC] = dummies;
  const dAB = dA.map((ra, i) => ra.flatMap((va) => dB[i].map((vb) => va * vb)));
  const dAC = dA.map((ra, i) => ra.flatMap((va) => dC[i].map((vc) => va * vc)));
  const dBC = dB.map((rb, i) => rb.flatMap((vb) => dC[i].map((vc) => vb * vc)));
  const dABC = dAB.map((rab, i) => rab.flatMap((vab) => dC[i].map((vc) => vab * vc)));

  const fullX = cbind(dA, dB, dC, dAB, dAC, dBC, dABC);
  const errorFit = olsFit(y, fullX);
  const noABC = cbind(dA, dB, dC, dAB, dAC, dBC);
  const effects = [
    anovaEffect(y, cbind(dA, dB, dC, dBC), cbind(dB, dC, dBC), "Factor A", errorFit),
    anovaEffect(y, cbind(dA, dB, dC, dAC), cbind(dA, dC, dAC), "Factor B", errorFit),
    anovaEffect(y, cbind(dA, dB, dC, dAB), cbind(dA, dB, dAB), "Factor C", errorFit),
    anovaEffect(y, cbind(dA, dB, dC, dAB, dAC, dBC), cbind(dA, dB, dC, dAC, dBC), "A × B", errorFit),
    anovaEffect(y, cbind(dA, dB, dC, dAB, dAC, dBC), cbind(dA, dB, dC, dAB, dBC), "A × C", errorFit),
    anovaEffect(y, cbind(dA, dB, dC, dAB, dAC, dBC), cbind(dA, dB, dC, dAB, dAC), "B × C", errorFit),
    anovaEffect(y, fullX, noABC, "A × B × C", errorFit),
  ];
  return { effects, dfError: errorFit.n - errorFit.q, mse: errorFit.mse, n: errorFit.n };
}

/** One-way ANCOVA: y ~ group dummies + covariate. */
export function ancova(rows: { y: number; factors: string[] }[]) {
  if (rows.length < 3) throw new Error("Need more observations for ANCOVA.");
  const y = rows.map((r) => r.y);
  const groups = rows.map((r) => r.factors[0]);
  const cov = rows.map((r) => Number(r.factors[1]));
  if (cov.some((c) => !Number.isFinite(c))) throw new Error("Covariate must be numeric.");
  const gLev = uniqueLevels(groups);
  const dG = buildDummy(groups, gLev);
  const dCov = cov.map((c) => [c]);
  const fullX = cbind(dG, dCov);
  const errorFit = olsFit(y, fullX);
  const groupEffect = anovaEffect(y, fullX, dCov, "Group (adjusted)", errorFit);
  return { groupEffect, dfError: errorFit.n - errorFit.q, mse: errorFit.mse, n: errorFit.n, gLev };
}

/** One-way MANOVA via Wilks' λ (Rao F approximation). */
export function oneWayManova(rows: { group: string; y: number[] }[]) {
  if (rows.length < 3) throw new Error("Need more observations for MANOVA.");
  const groups = uniqueLevels(rows.map((r) => r.group));
  const pVars = rows[0].y.length;
  if (pVars < 2) throw new Error("MANOVA needs 2+ dependent variables.");
  const k = groups.length;
  if (k < 2) throw new Error("MANOVA needs 2+ groups.");

  const byGroup = groups.map((g) => rows.filter((r) => r.group === g).map((r) => r.y));
  const ns = byGroup.map((g) => g.length);
  const N = rows.length;

  const grand = Array.from({ length: pVars }, (_, j) =>
    mean(rows.map((r) => r.y[j])),
  );
  const groupMeans = byGroup.map((g) =>
    Array.from({ length: pVars }, (_, j) => mean(g.map((row) => row[j]))),
  );

  const H: number[][] = Array.from({ length: pVars }, () => Array(pVars).fill(0));
  for (let gi = 0; gi < k; gi++) {
    const diff = groupMeans[gi].map((m, j) => m - grand[j]);
    for (let a = 0; a < pVars; a++) {
      for (let b = 0; b < pVars; b++) {
        H[a][b] += ns[gi] * diff[a] * diff[b];
      }
    }
  }

  const E: number[][] = Array.from({ length: pVars }, () => Array(pVars).fill(0));
  for (let gi = 0; gi < k; gi++) {
    for (const row of byGroup[gi]) {
      const diff = row.map((v, j) => v - groupMeans[gi][j]);
      for (let a = 0; a < pVars; a++) {
        for (let b = 0; b < pVars; b++) E[a][b] += diff[a] * diff[b];
      }
    }
  }

  const HE = E.map((row, i) => row.map((v, j) => v + H[i][j]));
  const detE = det(E);
  const detHE = det(HE);
  const lambda = detHE > 0 ? detE / detHE : 0;
  const dfh = k - 1;
  const p = pVars;
  // Rao's F approximation to Wilks' Λ (matches statsmodels / SPSS for one-way MANOVA)
  const Fdf1 = p * dfh;
  let RaoF: number;
  let Fdf2: number;
  if (Math.min(p, dfh) === 1) {
    // Exact F when s = 1
    Fdf2 = N - k - p + 1;
    RaoF = Fdf2 > 0 && lambda > 0 ? ((1 - lambda) / lambda) * (Fdf2 / Fdf1) : NaN;
  } else {
    const r = N - 1 - (p + k) / 2;
    const u = (Fdf1 - 2) / 4;
    const denom = p * p + dfh * dfh - 5;
    const t = denom > 0 ? Math.sqrt((p * p * dfh * dfh - 4) / denom) : 1;
    Fdf2 = r * t - 2 * u;
    const root = Math.pow(Math.max(lambda, 0), 1 / t);
    RaoF =
      Fdf2 > 0 && root > 0
        ? ((1 - root) / root) * (Fdf2 / Fdf1)
        : NaN;
  }
  const dfe = N - k;
  const pVal = 1 - jStat.centralF.cdf(RaoF, Fdf1, Fdf2);

  return { lambda, RaoF, Fdf1, Fdf2, p: pVal, dfh, dfe, k, pVars, groups, N };
}

function det(M: number[][]): number {
  const n = M.length;
  const A = M.map((r) => r.slice());
  let detVal = 1;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(A[r][col]) > Math.abs(A[pivot][col])) pivot = r;
    }
    if (Math.abs(A[pivot][col]) < 1e-14) return 0;
    if (pivot !== col) {
      [A[col], A[pivot]] = [A[pivot], A[col]];
      detVal *= -1;
    }
    detVal *= A[col][col];
    const div = A[col][col];
    for (let j = 0; j < n; j++) A[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = A[r][col];
      for (let j = 0; j < n; j++) A[r][j] -= f * A[col][j];
    }
  }
  return detVal;
}

export { variance };
