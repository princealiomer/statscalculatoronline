import Link from "next/link";
import { calculators } from "@/lib/calculators/registry";
import { searchCalculators } from "@/lib/calculators/search";
import { calculatorDisplayTitle } from "@/lib/calculators/displayTitle";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export async function CalculatorCatalog({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = params.q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  const list = q ? searchCalculators(q) : calculators;

  return (
    <section aria-labelledby="catalog-heading">
      <h2 id="catalog-heading" className="sr-only">
        {q ? `Calculators matching ${q}` : "All calculators"}
      </h2>
      {q ? (
        <p className="text-sm text-muted-foreground" role="status">
          {list.length} {list.length === 1 ? "calculator" : "calculators"} matching “{q}”
        </p>
      ) : null}
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {list.map((c) => (
          <li
            key={`${c.category}/${c.slug}`}
            className="[content-visibility:auto] [contain-intrinsic-size:auto_8rem]"
          >
            <Link href={`/calculators/${c.category}/${c.slug}`} className="block h-full">
              <Card className="h-full transition hover:ring-primary/30">
                <CardHeader>
                  <CardTitle className="text-base">{calculatorDisplayTitle(c)}</CardTitle>
                  <CardDescription>{c.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
