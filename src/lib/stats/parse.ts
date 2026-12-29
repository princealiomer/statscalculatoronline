/** Parse numbers from comma / space / newline separated text. */
export function parseNumbers(text: string): number[] {
  return text
    // "$1,200" is one amount; without a currency sign, commas always separate values.
    .replace(/[$€£]\d{1,3}(?:,\d{3})+(?!\d)/g, (m) => m.replace(/,/g, ""))
    .split(/[\s,;|\t\n\r]+/)
    .map(cleanNumericToken)
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

/** Drop currency / percent signs and normalize typographic minus signs. */
export function cleanNumericToken(token: string): string {
  return token
    .trim()
    .replace(/[\u2212\u2013]/g, "-")
    .replace(/^([+-]?)[$€£]/, "$1")
    .replace(/%$/, "");
}

/** Parse two columns of paired data (x y per line, or two comma-separated lists). */
export function parsePaired(text: string): { x: number[]; y: number[] } {
  const trimmed = text.trim();
  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const lineTokens = lines.map((line) => line.split(/[,;\t ]+/).map((s) => s.trim()).filter(Boolean));

  if (lines.length > 1 && lineTokens.every((t) => t.length === 1)) {
    const x = lineTokens.map((t) => Number(t[0])).filter(Number.isFinite);
    return { x, y: [] };
  }

  const pairLines =
    lines.length >= 1 &&
    lineTokens.every((t) => t.length === 2) &&
    lineTokens.every((t) => Number.isFinite(Number(t[0])) && Number.isFinite(Number(t[1])));
  if (pairLines) {
    const x = lineTokens.map((t) => Number(t[0]));
    const y = lineTokens.map((t) => Number(t[1]));
    return { x, y };
  }

  if (lines.length === 2) {
    const a = parseNumbers(lines[0]);
    const b = parseNumbers(lines[1]);
    if (a.length === b.length && a.length > 0) return { x: a, y: b };
  }

  const all = parseNumbers(text);
  if (lines.length <= 1) {
    if (all.length > 0 && all.length % 2 === 0) {
      const mid = all.length / 2;
      return { x: all.slice(0, mid), y: all.slice(mid) };
    }
    return { x: all, y: [] };
  }

  const mid = Math.floor(all.length / 2);
  return { x: all.slice(0, mid), y: all.slice(mid, mid * 2) };
}

/** Parse groups: blank-line separated, or labeled GroupA: 1,2,3 */
export function parseGroups(text: string): { labels: string[]; groups: number[][] } {
  const labeled = [...text.matchAll(/(?:^|\n)\s*([^:\n]+)\s*:\s*([^\n]+)/g)];
  if (labeled.length >= 2) {
    return {
      labels: labeled.map((m) => m[1].trim()),
      groups: labeled.map((m) => parseNumbers(m[2])),
    };
  }

  const blocks = text
    .trim()
    .split(/\n\s*\n/)
    .map((b) => parseNumbers(b))
    .filter((g) => g.length > 0);

  if (blocks.length >= 2) {
    return {
      labels: blocks.map((_, i) => `Group ${i + 1}`),
      groups: blocks,
    };
  }

  // Single column with group id: value,group
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const map = new Map<string, number[]>();
  for (const line of lines) {
    const parts = line.split(/[,;\t]/);
    if (parts.length >= 2) {
      const v = Number(parts[0]);
      const g = parts[1].trim() || "Group";
      if (Number.isFinite(v)) {
        if (!map.has(g)) map.set(g, []);
        map.get(g)!.push(v);
      }
    }
  }
  if (map.size >= 2) {
    return {
      labels: [...map.keys()],
      groups: [...map.values()],
    };
  }

  return { labels: [], groups: [] };
}

/** Parse y, factor1, factor2, … per line (first column = numeric y). */
export function parseFactorRows(
  text: string,
  nFactors: number,
): { y: number; factors: string[] }[] {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const rows: { y: number; factors: string[] }[] = [];
  for (const line of lines) {
    const parts = line.split(/[,;\t]/).map((s) => s.trim()).filter(Boolean);
    if (parts.length < 1 + nFactors) continue;
    const y = Number(parts[0]);
    if (!Number.isFinite(y)) continue;
    rows.push({ y, factors: parts.slice(1, 1 + nFactors) });
  }
  return rows;
}

/** Parse group, y1, y2, … per line for MANOVA. */
export function parseManovaRows(text: string): { group: string; y: number[] }[] {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const rows: { group: string; y: number[] }[] = [];
  for (const line of lines) {
    const parts = line.split(/[,;\t]/).map((s) => s.trim()).filter(Boolean);
    if (parts.length < 3) continue;
    const group = parts[0];
    const y = parts.slice(1).map(Number).filter(Number.isFinite);
    if (y.length >= 2) rows.push({ group, y });
  }
  return rows;
}

/**
 * Parse rows of numbers. A leading header row is skipped; a stray non-numeric
 * cell is an error, because dropping it would shift every later column.
 */
export function parseMatrix(text: string): number[][] {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const rows: number[][] = [];
  lines.forEach((line, i) => {
    const cells = line.split(/[,;\t\s]+/).map(cleanNumericToken).filter(Boolean);
    if (!cells.length) return;
    const nums = cells.map(Number);
    if (nums.every(Number.isFinite)) {
      rows.push(nums);
      return;
    }
    const isHeader = i === 0 && lines.length > 1 && nums.every((n) => !Number.isFinite(n));
    if (isHeader) return;
    const bad = cells[nums.findIndex((n) => !Number.isFinite(n))];
    throw new Error(`Row ${i + 1} contains “${bad}”, which is not a number.`);
  });
  return rows;
}

/** parseMatrix, plus a check that every row has the same number of columns. */
export function parseTable(text: string): number[][] {
  const rows = parseMatrix(text);
  const odd = rows.findIndex((r) => r.length !== rows[0].length);
  if (odd > 0) {
    throw new Error(
      `Every row needs the same number of values. Row 1 has ${rows[0].length}, but row ${odd + 1} has ${rows[odd].length}.`,
    );
  }
  return rows;
}

/** Groups for variance tests: labeled, blank-line separated, or one group per line. */
export function parseLineGroups(text: string): number[][] {
  const { groups } = parseGroups(text);
  const found = groups.length >= 2 ? groups : text.split(/\r?\n/).map(parseNumbers);
  return found.filter((g) => g.length >= 2);
}