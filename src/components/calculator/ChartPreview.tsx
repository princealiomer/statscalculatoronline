"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { parseGroups, parseMatrix, parseNumbers, parsePaired } from "@/lib/stats/parse";
import { frequencyTable, mean, stdev } from "@/lib/stats/descriptive";
import type { CalcResult } from "@/lib/stats/format";
import jStat from "jstat";
import {
  blandAltmanPairs,
  CHART_H,
  dotPlotPoints,
  histogramBins,
  kdeSilverman,
  parseBubbleData,
  parseRocData,
  paretoRows,
  qqNormalPoints,
  radarFromData,
  rocCurvePoints,
  sankeyFlows,
  seriesByIndex,
  TEAL,
  treemapNodes,
  vennSizes,
  waterfallSteps,
  forestFromMatrix,
} from "./charts/chartHelpers";
import {
  BoxPlotSvg,
  ForestSvg,
  HeatmapSvg,
  LollipopSvg,
  SankeySvg,
  SlopeSvg,
  StemLeafSvg,
  TreemapSvg,
  VennSvg,
  ViolinSvg,
  WaterfallSvg,
} from "./charts/svgCharts";

const GRID = <CartesianGrid strokeDasharray="3 3" stroke="#134e4a22" />;
const TICK = { fontSize: 11 };

function chartShell(children: ReactNode) {
  return (
    <ResponsiveContainer width="100%" height={CHART_H}>
      {children as React.ReactElement}
    </ResponsiveContainer>
  );
}

