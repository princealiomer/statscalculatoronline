"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchCalculators } from "@/lib/calculators/search";
import { calculatorDisplayTitle } from "@/lib/calculators/displayTitle";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function CalculatorsSearch() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [typed, setTyped] = useState<string | null>(null);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    setTyped(null);
  }
  const q = typed ?? urlQuery;
  const results = useMemo(() => (q.trim() ? searchCalculators(q) : []), [q]);

  return (
    <search className="flex max-w-xl flex-col gap-4">
      <form action="/calculators" method="get" className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <Field className="min-w-0 flex-1">
          <FieldLabel htmlFor="q">Search calculators</FieldLabel>
          <Input
            id="q"
            name="q"
            type="search"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="search"
            value={q}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="Search calculators, tables, simulations…"
            className="min-h-12 rounded-full px-5"
          />
        </Field>
        <Button type="submit" size="lg" className="min-h-12">
          Search
        </Button>
      </form>
      {q.trim() && (
        <>
          <p className="text-sm text-muted-foreground" role="status">
            {results.length} {results.length === 1 ? "match" : "matches"}
          </p>
          <ul className="flex flex-col gap-2">
            {results.slice(0, 24).map((c) => (
              <li key={`${c.category}/${c.slug}`}>
                <Link
                  href={`/calculators/${c.category}/${c.slug}`}
                  className="text-sm text-primary underline-offset-2 hover:underline"
                >
                  {calculatorDisplayTitle(c)}
                </Link>
              </li>
            ))}
            {results.length === 0 && (
              <li>
                <Empty className="border border-dashed py-6">
                  <EmptyHeader>
                    <EmptyTitle>No matches</EmptyTitle>
                    <EmptyDescription>
                      Try a different keyword or browse categories above.
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </li>
            )}
          </ul>
        </>
      )}
    </search>
  );
}
