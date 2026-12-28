import jStat from "jstat";
import { parseGroups, parseMatrix, parseNumbers, parsePaired } from "@/lib/stats/parse";
import { fiveNumberSummary, frequencyTable, mean, median, stdev } from "@/lib/stats/descriptive";

export const TEAL = "#0f766e";
export const CHART_H = 280;

export function histogramBins(nums: number[], bins = 10) {
  if (nums.length < 1) return [];
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const width = (max - min) / bins || 1;
  return Array.from({ length: bins }, (_, i) => {
    const lo = min + i * width;
    const hi = lo + width;
    const count = nums.filter((v) => v >= lo && (i === bins - 1 ? v <= hi : v < hi)).length;
    return { bin: Number(lo.toFixed(2)), label: lo.toFixed(1), count, lo, hi };
  });
}

/** Gaussian KDE with Silverman bandwidth. */
export function kdeSilverman(data: number[], nPoints = 80): { x: number; y: number }[] {
  const n = data.length;
  if (n < 2) return [];
  const sd = stdev(data) || 1;
  const h = 1.06 * sd * n ** -0.2 || 1;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pad = (max - min) * 0.15 || 1;
  const lo = min - pad;
  const hi = max + pad;
  const invSqrt2Pi = 1 / Math.sqrt(2 * Math.PI);
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < nPoints; i++) {
    const x = lo + ((hi - lo) * i) / Math.max(1, nPoints - 1);
    let density = 0;
    for (const xi of data) {
      const u = (x - xi) / h;
      density += Math.exp(-0.5 * u * u) * invSqrt2Pi;
    }
    density /= n * h;
    out.push({ x: Number(x.toFixed(4)), y: density });
  }
  return out;
}

export function qqNormalPoints(nums: number[]) {
  const sorted = nums.toSorted((a, b) => a - b);
  const n = sorted.length;
  const mu = mean(nums);
  const sigma = stdev(nums) || 1;
  return sorted.map((sample, i) => {
    const p = (i + 0.5) / n;
    const theoretical = jStat.normal.inv(p, 0, 1) * sigma + mu;
    return { sample, theoretical };
  });
}

export function blandAltmanPairs(x: number[], y: number[]) {
  const n = Math.min(x.length, y.length);
  return Array.from({ length: n }, (_, i) => ({
    mean: (x[i] + y[i]) / 2,
    diff: x[i] - y[i],
  }));
}

export function dotPlotPoints(nums: number[]) {
  const freq = frequencyTable(nums);
  const points: { x: number; y: number }[] = [];
  for (const row of freq) {
    for (let j = 0; j < row.count; j++) {
      const jitter = ((j % 3) - 1) * 0.08 + (Math.sin(j * 12.9898 + row.value) % 1) * 0.04;
      points.push({ x: row.value + jitter, y: j + 1 });
    }
  }
  return points;
}

export function stemAndLeafRows(nums: number[]) {
  const sorted = nums.toSorted((a, b) => a - b);
  const groups = new Map<number, number[]>();
  for (const v of sorted) {
    const stem = Math.floor(v / 10);
    const leaf = Math.round((v - stem * 10) * 10) / 10;
    const leafDigit = Math.round(leaf);
    if (!groups.has(stem)) groups.set(stem, []);
    groups.get(stem)!.push(leafDigit);
  }
  return [...groups.entries()]
    .toSorted((a, b) => a[0] - b[0])
    .map(([stem, leaves]) => ({ stem, leaves: leaves.join(" ") }));
}

export function paretoRows(nums: number[]) {
  const freq = frequencyTable(nums).toSorted((a, b) => b.count - a.count);
  const total = nums.length;
  let cum = 0;
  return freq.map((r) => {
    cum += r.count;
    return {
      name: String(r.value),
      count: r.count,
      cumulative: (cum / total) * 100,
    };
  });
}

export function waterfallSteps(nums: number[]) {
  let running = 0;
  return nums.map((v, i) => {
    const start = running;
    running += v;
    return { step: `S${i + 1}`, value: v, start, end: running };
  });
}

export function seriesByIndex(nums: number[]) {
  return nums.map((v, i) => ({ i: i + 1, v }));
}

export function parseBubbleData(text: string): { x: number; y: number; z: number }[] {
  const matrix = parseMatrix(text);
  if (matrix.length && matrix[0].length >= 3) {
    return matrix.map((r) => ({ x: r[0], y: r[1], z: Math.max(1, r[2]) }));
  }
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const triples: { x: number; y: number; z: number }[] = [];
  for (const line of lines) {
    const parts = line.split(/[,;\t\s]+/).map(Number).filter(Number.isFinite);
    if (parts.length >= 3) triples.push({ x: parts[0], y: parts[1], z: Math.max(1, parts[2]) });
  }
  if (triples.length) return triples;
  const { x, y } = parsePaired(text);
  const extra = parseNumbers(text);
  if (x.length && y.length && x.length === y.length) {
    const n = x.length;
    const sizes = extra.length >= n * 3 ? extra.slice(n * 2, n * 3) : extra.slice(-n);
    return x.map((xi, i) => ({
      x: xi,
      y: y[i],
      z: Math.max(1, sizes[i] ?? Math.abs(xi) + Math.abs(y[i])),
    }));
  }
  return [];
}

