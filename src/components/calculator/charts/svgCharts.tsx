import { boxStats, CHART_H, kdeSilverman, scaleLinear, stemAndLeafRows, TEAL } from "./chartHelpers";
export function SvgFrame({
  children,
  height = CHART_H,
  width = "100%",
  label,
}: {
  children: React.ReactNode;
  height?: number;
  width?: string | number;
  label: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 640 ${height}`}
      role="img"
      aria-label={label}
      className="max-w-full text-[var(--brand-ink)]"
    >
      <title>{label}</title>
      {children}
    </svg>
  );
}

export function BoxPlotSvg({ nums }: { nums: number[] }) {
  const stats = boxStats(nums);
  if (!stats) return null;
  const pad = 48;
  const w = 640 - pad * 2;
  const yMid = CHART_H / 2;
  const x = scaleLinear([stats.min, stats.max], [pad, pad + w]);
  return (
    <SvgFrame label={`Box plot of ${nums.length} values`}>
      <line x1={x(stats.min)} y1={yMid} x2={x(stats.q1)} y2={yMid} stroke={TEAL} strokeWidth={2} />
      <line x1={x(stats.q3)} y1={yMid} x2={x(stats.max)} y2={yMid} stroke={TEAL} strokeWidth={2} />
      <rect
        x={x(stats.q1)}
        y={yMid - 40}
        width={Math.max(2, x(stats.q3) - x(stats.q1))}
        height={80}
        fill="#0f766e33"
        stroke={TEAL}
        strokeWidth={2}
      />
      <line x1={x(stats.median)} y1={yMid - 40} x2={x(stats.median)} y2={yMid + 40} stroke="#134e4a" strokeWidth={3} />
      <text x={pad} y={24} fontSize={12} fill="currentColor">
        Box plot (n={nums.length})
      </text>
    </SvgFrame>
  );
}

function singleViolinPath(nums: number[], cx: number, halfMax: number) {
  const stats = boxStats(nums);
  const kde = kdeSilverman(nums, 50);
  if (!stats || kde.length < 2) return null;
  const maxDens = Math.max(...kde.map((p) => p.y), 1e-9);
  const yScale = scaleLinear([stats.min, stats.max], [CHART_H - 40, 60]);
  const points = kde
    .map((p, i) => {
      const half = (p.y / maxDens) * halfMax;
      return i === 0 ? `M ${cx - half} ${yScale(p.x)}` : `L ${cx - half} ${yScale(p.x)}`;
    })
    .join(" ");
  const mirror = kde
    .toReversed()
    .map((p) => {
      const half = (p.y / maxDens) * halfMax;
      return `L ${cx + half} ${yScale(p.x)}`;
    })
    .join(" ");
  const q1y = yScale(stats.q1);
  const q3y = yScale(stats.q3);
  const medY = yScale(stats.median);
  return (
    <g>
      <path d={`${points} ${mirror} Z`} fill="#0f766e44" stroke={TEAL} strokeWidth={1.5} />
      <rect
        x={cx - 8}
        y={Math.min(q1y, q3y)}
        width={16}
        height={Math.max(2, Math.abs(q3y - q1y))}
        fill="#ffffffcc"
        stroke={TEAL}
        strokeWidth={2}
      />
      <line x1={cx - 8} y1={medY} x2={cx + 8} y2={medY} stroke="#134e4a" strokeWidth={2} />
    </g>
  );
}

export function ViolinSvg({
  nums,
  groups,
  labels,
}: {
  nums?: number[];
  groups?: number[][];
  labels?: string[];
}) {
  if (groups && groups.length >= 2) {
    const pad = 48;
    const slot = (640 - pad * 2) / groups.length;
    const halfMax = Math.min(56, slot * 0.35);
    return (
      <SvgFrame label="Violin plots by group">
        {groups.map((g, i) => {
          const cx = pad + slot * (i + 0.5);
          const body = singleViolinPath(g, cx, halfMax);
          return (
            <g key={labels?.[i] ?? i}>
              {body}
              <text x={cx} y={CHART_H - 16} textAnchor="middle" fontSize={11} fill="currentColor">
                {(labels?.[i] ?? `Group ${i + 1}`).slice(0, 14)}
              </text>
            </g>
          );
        })}
      </SvgFrame>
    );
  }

  const data = nums ?? [];
  const stats = boxStats(data);
  const kde = kdeSilverman(data, 50);
  if (!stats || kde.length < 2) return null;
  const pad = 56;
  const w = 640 - pad * 2;
  const maxY = Math.max(...kde.map((p) => p.y), 1e-9);
  const yScale = scaleLinear([0, maxY], [CHART_H - 40, 60]);
  const cx = pad + w / 2;
  const points = kde
    .map((p, i) => {
      const half = ((p.y / maxY) * w) / 4;
      return i === 0
        ? `M ${cx - half} ${yScale(p.y)}`
        : `L ${cx - half} ${yScale(p.y)}`;
    })
    .join(" ");
  const mirror = kde
    .toReversed()
    .map((p) => {
      const half = ((p.y / maxY) * w) / 4;
      return `L ${cx + half} ${yScale(p.y)}`;
    })
    .join(" ");
  const bx = scaleLinear([stats.min, stats.max], [pad + w * 0.35, pad + w * 0.65]);
  const by = CHART_H / 2;
  return (
    <SvgFrame label={`Violin plot of ${data.length} values`}>
      <path d={`${points} ${mirror} Z`} fill="#0f766e44" stroke={TEAL} strokeWidth={1.5} />
      <rect
        x={bx(stats.q1)}
        y={by - 28}
        width={Math.max(2, bx(stats.q3) - bx(stats.q1))}
        height={56}
        fill="#ffffffcc"
        stroke={TEAL}
        strokeWidth={2}
      />
      <line x1={bx(stats.median)} y1={by - 28} x2={bx(stats.median)} y2={by + 28} stroke="#134e4a" strokeWidth={2} />
    </SvgFrame>
  );
}

export function StemLeafSvg({ nums }: { nums: number[] }) {
  const rows = stemAndLeafRows(nums);
  if (!rows.length) return null;
  return (
    <SvgFrame height={Math.min(320, 36 + rows.length * 22)} label="Stem and leaf plot">
      <text x={24} y={22} fontSize={13} fill="currentColor" fontWeight="600">
        Stem | Leaf
      </text>
      {rows.map((r, i) => (
        <text key={r.stem} x={24} y={44 + i * 22} fontSize={14} fill="#0f766e" fontFamily="ui-monospace, monospace">
          {r.stem} | {r.leaves}
        </text>
      ))}
    </SvgFrame>
  );
}

export function TreemapSvg({ nodes }: { nodes: { name: string; size: number }[] }) {
  const total = nodes.reduce((s, n) => s + n.size, 0) || 1;
  const sorted = nodes.toSorted((a, b) => b.size - a.size);
  let x = 8;
  let y = 8;
  const W = 624;
  const H = CHART_H - 16;
  const rects: { name: string; x: number; y: number; w: number; h: number }[] = [];
  let rowH = H;
  for (const n of sorted) {
    const frac = n.size / total;
    const rw = Math.max(40, W * frac);
    if (x + rw > W + 8) {
      x = 8;
      y += rowH * 0.5;
      rowH = H - (y - 8);
    }
    rects.push({ name: n.name, x, y, w: rw, h: Math.max(24, rowH * 0.45) });
    x += rw + 4;
  }
  return (
    <SvgFrame label="Treemap">
      {rects.map((r, i) => (
        <g key={r.name}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={`${TEAL}${i % 2 ? "66" : "99"}`} rx={4} />
          <text x={r.x + 6} y={r.y + 16} fontSize={11} fill="#fff">
            {r.name} ({sorted[i]?.size ?? 0})
          </text>
        </g>
      ))}
    </SvgFrame>
  );
}

export function HeatmapSvg({ matrix }: { matrix: number[][] }) {
  if (!matrix.length) return null;
  const flat = matrix.flat();
  const lo = Math.min(...flat);
  const hi = Math.max(...flat);
  const cols = Math.max(...matrix.map((r) => r.length));
  const cell = Math.min(48, Math.floor(600 / cols));
  const color = (v: number) => {
    const t = hi === lo ? 0.5 : (v - lo) / (hi - lo);
    const g = Math.round(30 + t * 90);
    return `rgb(15, ${g + 80}, ${g + 70})`;
  };
  return (
    <SvgFrame height={Math.min(320, matrix.length * cell + 32)} label="Heatmap">
      {matrix.map((row, ri) =>
        row.map((v, ci) => (
          <g key={`${ri}-${ci}`}>
            <rect
              x={24 + ci * cell}
              y={24 + ri * cell}
              width={cell - 2}
              height={cell - 2}
              fill={color(v)}
              stroke="#134e4a22"
            />
            <text x={24 + ci * cell + cell / 2} y={24 + ri * cell + cell / 2 + 4} textAnchor="middle" fontSize={10} fill="#fff">
              {v}
            </text>
          </g>
        )),
      )}
    </SvgFrame>
  );
}

export function ForestSvg({ rows }: { rows: { label: string; effect: number; lo: number; hi: number }[] }) {
  if (!rows.length) return null;
  const lo = Math.min(...rows.map((r) => r.lo));
  const hi = Math.max(...rows.map((r) => r.hi));
  const x = scaleLinear([lo, hi], [80, 560]);
  const rowH = Math.min(36, Math.floor((CHART_H - 40) / rows.length));
  return (
    <SvgFrame height={Math.min(320, 48 + rows.length * rowH)} label="Forest plot">
      <line x1={x(0)} y1={20} x2={x(0)} y2={40 + rows.length * rowH} stroke="#134e4a44" strokeDasharray="4 4" />
      {rows.map((r, i) => {
        const cy = 44 + i * rowH;
        return (
          <g key={r.label}>
            <text x={8} y={cy + 4} fontSize={11} fill="currentColor">
              {r.label.slice(0, 12)}
            </text>
            <line x1={x(r.lo)} y1={cy} x2={x(r.hi)} y2={cy} stroke={TEAL} strokeWidth={2} />
            <rect x={x(r.effect) - 4} y={cy - 4} width={8} height={8} fill={TEAL} />
          </g>
        );
      })}
    </SvgFrame>
  );
}

export function SankeySvg({ flows }: { flows: { from: string; to: string; value: number }[] }) {
  if (!flows.length) return null;
  const froms = [...new Set(flows.map((f) => f.from))];
  const tos = [...new Set(flows.map((f) => f.to))];
  const maxV = Math.max(...flows.map((f) => f.value), 1);
  const hScale = (v: number) => 12 + (v / maxV) * 48;
  return (
    <SvgFrame label="Sankey diagram">
      {froms.map((name, i) => (
        <rect
          key={`f-${name}`}
          x={40}
          y={40 + i * 56}
          width={24}
          height={hScale(flows.filter((f) => f.from === name).reduce((s, f) => s + f.value, 0))}
          fill={TEAL}
          rx={3}
        />
      ))}
      {tos.map((name, i) => (
        <rect
          key={`t-${name}`}
          x={560}
          y={40 + i * 56}
          width={24}
          height={hScale(flows.filter((f) => f.to === name).reduce((s, f) => s + f.value, 0))}
          fill="#14b8a6"
          rx={3}
        />
      ))}
      {flows.map((f, i) => {
        const fi = froms.indexOf(f.from);
        const ti = tos.indexOf(f.to);
        const y1 = 52 + fi * 56;
        const y2 = 52 + ti * 56;
        return (
          <path
            key={i}
            d={`M 64 ${y1} C 200 ${y1}, 440 ${y2}, 556 ${y2}`}
            stroke={TEAL}
            strokeWidth={Math.max(1, (f.value / maxV) * 8)}
            fill="none"
            opacity={0.5}
          />
        );
      })}
    </SvgFrame>
  );
}

export function VennSvg({ sizes }: { sizes: number[] }) {
  const [a, b, c] = sizes;
  if (a == null || b == null) return null;
  const scale = (n: number) => 40 + Math.sqrt(Math.max(n, 1)) * 8;
  if (c == null) {
    const ra = scale(a);
    const rb = scale(b);
    return (
      <SvgFrame label="Venn diagram of two sets">
        <circle cx={280} cy={CHART_H / 2} r={ra} fill="#0f766e44" stroke={TEAL} />
        <circle cx={360} cy={CHART_H / 2} r={rb} fill="#14b8a644" stroke="#0d9488" />
        <text x={240} y={CHART_H / 2} textAnchor="middle" fontSize={12} fill="currentColor">{a}</text>
        <text x={400} y={CHART_H / 2} textAnchor="middle" fontSize={12} fill="currentColor">{b}</text>
      </SvgFrame>
    );
  }
  const r1 = scale(a);
  const r2 = scale(b);
  const r3 = scale(c);
  return (
    <SvgFrame label="Venn diagram of three sets">
      <circle cx={260} cy={CHART_H / 2 - 20} r={r1} fill="#0f766e44" stroke={TEAL} />
      <circle cx={380} cy={CHART_H / 2 - 20} r={r2} fill="#14b8a644" stroke="#0d9488" />
      <circle cx={320} cy={CHART_H / 2 + 50} r={r3} fill="#5eead433" stroke="#2dd4bf" />
      <text x={220} y={CHART_H / 2 - 20} textAnchor="middle" fontSize={12} fill="currentColor">
        {a}
      </text>
      <text x={420} y={CHART_H / 2 - 20} textAnchor="middle" fontSize={12} fill="currentColor">
        {b}
      </text>
      <text x={320} y={CHART_H / 2 + 55} textAnchor="middle" fontSize={12} fill="currentColor">
        {c}
      </text>
    </SvgFrame>
  );
}

export function WaterfallSvg({ steps }: { steps: { step: string; value: number; start: number; end: number }[] }) {
  if (!steps.length) return null;
  const vals = steps.flatMap((s) => [s.start, s.end]);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const x = scaleLinear([0, steps.length], [60, 580]);
  const y = scaleLinear([lo, hi], [CHART_H - 40, 40]);
  const bw = Math.max(20, (580 - 60) / steps.length - 8);
  return (
    <SvgFrame label="Waterfall chart">
      <line x1={60} y1={y(0)} x2={580} y2={y(0)} stroke="#134e4a55" />
      {steps.map((s, i) => {
        const x0 = x(i) + 4;
        const y0 = y(Math.max(s.start, s.end));
        const y1 = y(Math.min(s.start, s.end));
        const h = Math.max(2, y1 - y0);
        return (
          <g key={s.step}>
            <rect
              x={x0}
              y={y0}
              width={bw}
              height={h}
              fill={s.value >= 0 ? TEAL : "#e11d48"}
              rx={3}
            />
            <text x={x0 + bw / 2} y={CHART_H - 16} textAnchor="middle" fontSize={10} fill="currentColor">
              {s.step}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
}

export function LollipopSvg({ rows }: { rows: { name: string; count: number }[] }) {
  if (!rows.length) return null;
  const max = Math.max(...rows.map((r) => r.count), 1);
  const yScale = scaleLinear([0, rows.length - 1], [40, CHART_H - 40]);
  const xScale = scaleLinear([0, max], [80, 580]);
  return (
    <SvgFrame label="Lollipop chart">
      {rows.slice(0, 20).map((r, i) => {
        const cy = yScale(i);
        return (
          <g key={r.name}>
            <text x={8} y={cy + 4} fontSize={11} fill="currentColor">
              {r.name}
            </text>
            <line x1={80} y1={cy} x2={xScale(r.count)} y2={cy} stroke={TEAL} strokeWidth={2} />
            <circle cx={xScale(r.count)} cy={cy} r={6} fill={TEAL} />
          </g>
        );
      })}
    </SvgFrame>
  );
}

export function SlopeSvg({ x, y }: { x: number[]; y: number[] }) {
  const n = Math.min(x.length, y.length);
  if (n < 1) return null;
  const all = [...x, ...y];
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const yScale = scaleLinear([lo, hi], [CHART_H - 50, 50]);
  const x0 = 180;
  const x1 = 460;
  return (
    <SvgFrame label="Slope chart comparing before and after">
      <text x={x0} y={28} textAnchor="middle" fontSize={12} fill="currentColor">Before</text>
      <text x={x1} y={28} textAnchor="middle" fontSize={12} fill="currentColor">After</text>
      {Array.from({ length: n }, (_, i) => (
        <line
          key={i}
          x1={x0}
          y1={yScale(x[i])}
          x2={x1}
          y2={yScale(y[i])}
          stroke={TEAL}
          strokeWidth={1.5}
          opacity={0.85}
        />
      ))}
      {x.map((v, i) => (
        <circle key={`x${i}`} cx={x0} cy={yScale(v)} r={4} fill={TEAL} />
      ))}
      {y.map((v, i) => (
        <circle key={`y${i}`} cx={x1} cy={yScale(v)} r={4} fill="#14b8a6" />
      ))}
    </SvgFrame>
  );
}