import { mean, correlation, stdev } from "./descriptive";
import jStat from "jstat";

export function simpleLinearRegression(x: number[], y: number[]) {
  const n = Math.min(x.length, y.length);
  const xs = x.slice(0, n);
  const ys = y.slice(0, n);
  const mx = mean(xs);
  const my = mean(ys);
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  const r = correlation(xs, ys);
  const r2 = r ** 2;
  const residuals = ys.map((yi, i) => yi - (intercept + slope * xs[i]));
  const sse = residuals.reduce((s, e) => s + e * e, 0);
  const sst = syy;
  const mse = sse / (n - 2);
  const seSlope = Math.sqrt(mse / sxx);
  const t = slope / seSlope;
  const p = 2 * (1 - jStat.studentt.cdf(Math.abs(t), n - 2));
  return {
    n,
    slope,
    intercept,
    r,
    r2,
    seSlope,
    t,
    p,
    mse,
    sse,
    sst,
    residuals,
    predict: (xv: number) => intercept + slope * xv,
  };
}

/** Fit y = a + b x + c x² (a is the constant term). */
export function quadraticRegression(x: number[], y: number[]) {
  return polynomialRegression(x, y, 2);
}

export function exponentialRegression(x: number[], y: number[]) {
  if (y.some((v) => v <= 0)) throw new Error("Exponential regression requires positive y.");
  const logY = y.map(Math.log);
  const lin = simpleLinearRegression(x, logY);
  // y = A e^{bx} => ln y = ln A + b x
  const A = Math.exp(lin.intercept);
  const b = lin.slope;
  const fitted = x.map((xi) => A * Math.exp(b * xi));
  const my = mean(y);
  const sst = y.reduce((s, yi) => s + (yi - my) ** 2, 0);
  const sse = y.reduce((s, yi, i) => s + (yi - fitted[i]) ** 2, 0);
  return { A, b, r2: 1 - sse / sst, n: x.length, predict: (xv: number) => A * Math.exp(b * xv) };
}

/**
 * OLS with intercept. Predictors are standardized before solving so that large
 * offsets (years, incomes) do not lose precision, then mapped back.
 */
export function multipleLinearRegression(X: number[][], y: number[]) {
  const n = y.length;
  const p = X[0].length;
  if (p < 1) throw new Error("Add at least one predictor column.");
  if (n < p + 2) {
    throw new Error(`Need at least ${p + 2} rows to fit ${p} predictor${p === 1 ? "" : "s"}; found ${n}.`);
  }
  const centers = Array.from({ length: p }, (_, j) => mean(X.map((r) => r[j])));
  const scales = centers.map((c, j) => Math.sqrt(X.reduce((s, r) => s + (r[j] - c) ** 2, 0)));
  const flat = scales.findIndex((s, j) => s <= 1e-12 * Math.max(1, Math.abs(centers[j])));
  if (flat >= 0) throw new Error(`Predictor ${flat + 1} has the same value in every row.`);
  const Z = X.map((r) => r.map((v, j) => (v - centers[j]) / scales[j]));
  const my = mean(y);
  const gram = Array.from({ length: p }, (_, a) =>
    Array.from({ length: p }, (_, b) => Z.reduce((s, r) => s + r[a] * r[b], 0)),
  );
  const inv = invertGram(gram);
  const zy = Array.from({ length: p }, (_, a) => Z.reduce((s, r, i) => s + r[a] * (y[i] - my), 0));
  const bz = inv.map((row) => row.reduce((s, v, j) => s + v * zy[j], 0));
  const slopes = bz.map((b, j) => b / scales[j]);
  const beta = [my - slopes.reduce((s, b, j) => s + b * centers[j], 0), ...slopes];

  const sst = y.reduce((s, yi) => s + (yi - my) ** 2, 0);
  const sse = y.reduce(
    (s, yi, i) => s + (yi - my - Z[i].reduce((a, v, j) => a + v * bz[j], 0)) ** 2,
    0,
  );
  const df = n - p - 1;
  const mse = sse / df;
  // Var(b_j) = MSE · inv_jj / scale_j²; the intercept adds the centering term.
  const m = centers.map((c, j) => c / scales[j]);
  const interceptVar =
    1 / n + m.reduce((s, a, i) => s + a * inv[i].reduce((t, v, j) => t + v * m[j], 0), 0);
  const se = [
    Math.sqrt(mse * interceptVar),
    ...inv.map((row, j) => Math.sqrt(mse * row[j]) / scales[j]),
  ];
  const t = beta.map((b, i) => b / se[i]);
  const pValues = t.map((ti) => 2 * (1 - jStat.studentt.cdf(Math.abs(ti), df)));
  const r2 = 1 - sse / sst;
  const adjR2 = 1 - (1 - r2) * ((n - 1) / df);
  const F = (sst - sse) / p / mse;
  const pF = 1 - jStat.centralF.cdf(F, p, df);
  return { beta, se, t, pValues, r2, adjR2, F, pF, df, n, p, sse };
}

/** Invert a correlation-scaled Gram matrix; near-zero pivots mean collinear predictors. */
function invertGram(G: number[][]): number[][] {
  const n = G.length;
  const M = G.map((row, i) => [...row, ...row.map((_, j) => (i === j ? 1 : 0))]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    if (Math.abs(M[pivot][col]) < 1e-10) throw new Error(COLLINEAR);
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col];
    for (let j = 0; j < 2 * n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[col][j];
    }
  }
  return M.map((row) => row.slice(n));
}