export function parseRocData(text: string): { scores: number[]; labels: number[] } {
  const scores: number[] = [];
  const labels: number[] = [];
  const lines = text.trim().split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  for (const line of lines) {
    const parts = line.split(/[,;\t\s]+/).filter(Boolean);
    if (parts.length >= 2) {
      const s = Number(parts[0]);
      const lab = Number(parts[1]);
      if (Number.isFinite(s) && Number.isFinite(lab)) {
        scores.push(s);
        labels.push(lab >= 0.5 ? 1 : 0);
      }
    }
  }
  if (scores.length >= 2) return { scores, labels };
  const { x, y } = parsePaired(text);
  if (x.length >= 2 && y.length === x.length && y.every((v) => v === 0 || v === 1)) {
    return { scores: x, labels: y.map((v) => (v >= 0.5 ? 1 : 0)) };
  }
  const nums = parseNumbers(text);
  if (nums.length >= 2) {
    const med = median(nums);
    return {
      scores: nums,
      labels: nums.map((v) => (v >= med ? 1 : 0)),
    };
  }
  return { scores: [], labels: [] };
}

export function rocCurvePoints(scores: number[], labels: number[]) {
  const pos = labels.filter((l) => l === 1).length;
  const neg = labels.length - pos;
  if (pos === 0 || neg === 0) {
    return [
      { fpr: 0, tpr: 0 },
      { fpr: 1, tpr: 1 },
    ];
  }
  const thresholds = [...new Set(scores)].toSorted((a, b) => b - a);
  const points: { fpr: number; tpr: number }[] = [{ fpr: 0, tpr: 0 }];
  for (const t of thresholds) {
    let tp = 0;
    let fp = 0;
    for (let i = 0; i < scores.length; i++) {
      if (scores[i] >= t) {
        if (labels[i] === 1) tp++;
        else fp++;
      }
    }
    points.push({ fpr: fp / neg, tpr: tp / pos });
  }
  points.push({ fpr: 1, tpr: 1 });
  return points;
}

export function forestFromMatrix(text: string) {
  const matrix = parseMatrix(text);
  if (matrix.length && matrix[0].length >= 3) {
    return matrix.map((row, i) => ({
      label: `Row ${i + 1}`,
      effect: row[0],
      lo: row[1],
      hi: row[2],
    }));
  }
  const { labels, groups } = parseGroups(text);
  if (groups.length >= 1) {
    return groups.map((g, i) => {
      const m = mean(g);
      const s = stdev(g) || 0;
      return { label: labels[i] ?? `Group ${i + 1}`, effect: m, lo: m - s, hi: m + s };
    });
  }
  return [];
}

export function radarFromData(text: string) {
  const matrix = parseMatrix(text);
  if (matrix.length >= 2 && matrix[0].length >= 2) {
    return matrix.map((row, i) => ({
      subject: `R${i + 1}`,
      value: mean(row),
      fullMark: Math.max(...matrix.flat()) * 1.1,
    }));
  }
  const nums = parseNumbers(text);
  const freq = frequencyTable(nums).slice(0, 8);
  const maxC = Math.max(...freq.map((r) => r.count), 1);
  return freq.map((r) => ({
    subject: String(r.value),
    value: r.count,
    fullMark: maxC * 1.2,
  }));
}

export function sankeyFlows(text: string) {
  const matrix = parseMatrix(text);
  const flows: { from: string; to: string; value: number }[] = [];
  if (matrix.length && matrix[0].length >= 3) {
    for (const row of matrix) {
      flows.push({ from: String(row[0]), to: String(row[1]), value: Math.abs(row[2]) });
    }
    return flows;
  }
  const freq = frequencyTable(parseNumbers(text));
  for (const r of freq.slice(0, 6)) {
    flows.push({ from: "Input", to: String(r.value), value: r.count });
  }
  return flows;
}

export function vennSizes(text: string): number[] {
  const nums = parseNumbers(text);
  if (nums.length >= 2 && nums.length <= 3) return nums;
  const matrix = parseMatrix(text);
  if (matrix.length === 1 && matrix[0].length >= 2 && matrix[0].length <= 3) return matrix[0];
  if (nums.length >= 3) return nums.slice(0, 3);
  const freq = frequencyTable(nums);
  return freq.slice(0, 3).map((r) => r.count);
}

export function treemapNodes(nums: number[]) {
  return frequencyTable(nums).map((r) => ({
    name: String(r.value),
    size: r.count,
  }));
}

export function scaleLinear(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0 || 1;
  return (v: number) => r0 + ((v - d0) / span) * (r1 - r0);
}

export function boxStats(nums: number[]) {
  return nums.length >= 1 ? fiveNumberSummary(nums) : null;
}