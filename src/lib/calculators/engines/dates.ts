export const DAY_MS = 86400000;

/** Parse YYYY-MM-DD as a UTC date, rejecting impossible dates such as 2026-02-30. */
export function parseDate(raw: string | undefined, label: string): Date {
  const m = (raw ?? "").trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const d = m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
  if (!m || !d || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) {
    throw new Error(`Enter ${label} as a real date in YYYY-MM-DD form.`);
  }
  return d;
}

/** Today's calendar date in the visitor's time zone, as a UTC date. */
export function today(): Date {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

function addMonths(d: Date, months: number): Date {
  const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d.getUTCDate(), last));
  return first;
}

/** Whole years, months and days from a to b (a ≤ b). */
export function calendarDiff(a: Date, b: Date) {
  let months =
    (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  if (addMonths(a, months) > b) months--;
  const days = Math.round((b.getTime() - addMonths(a, months).getTime()) / DAY_MS);
  return { years: Math.floor(months / 12), months: months % 12, days };
}

/** Minutes after midnight from HH:MM. */
export function parseClock(raw: string | undefined, label: string): number {
  const m = (raw ?? "").trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m || +m[1] > 23 || +m[2] > 59) throw new Error(`Enter ${label} as a 24-hour time, e.g. 09:30.`);
  return +m[1] * 60 + +m[2];
}
