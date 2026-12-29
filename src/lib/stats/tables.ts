import jStat from "jstat";

const to30 = Array.from({ length: 30 }, (_, i) => i + 1);

export function zCriticalRows() {
  const alphas = [0.1, 0.05, 0.025, 0.01, 0.005, 0.001];
  return alphas.map((a) => ({
    alpha: a,
    oneTail: jStat.normal.inv(1 - a, 0, 1),
    twoTail: jStat.normal.inv(1 - a / 2, 0, 1),
  }));
}

/** Rows of P(Z ≤ z): z to one decimal, with ten columns for the second decimal. */
export function zCumulativeTable(sign: 1 | -1) {
  const tenths = Array.from({ length: 35 }, (_, i) => i);
  return (sign < 0 ? tenths.toReversed() : tenths).map((t) => ({
    z: `${sign < 0 ? "−" : ""}${(t / 10).toFixed(1)}`,
    values: Array.from({ length: 10 }, (_, h) => jStat.normal.cdf((sign * (t * 10 + h)) / 100, 0, 1)),
  }));
}

export const T_ALPHAS = [0.1, 0.05, 0.025, 0.01, 0.005, 0.001];

export function tCriticalTable() {
  const rows = [...to30, 40, 50, 60, 80, 100, 120].map((df) => ({
    df: String(df),
    values: T_ALPHAS.map((a) => jStat.studentt.inv(1 - a, df)),
  }));
  return [...rows, { df: "∞ (z)", values: T_ALPHAS.map((a) => jStat.normal.inv(1 - a, 0, 1)) }];
}

export const CHI_ALPHAS = [0.995, 0.99, 0.975, 0.95, 0.9, 0.1, 0.05, 0.025, 0.01, 0.005];

export function chiCriticalTable() {
  return [...to30, 40, 50, 60, 70, 80, 90, 100].map((df) => ({
    df,
    values: CHI_ALPHAS.map((a) => jStat.chisquare.inv(1 - a, df)),
  }));
}

export const F_DF1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 30];

export function fCriticalTable(alpha = 0.05) {
  return [...to30, 40, 60, 120].map((df2) => ({
    df2,
    values: F_DF1.map((df1) => jStat.centralF.inv(1 - alpha, df1, df2)),
  }));
}
