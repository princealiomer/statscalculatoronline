import jStat from "jstat";
import { stdev } from "./descriptive";

export type SurvivalRow = { t: number; e: number; g: string };

export function parseSurvivalRows(data: string): SurvivalRow[] {
  const lines = data
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  return lines
    .map((l) => {
      const p = l.split(/[,;\t\s]+/);
      return {
        t: Number(p[0]),
        e: Number(p[1] ?? 1),
        g: (p[2] ?? "All").trim(),
      };
    })
    .filter((r) => Number.isFinite(r.t) && Number.isFinite(r.e));
}

export function kaplanMeierForRows(
  rows: SurvivalRow[],
  groupFilter?: string,
): { n: number; events: number; finalS: number; curve: { t: number; S: number }[] } {
  let sub = rows;
  if (groupFilter != null && groupFilter !== "All") {
    sub = rows.filter((r) => r.g === groupFilter);
  }
  const times = sub.map((r) => r.t);
  const events = sub.map((r) => (r.e === 1 ? 1 : 0));
  const { curve, finalS } = kaplanMeierCurve(times, events);
  return {
    n: sub.length,
    events: events.reduce<number>((a, b) => a + b, 0),
    finalS,
    curve,
  };
}

export function kaplanMeierCurve(
  times: number[],
  events: number[],
): { curve: { t: number; S: number }[]; finalS: number } {
  const n = times.length;
  const order = times.map((_, i) => i).toSorted((a, b) => times[a] - times[b]);
  let atRisk = n;
  let S = 1;
  const curve: { t: number; S: number }[] = [];
  let i = 0;
  while (i < n) {
    const t = times[order[i]];
    let d = 0;
    let leave = 0;
    while (i < n && times[order[i]] === t) {
      if (events[order[i]] === 1) d++;
      leave++;
      i++;
    }
    if (d > 0 && atRisk > 0) {
      S *= (atRisk - d) / atRisk;
      curve.push({ t, S });
    }
    atRisk -= leave;
  }
  return { curve, finalS: S };
}

export function logRankTest(rows: SurvivalRow[]): { chi2: number; df: number; p: number; groups: string[] } {
  const groups = [...new Set(rows.map((r) => r.g))].filter((g) => g !== "All");
  const useGroups = groups.length >= 2 ? groups : [...new Set(rows.map((r) => r.g))];
  if (useGroups.length < 2) throw new Error("Log-rank needs at least 2 groups (add a group column).");

  type Stat = { O: number; E: number; V: number };
  const acc = new Map<string, Stat>();
  for (const g of useGroups) acc.set(g, { O: 0, E: 0, V: 0 });

  const sorted = rows.toSorted((a, b) => a.t - b.t);
  const eventTimes = [...new Set(sorted.filter((r) => r.e === 1).map((r) => r.t))].toSorted((a, b) => a - b);

  for (const t of eventTimes) {
    const atRisk = new Map<string, number>();
    for (const g of useGroups) {
      atRisk.set(
        g,
        sorted.filter((r) => r.g === g && r.t >= t).length,
      );
    }
    const n = [...atRisk.values()].reduce((a, b) => a + b, 0);
  
    const dAtT = sorted.filter((r) => r.t === t && r.e === 1);
    const d = dAtT.length;
    if (n <= 1 || d === 0) continue;

    for (const g of useGroups) {
      const n_g = atRisk.get(g) ?? 0;
      const d_g = dAtT.filter((r) => r.g === g).length;
      const st = acc.get(g)!;
      st.O += d_g;
      st.E += (d * n_g) / n;
    }

    if (useGroups.length === 2) {
      const [g1, g2] = useGroups;
      const n1 = atRisk.get(g1) ?? 0;
      const n2 = atRisk.get(g2) ?? 0;
      const v =
        n > 1 ? (n1 * n2 * d * (n - d)) / (n * n * (n - 1)) : 0;
      const st1 = acc.get(g1)!;
      st1.V += v;
    }
  }

  let chi2: number;
  const df = useGroups.length - 1;
  if (useGroups.length === 2) {
    const [g1] = useGroups;
    const { O, E, V } = acc.get(g1)!;
    chi2 = V > 0 ? ((O - E) ** 2) / V : 0;
  } else {
    chi2 = 0;
    for (const g of useGroups) {
      const { O, E } = acc.get(g)!;
      if (E > 0) chi2 += ((O - E) ** 2) / E;
    }
  }
  const p = 1 - jStat.chisquare.cdf(chi2, df);
  return { chi2, df, p, groups: useGroups };
}

