import { runEngine } from "../src/lib/calculators/runEngine.ts";

const cases = [
  ["ancova", { data: "10,1,5\n12,1,6\n14,1,7\n8,2,5\n9,2,6\n11,2,7" }],
  ["manova", { data: "1,10,12\n1,11,13\n1,9,11\n2,20,18\n2,22,19\n2,21,17" }],
  ["two-way-anova", { data: "A: 10,12,14\nB: 8,9,11" }],
  ["three-way-anova", { data: "A: 10,12,14\nB: 8,9,11" }],
  ["rm-anova", { data: "A: 10,12,14\nB: 8,9,11" }],
  ["welch-anova", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13\nC: 7,8,9,10,11" }],
  ["scheffe", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13\nC: 7,8,9,10,11" }],
  ["dunnett", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13\nC: 7,8,9,10,11" }],
  ["games-howell", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13\nC: 7,8,9,10,11" }],
  ["dunn", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13\nC: 7,8,9,10,11" }],
  ["wilcoxon", { data: "10,8\n12,9\n14,11\n15,12\n16,13" }],
  ["levene", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13" }],
  ["normality", { data: "12,15,14,18,21,19,16,14,22,17,15,20" }],
  ["point-biserial", { data: "0,10\n0,12\n0,11\n1,20\n1,22\n1,21" }],
  ["poly-reg", { data: "1,2\n2,3\n3,5\n4,7\n5,8" }],
  ["cox", { data: "12,1\n18,0\n25,1\n30,1\n40,0" }],
  ["logrank", { data: "12,1,A\n18,0,A\n25,1,B\n30,1,B\n40,0,B" }],
  ["iv", { data: "5,1,2\n7,2,3\n8,3,3\n10,4,5\n12,5,6" }],
  ["rdd", { data: "5,1,2\n7,2,3\n8,3,3\n10,4,5\n12,5,6" }],
  ["panel", { data: "5,1,2\n7,2,3\n8,3,3\n10,4,5\n12,5,6" }],
  ["vintage", { data: "5,1,2\n7,2,3\n8,3,3\n10,4,5\n12,5,6" }],
  ["crossover", { data: "5,1,2\n7,2,3\n8,3,3\n10,4,5\n12,5,6" }],
  ["factorial-design", { k: "4", p: "1" }],
  ["molar-mass", { formula: "Ca(OH)2" }],
  ["hierarchical-cluster", { data: "1,2\n2,3\n5,6\n6,7" }],
  ["chart-area", { data: "12,15,14,18" }],
  ["chart-pie", { data: "12,15,14,18" }],
  ["tukey", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13\nC: 7,8,9,10,11" }],
  ["kurtosis", { data: "12,15,14,18,21,19,16,14,22,17,15,20" }],
  ["two-sample-t", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13" }],
  ["mann-whitney", { data: "A: 10,12,14,15,16\nB: 8,9,11,12,13" }],
  ["binomial-test", { successes: "45", n: "100", p0: "0.5" }],
  ["critical", { distribution: "z", alpha: "0.05", alternative: "two-sided" }],
  ["sample-size", { kind: "proportion", p: "0.5", moe: "0.05", alpha: "0.05", power: "0.8" }],
];

for (const [eng, input] of cases) {
  const r = runEngine(eng, input);
  const tip = r.error
    ? `ERR ${r.error}`
    : (r.fields || []).slice(0, 3).map((f) => `${f.label}=${f.value}`).join("; ");
  console.log(`${eng}\t${r.error ? "FAIL" : "OK"}\t${tip}`);
}
