/**
 * Verify RUNS-ONLY tools against QA expected values + broken Sample data.
 * Run: npx tsx scripts/verify-runs-only.mjs
 */
import { runEngine } from "../src/lib/calculators/runEngine.ts";

const CCA = `3.74, 1.57, 3.29, 3.05
4.12, 0.48, 3.05, 2.27
1.49, 3.66, 2.74, 3.18
0.94, 4.45, 2.82, 3.32
4.17, 2.99, 4.43, 4.16
2.39, 3.16, 3.41, 3.46
3.24, 3.33, 3.82, 3.73
2.07, 3.04, 3.05, 3.14
4.84, 2.75, 4.75, 4.31
4.47, 1.37, 3.55, 3.23`;

const CFA = `1.0, 1.05, 0.95
2.0, 1.95, 2.05
3.0, 3.1, 2.9
4.0, 3.9, 4.1
5.0, 5.05, 4.95
1.5, 1.45, 1.55
2.5, 2.55, 2.45
3.5, 3.45, 3.55
4.5, 4.55, 4.45
5.5, 5.4, 5.6`;

const EFA = `0.62, 0.78, 0.64
0.37, 0.23, 0.06
0.29, 0.45, 0.4
0.72, 0.7, 0.72
1.63, 1.42, 1.61
1.09, 1.39, 1.28
1.1, 1.1, 1.12
1.46, 1.15, 1.32
1.66, 1.67, 1.7
1.43, 1.72, 1.52
0.93, 1.23, 1.02
0.7, 0.73, 0.64`;

const LDA = `1.2, 3.4, 0
2.1, 2.8, 0
1.5, 3.1, 0
1.8, 2.9, 0
4.5, 1.1, 1
4.2, 1.4, 1
4.8, 0.9, 1
4.0, 1.2, 1`;

const TOBIT = `0, 1
0, 0.5
0, 0.2
1.2, 1.5
2.5, 2.0
3.1, 2.5
0, 0.8
4.0, 3.0
2.0, 1.8
0, 0.3`;

const GAGE = `10,11,10
12,12,13
9,10,9
15,14,15`;

const UNI = "12, 15, 14, 18, 21, 19, 16, 14, 22, 17, 15, 20";

const cases = [
  ["broken-cca", "cca", { data: UNI, nX: "2" }, "expect-error"],
  ["broken-efa", "efa", { data: UNI }, "expect-error"],
  ["broken-gage", "gage-rr", { data: UNI }, "expect-error"],
  ["cca", "cca", { data: CCA, nX: "2" }, null],
  ["cfa", "cfa", { data: CFA }, null],
  ["efa", "efa", { data: EFA }, null],
  ["lda", "lda", { data: LDA }, null],
  ["tobit", "tobit", { data: TOBIT, limit: "0" }, null],
  ["gage-rr", "gage-rr", { data: GAGE }, null],
  ["process-cap-nonnormal", "process-cap-nonnormal", { data: UNI, lsl: "8", usl: "28" }, null],
  ["chart-bell", "chart-bell", { mean: "0", sd: "1" }, null],
  ["chart-bar", "chart-bar", { data: UNI }, null],
  ["chart-hist", "chart-hist", { data: UNI }, null],
  ["chart-scatter", "chart-scatter", { data: "1,2\n2,3\n3,5\n4,7\n5,8" }, null],
  ["flow-chart", "flow-chart", {}, null],
];

for (const [name, engine, input, mode] of cases) {
  const r = runEngine(engine, input);
  if (mode === "expect-error") {
    console.log(`[${name}] error=${r.error ?? "(none — FAIL expected error)"}`);
    continue;
  }
  if (r.error) {
    console.log(`[${name}] ERROR ${r.error}`);
    continue;
  }
  console.log(`[${name}]`);
  for (const f of r.fields) console.log(`  ${f.label}: ${f.value}`);
}
