import Link from "next/link";
import { categories, getByCategory } from "@/lib/calculators/registry";
import { calculatorDisplayTitle } from "@/lib/calculators/displayTitle";

/**
 * Static catalog grouped by category. Plain links keep this page light: it lists
 * every tool, so per-item card markup would add over a megabyte of HTML.
 * Search by ?q= is handled in the browser by CalculatorsSearch.
 */
export function CalculatorCatalog() {
  return (
    <div className="flex flex-col gap-8">
      {categories.map((cat) => {
        const items = getByCategory(cat.id);
        if (items.length === 0) return null;
        return (
          <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
            <h2 id={`cat-${cat.id}`} className="font-display text-xl text-foreground">
              <Link href={`/calculators/${cat.id}`} className="hover:underline">
                {cat.name}
              </Link>
            </h2>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/calculators/${c.category}/${c.slug}`}
                    className="block py-2 text-sm text-primary hover:underline"
                  >
                    {calculatorDisplayTitle(c)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
