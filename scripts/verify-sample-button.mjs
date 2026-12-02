import { sampleValuesFor } from "../src/lib/calculators/sampleInputs.ts";
import { fieldsForEngine } from "../src/lib/calculators/fields.ts";
import { runEngine } from "../src/lib/calculators/runEngine.ts";

const engines = [
  "cca",
  "cfa",
  "efa",
  "lda",
  "tobit",
  "gage-rr",
  "process-cap-nonnormal",
  "chart-scatter",
  "chart-bell",
  "chart-bar",
  "chart-hist",
  "flow-chart",
  "pca",
  "mlr",
];

let failed = 0;
for (const eng of engines) {
  const f = fieldsForEngine(eng);
  const init = {};
  for (const x of f) if (x.defaultValue != null) init[x.name] = x.defaultValue;
  const vals = sampleValuesFor(eng, f, init);
  const r = runEngine(eng, vals);
  if (r.error) {
    failed++;
    console.log(`FAIL ${eng}: ${r.error}`);
  } else {
    const tip = r.fields?.[0] ? `${r.fields[0].label}=${r.fields[0].value}` : "ok";
    console.log(`PASS ${eng}: ${tip}`);
  }
}
process.exit(failed ? 1 : 0);
