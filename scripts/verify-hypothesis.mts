import { runEngine } from "../src/lib/calculators/runEngine.ts";
import { parsePaired } from "../src/lib/stats/parse.ts";
import { leveneTest } from "../src/lib/stats/hypothesis.ts";

const groups = `A: 5.1,4.9,4.7,5.0,5.3
B: 6.3,6.1,6.4,6.0,6.2
C: 7.2,7.0,7.4,7.1,7.3`;

const engines = [
  "levene",
  "scheffe",
  "dunnett",
  "games-howell",
  "dunn",
  "welch-anova",
  "rm-anova",
  "two-way-anova",
  "three-way-anova",
  "ancova",
  "manova",
] as const;

const inputs: Record<string, Record<string, string>> = {
  levene: { data: groups },
  scheffe: { data: groups },
  dunnett: { data: groups },
  "games-howell": { data: groups },
  dunn: { data: groups },
  "welch-anova": { data: groups },
  "rm-anova": { data: "5,6,7\n6,7,8\n7,8,9\n8,9,10" },
  "two-way-anova": { data: "82,A,Low\n84,A,Low\n77,A,High\n79,A,High\n68,B,Low\n70,B,Low\n85,B,High\n83,B,High\n81,C,Low\n80,C,Low\n88,C,High\n91,C,High" },
  "three-way-anova": {
    data: "5,A,X,1\n6,A,X,1\n6,A,Y,1\n8,A,Y,1\n7,B,X,2\n9,B,X,2\n8,B,Y,2\n9,B,Y,2\n5,A,X,2\n7,A,X,2\n6,A,Y,2\n7,A,Y,2\n7,B,X,1\n8,B,X,1\n8,B,Y,1\n10,B,Y,1",
  },
  ancova: { data: "12,A,40\n14,A,42\n16,B,38\n18,B,41\n15,C,39\n17,C,43" },
  manova: { data: "A,2.1,3.2\nA,2.3,3.4\nB,4.5,5.1\nB,4.8,5.3" },
};

const oneCol = parsePaired("1.5\n-0.3\n2.2\n0.8\n-1.1");
if (oneCol.y.length !== 0) throw new Error("parsePaired one-col should leave y empty");
const flatEven = parsePaired("1,2,3,4,5,6");
if (flatEven.x.length !== 3 || flatEven.y.length !== 3) throw new Error("parsePaired even flat list half-split");

const lev = leveneTest(
  groups.split("\n").map((l) => l.split(/:\s*/)[1].split(",").map(Number)),
  true,
);
if (!Number.isFinite(lev.F)) throw new Error("levene median-center failed");

for (const eng of engines) {
  const r = runEngine(eng, inputs[eng]);
  if (r.error || !r.fields?.length) throw new Error(`${eng}: ${JSON.stringify(r)}`);
  console.log(`OK ${eng}`, r.fields.slice(0, 2).map((f) => f.label).join(", "));
}

console.log("All hypothesis checks passed.");