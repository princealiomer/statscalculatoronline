/**
 * Tools that fail QA (wrong method, stub, or wrong chart).
 * Keep pages live for users, but noindex + exclude from sitemap until PASS.
 */
export const FAIL_NOINDEX_SLUGS = new Set<string>([
  // Still under review / sample-data edge cases — drop when re-QA PASSes
  "hierarchical-cluster-analysis-calculator",
]);
