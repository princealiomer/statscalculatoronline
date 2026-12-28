import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { categories, calculators } from "@/lib/calculators/registry";
import { CalculatorsSearch } from "@/components/CalculatorsSearch";
import { CalculatorCatalog } from "@/components/CalculatorCatalog";
import { TidbitsWidget } from "@/components/widgets/TidbitsWidget";
import { SimilarCalculatorsWidget } from "@/components/widgets/SimilarCalculatorsWidget";
import { tidbitsForPath } from "@/lib/content/tidbits";
import { getPopularCalculators } from "@/lib/calculators/related";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/meta";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = buildPageMetadata({
  title: "All Statistics Calculators",
  description: `Free statistics calculators and stats tools — browse ${calculators.length}+ calculators for SD, t-tests, percentages, probability, regression, math, and finance.`,
  path: "/calculators",
  keywords: [...siteConfig.keywords, "all statistics calculators", "statistics calculators"],
});

export default function CalculatorsIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const tips = tidbitsForPath("calculators-index", 3);
  const popular = getPopularCalculators(8);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-3 py-8 sm:px-4 sm:py-10">
      <div className="flex flex-col gap-2">
        <Badge variant="secondary">Stats Calculator Online</Badge>
        <h1 className="font-display text-3xl text-foreground sm:text-4xl">
          All statistics calculators
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          {calculators.length} free tools across {categories.length} categories. Search below or jump
          to a topic — every page includes formulas, similar calculators, and tidbits.
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-12 w-full" />}>
        <CalculatorsSearch />
      </Suspense>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Badge key={c.id} variant="outline" render={<Link href={`/calculators/${c.id}`} />}>
            {c.name}
          </Badge>
        ))}
      </div>

      <div className="flex flex-col gap-8">
        <SimilarCalculatorsWidget
          items={popular}
          title="Start with popular calculators"
          subtitle="Fast paths into the Stats Calculator Online catalog"
        />
        <TidbitsWidget items={tips} />
      </div>

      <Suspense fallback={<Skeleton className="h-40 w-full" />}>
        <CalculatorCatalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
