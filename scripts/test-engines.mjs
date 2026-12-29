/**
 * Smoke-test every calculator engine with representative inputs.
 * Run: node --experimental-strip-types scripts/test-engines.mjs
 */
import { calculators } from "../src/lib/calculators/registry.ts";
import { fieldsForEngine } from "../src/lib/calculators/fields.ts";
import { runCalculator } from "../src/lib/calculators/runCalculator.ts";
import { sampleValuesFor } from "../src/lib/calculators/sampleInputs.ts";

// The same values the "Sample data" button fills in, through the same validation visitors get.
const inputFor = (engine) => {
  const fields = fieldsForEngine(engine);
  const defaults = Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? ""]));
  return { ...defaults, ...sampleValuesFor(engine, fields, defaults) };
};

const byEngine = new Map();
for (const c of calculators) {
  if (!byEngine.has(c.engine)) byEngine.set(c.engine, []);
  byEngine.get(c.engine).push(c);
}

const failures = [];
const successes = [];

for (const [engine, calcs] of byEngine) {
  const input = inputFor(engine);
  let result;
  try {
    result = runCalculator(engine, input);
  } catch (e) {
    failures.push({
      engine,
      pages: calcs.map((c) => `${c.category}/${c.slug}`),
      error: e instanceof Error ? e.message : String(e),
    });
    continue;
  }
  if (result.error) {
    failures.push({
      engine,
      pages: calcs.map((c) => `${c.category}/${c.slug}`),
      error: result.error,
    });
  } else if (!result.fields?.length) {
    failures.push({
      engine,
      pages: calcs.map((c) => `${c.category}/${c.slug}`),
      error: "No result fields returned",
    });
  } else {
    successes.push({
      engine,
      pages: calcs.length,
      sampleField: `${result.fields[0].label}=${result.fields[0].value}`,
    });
  }
}

console.log(
  JSON.stringify(
    {
      engines: byEngine.size,
      calculators: calculators.length,
      passed: successes.length,
      failed: failures.length,
      failures,
    },
    null,
    2,
  ),
);

process.exit(failures.length ? 1 : 0);