export function encodeBinaryCovariate(groups: string[]): number[] {
  const uniq = [...new Set(groups)];
  if (uniq.length === 2) {
    const [a, b] = uniq;
    const aIsNum = Number.isFinite(Number(a));
    const bIsNum = Number.isFinite(Number(b));
    if (aIsNum && bIsNum) return groups.map((g) => Number(g));
    return groups.map((g) => (g === b ? 1 : 0));
  }
  return groups.map((g) => Number(g));
}

export function coxPartialLikelihood(
  times: number[],
  events: number[],
  x: number[],
  maxIter = 40,
): { beta: number; se: number; hr: number; z: number; p: number; n: number } {
  const n = times.length;
  const order = times.map((_, i) => i).toSorted((a, b) => times[b] - times[a]);

  let beta = 0;
  for (let iter = 0; iter < maxIter; iter++) {
    let score = 0;
    let info = 0;
    for (let ii = 0; ii < n; ii++) {
      const i = order[ii];
      if (events[i] !== 1) continue;
      let denom = 0;
      let numer = 0;
      let numer2 = 0;
      const ti = times[i];
      for (let jj = 0; jj < n; jj++) {
        const j = order[jj];
        if (times[j] < ti) continue;
        const w = Math.exp(beta * x[j]);
        denom += w;
        numer += w * x[j];
        numer2 += w * x[j] * x[j];
      }
      if (denom <= 0) continue;
      const ex = numer / denom;
      const varX = numer2 / denom - ex * ex;
      score += x[i] - ex;
      info += varX;
    }
    if (info <= 1e-12) break;
    const step = score / info;
    beta += step;
    if (Math.abs(step) < 1e-8) break;
  }

  let info = 0;
  for (let ii = 0; ii < n; ii++) {
    const i = order[ii];
    if (events[i] !== 1) continue;
    let denom = 0;
    let numer = 0;
    let numer2 = 0;
    const ti = times[i];
    for (let jj = 0; jj < n; jj++) {
      const j = order[jj];
      if (times[j] < ti) continue;
      const w = Math.exp(beta * x[j]);
      denom += w;
      numer += w * x[j];
      numer2 += w * x[j] * x[j];
    }
    if (denom <= 0) continue;
    const ex = numer / denom;
    info += numer2 / denom - ex * ex;
  }
  const se = info > 1e-12 ? Math.sqrt(1 / info) : NaN;
  const z = se > 0 ? beta / se : 0;
  const p = 2 * (1 - jStat.normal.cdf(Math.abs(z), 0, 1));
  return { beta, se, hr: Math.exp(beta), z, p, n };
}

export function coxFromRows(rows: SurvivalRow[]): ReturnType<typeof coxPartialLikelihood> & { covariate: string } {
  if (rows.length < 3) throw new Error("Need at least 3 survival rows.");
  const groups = rows.map((r) => r.g);
  const uniq = [...new Set(groups)];
  if (uniq.length < 2 && uniq[0] === "All") {
    throw new Error("Cox needs a group / covariate column (time,event,group).");
  }
  const x = encodeBinaryCovariate(groups);
  const sx = stdev(x, false);
  if (sx < 1e-12) throw new Error("Covariate has no variation (need 2+ group levels).");
  const times = rows.map((r) => r.t);
  const events = rows.map((r) => (r.e === 1 ? 1 : 0));
  return { ...coxPartialLikelihood(times, events, x), covariate: "group" };
}

export function defaultSurvivalSample(): string {
  return "12,1,A\n18,0,A\n25,1,A\n14,1,B\n22,0,B\n30,1,B";
}