function buildChart(engine: string, values: Record<string, string>): { title: string; chart: ReactNode; subtitle?: string } | null {
  if (engine === "chart-bell") {
    const mu = Number(values.mean ?? 0);
    const sd = Number(values.sd ?? 1) || 1;
    const data = Array.from({ length: 61 }, (_, i) => {
      const x = mu - 3 * sd + (6 * sd * i) / 60;
      return { x: Number(x.toFixed(3)), y: jStat.normal.pdf(x, mu, sd) };
    });
    return {
      title: "Bell curve",
      chart: chartShell(
        <LineChart data={data}>
          {GRID}
          <XAxis dataKey="x" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <Line type="monotone" dataKey="y" stroke={TEAL} dot={false} strokeWidth={2} />
        </LineChart>,
      ),
    };
  }

  if (engine === "chart-scatter") {
    const { x, y } = parsePaired(values.data ?? "");
    if (x.length < 1 || y.length !== x.length) return null;
    const data = x.map((xi, i) => ({ x: xi, y: y[i] }));
    return {
      title: "Scatter plot",
      chart: chartShell(
        <ScatterChart>
          {GRID}
          <XAxis type="number" dataKey="x" tick={TICK} name="x" />
          <YAxis type="number" dataKey="y" tick={TICK} name="y" />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Scatter data={data} fill={TEAL} />
        </ScatterChart>,
      ),
    };
  }

  if (engine === "chart-ba") {
    const { x, y } = parsePaired(values.data ?? "");
    if (x.length < 2 || y.length !== x.length) return null;
    const data = blandAltmanPairs(x, y);
    const diffs = data.map((d) => d.diff);
    const md = mean(diffs);
    const sdD = stdev(diffs) || 0;
    const loaLo = md - 1.96 * sdD;
    const loaHi = md + 1.96 * sdD;
    return {
      title: "Bland–Altman",
      chart: chartShell(
        <ScatterChart>
          {GRID}
          <XAxis type="number" dataKey="mean" tick={TICK} name="Mean" />
          <YAxis type="number" dataKey="diff" tick={TICK} name="Difference" />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <ReferenceLine y={md} stroke="#134e4a" strokeDasharray="4 4" label="Mean diff" />
          <ReferenceLine y={loaLo} stroke="#e11d48aa" strokeDasharray="6 3" />
          <ReferenceLine y={loaHi} stroke="#e11d48aa" strokeDasharray="6 3" />
          <Scatter data={data} fill={TEAL} />
        </ScatterChart>,
      ),
      subtitle: `Mean diff ${md.toFixed(3)}, LoA [${loaLo.toFixed(3)}, ${loaHi.toFixed(3)}]`,
    };
  }

  const raw = values.data ?? "";

  if (engine === "chart-hist") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    const hist = histogramBins(nums);
    return {
      title: "Histogram",
      chart: chartShell(
        <BarChart data={hist}>
          {GRID}
          <XAxis dataKey="label" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <Bar dataKey="count" fill={TEAL} radius={[4, 4, 0, 0]} />
        </BarChart>,
      ),
    };
  }

  if (engine === "chart-density") {
    const nums = parseNumbers(raw);
    const kde = kdeSilverman(nums);
    if (kde.length < 2) return null;
    return {
      title: "Density",
      chart: chartShell(
        <LineChart data={kde}>
          {GRID}
          <XAxis dataKey="x" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <Line type="monotone" dataKey="y" stroke={TEAL} dot={false} strokeWidth={2} />
        </LineChart>,
      ),
    };
  }

  if (engine === "chart-dot") {
    const nums = parseNumbers(raw);
    const points = dotPlotPoints(nums);
    if (!points.length) return null;
    return {
      title: "Dot plot",
      chart: chartShell(
        <ScatterChart>
          {GRID}
          <XAxis type="number" dataKey="x" tick={TICK} />
          <YAxis type="number" dataKey="y" tick={TICK} allowDecimals={false} />
          <Tooltip />
          <Scatter data={points} fill={TEAL} />
        </ScatterChart>,
      ),
    };
  }

  if (engine === "chart-bar") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    const freq = frequencyTable(nums).map((r) => ({ name: String(r.value), count: r.count }));
    return {
      title: "Frequency chart",
      chart: (
        <>
          {chartShell(
            <BarChart data={freq.slice(0, 24)}>
              {GRID}
              <XAxis dataKey="name" tick={TICK} />
              <YAxis tick={TICK} />
              <Tooltip />
              <Bar dataKey="count" fill={TEAL} radius={[4, 4, 0, 0]} />
            </BarChart>,
          )}
          <p className="mt-2 text-xs text-teal-900/60">
            n={nums.length}, mean={mean(nums).toFixed(3)}, sd={stdev(nums).toFixed(3)}
          </p>
        </>
      ),
    };
  }

  if (engine === "chart-pie") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    const freq = frequencyTable(nums).slice(0, 12).map((r) => ({ name: String(r.value), value: r.count }));
    const shades = ["#0f766e", "#14b8a6", "#2dd4bf", "#5eead4", "#134e4a", "#115e59", "#0d9488", "#0f766e"];
    return {
      title: "Pie chart",
      chart: chartShell(
        <PieChart>
          <Pie data={freq} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
            {freq.map((_, i) => (
              <Cell key={i} fill={shades[i % shades.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>,
      ),
    };
  }

  if (engine === "chart-box") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    return { title: "Box plot", chart: <BoxPlotSvg nums={nums} /> };
  }

  if (engine === "chart-line") {
    const { x, y } = parsePaired(raw);
    const data =
      x.length >= 2 && y.length === x.length
        ? x.map((xi, i) => ({ i: xi, v: y[i] }))
        : seriesByIndex(parseNumbers(raw));
    if (data.length < 1) return null;
    return {
      title: "Line chart",
      chart: chartShell(
        <LineChart data={data}>
          {GRID}
          <XAxis dataKey="i" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <Line type="monotone" dataKey="v" stroke={TEAL} dot strokeWidth={2} />
        </LineChart>,
      ),
    };
  }

  if (engine === "chart-area") {
    const data = seriesByIndex(parseNumbers(raw));
    if (data.length < 1) return null;
    return {
      title: "Area chart",
      chart: chartShell(
        <AreaChart data={data}>
          {GRID}
          <XAxis dataKey="i" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <Area type="monotone" dataKey="v" stroke={TEAL} fill="#0f766e55" strokeWidth={2} />
        </AreaChart>,
      ),
    };
  }

  if (engine === "chart-qq") {
    const nums = parseNumbers(raw);
    if (nums.length < 3) return null;
    const data = qqNormalPoints(nums);
    const lo = Math.min(...data.map((d) => Math.min(d.sample, d.theoretical)));
    const hi = Math.max(...data.map((d) => Math.max(d.sample, d.theoretical)));
    return {
      title: "Q–Q plot",
      chart: chartShell(
        <ScatterChart>
          {GRID}
          <XAxis type="number" dataKey="theoretical" tick={TICK} name="Theoretical" />
          <YAxis type="number" dataKey="sample" tick={TICK} name="Sample" />
          <Tooltip />
          <ReferenceLine segment={[
            { x: lo, y: lo },
            { x: hi, y: hi },
          ]} stroke="#64748b" strokeDasharray="4 4" />
          <Scatter data={data} fill={TEAL} />
        </ScatterChart>,
      ),
    };
  }

  if (engine === "chart-violin") {
    const { labels, groups } = parseGroups(raw);
    if (groups.length >= 2 && groups.every((g) => g.length >= 2)) {
      return {
        title: "Violin plot",
        chart: <ViolinSvg groups={groups} labels={labels} />,
      };
    }
    const nums = parseNumbers(raw);
    if (nums.length < 2) return null;
    return { title: "Violin plot", chart: <ViolinSvg nums={nums} /> };
  }

  if (engine === "chart-stem") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    return { title: "Stem-and-leaf", chart: <StemLeafSvg nums={nums} /> };
  }

  if (engine === "chart-funnel") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    const data = frequencyTable(nums)
      .toSorted((a, b) => b.count - a.count)
      .slice(0, 12)
      .map((r) => ({ stage: String(r.value), count: r.count }));
    return {
      title: "Funnel chart",
      chart: chartShell(
        <BarChart layout="vertical" data={data} margin={{ left: 48 }}>
          {GRID}
          <XAxis type="number" tick={TICK} />
          <YAxis type="category" dataKey="stage" tick={TICK} width={80} />
          <Tooltip />
          <Bar dataKey="count" fill={TEAL} radius={[0, 4, 4, 0]} />
        </BarChart>,
      ),
    };
  }

  if (engine === "chart-treemap") {
    const nums = parseNumbers(raw);
    const nodes = treemapNodes(nums);
    if (!nodes.length) return null;
    return { title: "Treemap", chart: <TreemapSvg nodes={nodes} /> };
  }

  if (engine === "chart-waterfall") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    return { title: "Waterfall chart", chart: <WaterfallSvg steps={waterfallSteps(nums)} /> };
  }

  if (engine === "chart-bubble") {
    const data = parseBubbleData(raw);
    if (data.length < 1) return null;
    const maxZ = Math.max(...data.map((d) => d.z));
    return {
      title: "Bubble chart",
      chart: chartShell(
        <ScatterChart>
          {GRID}
          <XAxis type="number" dataKey="x" tick={TICK} />
          <YAxis type="number" dataKey="y" tick={TICK} />
          <ZAxis type="number" dataKey="z" range={[40, 400]} domain={[0, maxZ]} />
          <Tooltip />
          <Scatter data={data} fill={TEAL} fillOpacity={0.7} />
        </ScatterChart>,
      ),
    };
  }

  if (engine === "chart-heatmap") {
    const matrix = parseMatrix(raw);
    if (!matrix.length) return null;
    return { title: "Heat map", chart: <HeatmapSvg matrix={matrix} /> };
  }

  if (engine === "chart-control") {
    const nums = parseNumbers(raw);
    if (nums.length < 2) return null;
    const m = mean(nums);
    const s = stdev(nums) || 0;
    const data = seriesByIndex(nums);
    return {
      title: "Control chart",
      chart: chartShell(
        <LineChart data={data}>
          {GRID}
          <XAxis dataKey="i" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <ReferenceLine y={m} stroke={TEAL} label="Mean" />
          <ReferenceLine y={m + 3 * s} stroke="#e11d48" strokeDasharray="4 4" label="+3σ" />
          <ReferenceLine y={m - 3 * s} stroke="#e11d48" strokeDasharray="4 4" label="−3σ" />
          <Line type="monotone" dataKey="v" stroke="#134e4a" dot={{ fill: TEAL, r: 3 }} strokeWidth={2} />
        </LineChart>,
      ),
    };
  }

  if (engine === "chart-pareto") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    const data = paretoRows(nums).slice(0, 16);
    return {
      title: "Pareto chart",
      chart: chartShell(
        <ComposedChart data={data}>
          {GRID}
          <XAxis dataKey="name" tick={TICK} />
          <YAxis yAxisId="left" tick={TICK} />
          <YAxis yAxisId="right" orientation="right" tick={TICK} domain={[0, 100]} />
          <Tooltip />
          <Bar yAxisId="left" dataKey="count" fill={TEAL} radius={[4, 4, 0, 0]} />
          <Line yAxisId="right" type="monotone" dataKey="cumulative" stroke="#134e4a" strokeWidth={2} dot={false} />
        </ComposedChart>,
      ),
    };
  }

  if (engine === "chart-radar") {
    const data = radarFromData(raw);
    if (!data.length) return null;
    return {
      title: "Radar chart",
      chart: chartShell(
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#134e4a33" />
          <PolarAngleAxis dataKey="subject" tick={TICK} />
          <PolarRadiusAxis tick={TICK} />
          <Radar name="Value" dataKey="value" stroke={TEAL} fill="#0f766e55" strokeWidth={2} />
          <Tooltip />
        </RadarChart>,
      ),
    };
  }

  if (engine === "chart-roc") {
    const { scores, labels } = parseRocData(raw);
    if (scores.length < 2) return null;
    const data = rocCurvePoints(scores, labels);
    return {
      title: "ROC curve",
      chart: chartShell(
        <LineChart data={data}>
          {GRID}
          <XAxis type="number" dataKey="fpr" tick={TICK} domain={[0, 1]} name="FPR" />
          <YAxis type="number" dataKey="tpr" tick={TICK} domain={[0, 1]} name="TPR" />
          <Tooltip />
          <ReferenceLine segment={[
            { x: 0, y: 0 },
            { x: 1, y: 1 },
          ]} stroke="#94a3b8" strokeDasharray="4 4" />
          <Line type="monotone" dataKey="tpr" stroke={TEAL} dot strokeWidth={2} connectNulls />
        </LineChart>,
      ),
    };
  }

  if (engine === "chart-forest") {
    const rows = forestFromMatrix(raw);
    if (!rows.length) return null;
    return { title: "Forest plot", chart: <ForestSvg rows={rows} /> };
  }

  if (engine === "chart-lollipop") {
    const nums = parseNumbers(raw);
    const freq = frequencyTable(nums).map((r) => ({ name: String(r.value), count: r.count }));
    if (!freq.length) return null;
    return { title: "Lollipop chart", chart: <LollipopSvg rows={freq} /> };
  }

  if (engine === "chart-slope") {
    const { x, y } = parsePaired(raw);
    if (x.length < 1 || y.length !== x.length) return null;
    return { title: "Slopegraph", chart: <SlopeSvg x={x} y={y} /> };
  }

  if (engine === "chart-sankey") {
    const flows = sankeyFlows(raw);
    if (!flows.length) return null;
    return { title: "Sankey diagram", chart: <SankeySvg flows={flows} /> };
  }

  if (engine === "chart-venn") {
    const sizes = vennSizes(raw);
    if (sizes.length < 2) return null;
    return { title: "Venn diagram", chart: <VennSvg sizes={sizes} /> };
  }

  if (engine === "chart-builder" || engine === "chart-ai") {
    const nums = parseNumbers(raw);
    if (nums.length < 1) return null;
    const data = seriesByIndex(nums);
    return {
      title: engine === "chart-ai" ? "AI chart preview" : "Chart builder preview",
      subtitle: "guided preview",
      chart: chartShell(
        <AreaChart data={data}>
          {GRID}
          <XAxis dataKey="i" tick={TICK} />
          <YAxis tick={TICK} />
          <Tooltip />
          <Area type="monotone" dataKey="v" stroke={TEAL} fill="#0f766e44" strokeWidth={2} />
        </AreaChart>,
      ),
    };
  }

  return null;
}

