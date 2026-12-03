/**
 * Golden checks for the numeric issues called out in the Dec 2026 retest table.
 * Run: npx tsx scripts/verify-numeric-qa.mts
 */
import {
  oneWayAnova,
  studentizedRangeP,
  twoWayAnova,
  threeWayAnova,
} from "../src/lib/stats/hypothesis.ts";
import { parseFactorRows, parseGroups } from "../src/lib/stats/parse.ts";
import { cca, tobitMLE } from "../src/lib/stats/multivariate.ts";
import { SAMPLE_BY_ENGINE } from "../src/lib/calculators/sampleInputs.ts";

function near(actual: number, expected: number, tol: number, label: string) {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tol) {
    throw new Error(`${label}: got ${actual}, expected ${expected} (±${tol})`);
  }
  console.log(`OK ${label}=${actual}`);
}

// Two-way sample: balanced 2×2, 3/cell → classic SS (= F when MSE=1)
{
  const rows = parseFactorRows(SAMPLE_BY_ENGINE["two-way-anova"].data!, 2);
  const r = twoWayAnova(rows);
  near(r.effects[0].F, 126.75, 1e-6, "two-way A F");
  near(r.effects[1].F, 546.75, 1e-6, "two-way B F");
  near(r.effects[2].F, 36.75, 1e-6, "two-way A×B F");
  near(r.dfError, 8, 0, "two-way error df");
}

// Three-way sample: balanced 2×2×2, 2/cell
{
  const rows = parseFactorRows(SAMPLE_BY_ENGINE["three-way-anova"].data!, 3);
  const r = threeWayAnova(rows);
  const expect = [648, 128, 72, 32, 8, 32, 32];
  r.effects.forEach((e, i) => near(e.F, expect[i], 1e-6, `three-way ${e.name} F`));
  near(r.dfError, 8, 0, "three-way error df");
}

// Tukey HSD A–B on three equal-n groups (scipy.stats.tukey_hsd ≈ 0.164)
{
  const { groups } = parseGroups(SAMPLE_BY_ENGINE.tukey.data!);
  const r = oneWayAnova(groups);
  const se = Math.sqrt(r.msw * (1 / groups[0].length + 1 / groups[1].length));
  const q = (Math.abs(r.means[0] - r.means[1]) / se) * Math.SQRT2;
  const p = studentizedRangeP(q, groups.length, r.dfw);
  near(p, 0.164, 0.02, "tukey A–B p");
}

// CCA sample vs numpy SVD whitening
{
  const M = SAMPLE_BY_ENGINE.cca.data!.trim().split(/\n/).map((l) => l.split(",").map(Number));
  const r = cca(M, 2);
  near(r.rhos[0], 0.9887, 5e-4, "cca ρ1");
  near(r.rhos[1], 0.9541, 5e-4, "cca ρ2");
  near(r.bartlett, 40.33, 0.05, "cca Bartlett χ²");
}

// Tobit sample vs scipy BFGS MLE
{
  const rows = SAMPLE_BY_ENGINE.tobit.data!.trim().split(/\n/).map((l) => l.split(",").map(Number));
  const r = tobitMLE(rows, 0);
  near(r.beta[0], -1.902, 0.01, "tobit β0");
  near(r.beta[1], 2.037, 0.01, "tobit β1");
  near(r.sigma, 0.22, 0.01, "tobit σ");
  near(r.logLik, -0.691, 0.01, "tobit log L");
}

console.log("\nAll numeric QA checks passed.");
