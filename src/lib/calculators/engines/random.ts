/** Unbiased random integer in [0, n), from the platform's cryptographic generator. */
export function randInt(n: number): number {
  if (!(n >= 1) || n > Number.MAX_SAFE_INTEGER) throw new Error("The range is too large.");
  const buf = new Uint32Array(2);
  const span = 2 ** 53;
  const limit = span - (span % n);
  for (;;) {
    crypto.getRandomValues(buf);
    const v = (buf[0] & 0x1fffff) * 2 ** 32 + buf[1];
    if (v < limit) return v % n;
  }
}

/** Uniform random number strictly between 0 and 1. */
export function randUnit(): number {
  return (randInt(2 ** 52) + 0.5) / 2 ** 52;
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
