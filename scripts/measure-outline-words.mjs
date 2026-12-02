import { calculators } from "../src/lib/calculators/registry.ts";
import { getCalculatorOutline } from "../src/lib/calculators/explain/index.ts";

function words(o) {
  const parts = [
    o.whatIs.definition,
    o.whatIs.problemSolved,
    ...(o.whatIs.keyComponents || []),
    o.why.value,
    o.why.withoutIt,
    o.why.whenToRely,
    o.howUsed.scenario,
    ...(o.howUsed.roles || []).flatMap((r) => r.uses),
    o.formula.intro,
    o.formula.sampleCalculation,
    ...(o.results.decoding || []),
    ...(o.results.redFlags || []),
    ...(o.results.hiddenWins || []),
    o.results.impact,
    o.workflow.audit,
    o.workflow.diagnose,
    o.workflow.execute,
    o.workflow.measure,
    ...(o.uiTips || []),
    ...(o.integrations || []),
    ...(o.troubleshooting || []).flatMap((f) => [f.q, f.a]),
  ]
    .filter(Boolean)
    .join(" ");
  return parts.split(/\s+/).filter(Boolean).length;
}

const samples = [
  "area-chart",
  "kurtosis-calculator",
  "ancova-calculator",
  "two-sample-t-test-calculator",
  "molecular-weight-calculator",
  "mann-whitney-u-test-calculator",
  "pie-chart",
  "cronbach-alpha-calculator",
];

for (const slug of samples) {
  const c = calculators.find((x) => x.slug === slug);
  const o = getCalculatorOutline(c);
  console.log(
    `${slug}\twords~${words(o)}\th1=${o.toolName}\troles=${o.howUsed.roles.length}\tbench=${o.benchmarks.length}\tdef=${(o.whatIs.definition || "").slice(0, 80)}`,
  );
}
