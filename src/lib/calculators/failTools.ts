/**
 * Tools that fail QA (wrong method, stub, or unstable vs title).
 * Keep pages live for users, but noindex + exclude from sitemap until PASS.
 *
 * Charts that render named geometry in ChartPreview are NOT listed here.
 * Only keep tools that still fail numeric/method checks after the latest retest.
 */
export const FAIL_NOINDEX_SLUGS = new Set<string>([
  // Builder pages that only draw a generic area preview
  "chart-builder",
  "chart-maker-with-ai",
]);
