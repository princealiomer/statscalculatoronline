import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculator/CalculatorShell";
import { calculators, getCalculator } from "@/lib/calculators/registry";
import { buildCalculatorJsonLd, buildCalculatorMetadata } from "@/lib/calculators/seo";
import { Skeleton } from "@/components/ui/skeleton";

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

async function CalculatorPageBody({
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

function CalculatorPageFallback() {
  return (
    <article className="mx-auto max-w-6xl px-3 py-6 sm:px-4 sm:py-8" aria-busy="true">
      <Skeleton className="h-4 w-72 max-w-full" />
      <div className="mt-6 flex max-w-3xl flex-col gap-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-10 w-full max-w-xl" />
        <Skeleton className="h-20 w-full" />
      </div>
      <Skeleton className="mt-8 h-72 w-full" />
    </article>
  );
}

/**
 * Fully static tool pages (all slugs in generateStaticParams).
 * URL params stay behind Suspense so Partial Prefetching can reuse one App Shell.
 */
export default function CalculatorPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<CalculatorPageFallback />}>
      <CalculatorPageBody params={params} />
    </Suspense>
  );
}
