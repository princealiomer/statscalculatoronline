import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculator/CalculatorShell";
import { calculators, getCalculator } from "@/lib/calculators/registry";
import { buildCalculatorJsonLd, buildCalculatorMetadata } from "@/lib/calculators/seo";

export function generateStaticParams() {
  return calculators.map((c) => ({ category: c.category, slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const calc = getCalculator(category, slug);
  if (!calc) return {};
  return buildCalculatorMetadata(calc);
}

/**
 * Every slug is listed in generateStaticParams, so the full page is prerendered.
 * Do not wrap the body in Suspense: crawlers and first paint would then get a
 * skeleton in <main> with the real content streamed into a hidden node.
 */
export const ensureStatic = "navigation";

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const calc = getCalculator(category, slug);
  if (!calc) notFound();

  const jsonLd = buildCalculatorJsonLd(calc);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CalculatorShell calculator={calc} />
    </>
  );
}