export const COLLINEAR =
  "The predictors are perfectly collinear (one is an exact combination of the others), so their effects cannot be separated. Remove or change a column.";

export function polynomialRegression(x: number[], y: number[], degree: number) {
  const n = Math.min(x.length, y.length);
  const xs = x.slice(0, n);
  const ys = y.slice(0, n);
  const p = degree + 1;
  if (n < p) throw new Error(`Need at least ${p} observations for degree ${degree}.`);
  if (new Set(xs).size < p) throw new Error(`Need at least ${p} different x values for degree ${degree}.`);
  // Solve in u = (x − x̄)/s, then expand back to powers of x.
  const mx = mean(xs);
  const sx = stdev(xs, false);
  const us = xs.map((v) => (v - mx) / sx);
  const AtA = Array.from({ length: p }, (_, j) =>
    Array.from({ length: p }, (_, k) => us.reduce((s, u) => s + u ** (j + k), 0)),
  );
  const Aty = Array.from({ length: p }, (_, j) => us.reduce((s, u, i) => s + u ** j * ys[i], 0));
  const cu = solveN(AtA, Aty);
  const coeffs: number[] = Array(p).fill(0);
  let power = [1]; // coefficients of u^d in powers of x
  for (let d = 0; d < p; d++) {
    power.forEach((c, i) => (coeffs[i] += cu[d] * c));
    const next = Array(power.length + 1).fill(0);
    power.forEach((c, i) => {
      next[i] -= (c * mx) / sx;
      next[i + 1] += c / sx;
    });
    power = next;
  }
  // Rounding residue (e.g. −5e−16) would otherwise be shown as a coefficient.
  const yMax = Math.max(...ys.map(Math.abs));
  const xMax = Math.max(...xs.map(Math.abs));
  coeffs.forEach((c, i) => {
    if (Math.abs(c) * xMax ** i < 1e-11 * yMax) coeffs[i] = 0;
  });
  const predictU = (u: number) => cu.reduce((s, c, d) => s + c * u ** d, 0);
  const my = mean(ys);
  const sst = ys.reduce((s, yi) => s + (yi - my) ** 2, 0);
  const sse = ys.reduce((s, yi, i) => s + (yi - predictU(us[i])) ** 2, 0);
  const r2 = 1 - sse / sst;
  return {
    degree,
    coeffs,
    a: coeffs[0],
    b: coeffs[1],
    c: coeffs[2],
    r2,
    n,
    sse,
    predict: (xv: number) => predictU((xv - mx) / sx),
  };
}

function solveN(A: number[][], B: number[]): number[] {
  const n = B.length;
  const M = A.map((row, i) => [...row, B[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col];
    if (Math.abs(div) < 1e-12 * Math.max(Math.abs(A[col][col]), 1e-300)) throw new Error(COLLINEAR);
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      for (let j = col; j <= n; j++) M[r][j] -= f * M[col][j];
    }
  }
  return M.map((row) => row[n]);
}

export function logisticRegression(X: number[][], y: number[], iters = 100) {
  // Newton–Raphson for binary logistic regression with intercept
  if (!y.every((v) => v === 0 || v === 1)) {
    throw new Error("The first column (y) must contain only 0 and 1 for logistic regression.");
  }
  if (new Set(y).size < 2) throw new Error("The first column (y) needs both 0 and 1 outcomes.");
  const SEPARATED =
    "A predictor separates the 0s from the 1s perfectly, so the coefficients grow without limit. Add overlapping observations or remove that predictor.";
  const n = y.length;
  const q = X[0].length + 1;
  const rows = X.map((r) => [1, ...r]);
  const probs = (b: number[]) =>
    rows.map((xi) => 1 / (1 + Math.exp(-xi.reduce((s, v, j) => s + v * b[j], 0))));
  const information = (ps: number[]) =>
    Array.from({ length: q }, (_, j) =>
      Array.from({ length: q }, (_, k) =>
        rows.reduce((s, xi, i) => s + ps[i] * (1 - ps[i]) * xi[j] * xi[k], 0),
      ),
    );
  let beta: number[] = Array(q).fill(0);
  let converged = false;
  for (let iter = 0; iter < iters && !converged; iter++) {
    const ps = probs(beta);
    if (iter > 0 && ps.every((pi, i) => Math.abs(pi - y[i]) < 1e-4)) throw new Error(SEPARATED);
    const grad = Array.from({ length: q }, (_, j) =>
      rows.reduce((s, xi, i) => s + (y[i] - ps[i]) * xi[j], 0),
    );
    let step: number[];
    try {
      step = solveN(information(ps), grad);
    } catch (e) {
      throw iter < 3 ? e : new Error(SEPARATED);
    }
    beta = beta.map((b, j) => b + step[j]);
    converged = step.every((d, j) => Math.abs(d) < 1e-9 * (1 + Math.abs(beta[j])));
  }
  if (!converged || !beta.every(Number.isFinite)) throw new Error(SEPARATED);
  const ps = probs(beta);
  const info = information(ps);
  const se = beta.map((_, j) => {
    const e = beta.map((_, k) => (k === j ? 1 : 0));
    return Math.sqrt(solveN(info, e)[j]);
  });
  const z = beta.map((b, j) => b / se[j]);
  const pValues = z.map((v) => 2 * (1 - jStat.normal.cdf(Math.abs(v), 0, 1)));
  const logLik = y.reduce<number>((s, yi, i) => s + Math.log(yi ? ps[i] : 1 - ps[i]), 0);
  return { beta, se, z, pValues, logLik, n };
}

export { stdev };