export function ChartPreview({
  engine,
  values,
  result,
}: {
  engine: string;
  values: Record<string, string>;
  result: CalcResult | null;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  if (!result || result.error) return null;

  let built: ReturnType<typeof buildChart> = null;
  try {
    built = buildChart(engine, values);
  } catch {
    // Data the chart cannot parse: keep the numeric results and skip the picture.
  }
  if (!built) return null;

  const { title, chart, subtitle } = built;

  async function downloadPng() {
    const root = wrapRef.current;
    const svg = root?.querySelector("svg");
    if (!svg) {
      setStatus("No chart to download yet.");
      return;
    }
    try {
      const serializer = new XMLSerializer();
      const source = serializer.serializeToString(svg);
      const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      const box = svg.getBoundingClientRect();
      const width = Math.max(640, Math.ceil(box.width) || 640);
      const height = Math.max(320, Math.ceil(box.height) || 320);
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Could not render chart image."));
        img.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = width * 2;
      canvas.height = height * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable.");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const png = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = png;
      a.download = `${engine}-chart.png`;
      a.click();
      setStatus("PNG downloaded");
      window.setTimeout(() => setStatus(null), 2000);
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Download failed");
    }
  }

  function downloadSvg() {
    const svg = wrapRef.current?.querySelector("svg");
    if (!svg) {
      setStatus("No chart to download yet.");
      return;
    }
    const source = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${engine}-chart.svg`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus("SVG downloaded");
    window.setTimeout(() => setStatus(null), 2000);
  }

  return (
    <div className="rounded-2xl border border-border bg-card/70 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg text-foreground">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={downloadPng}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
          >
            Download PNG
          </button>
          <button
            type="button"
            onClick={downloadSvg}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
          >
            Download SVG
          </button>
        </div>
      </div>
      <div className="mt-3" ref={wrapRef} aria-label={title}>
        {chart}
      </div>
      {status && (
        <p className="mt-2 text-xs font-medium text-foreground" role="status">
          {status}
        </p>
      )}
    </div>
  );
}