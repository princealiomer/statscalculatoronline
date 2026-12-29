import type { Metadata } from "next";
import Link from "next/link";
import { F_DF1, fCriticalTable } from "@/lib/stats/tables";
import { TablePage } from "@/components/TablePage";
import { buildPageMetadata } from "@/lib/seo/meta";
import {
  Table,
  TableBody,
  TableCell,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
  TableRowHeader,
} from "@/components/ui/table";

export const metadata: Metadata = buildPageMetadata({
  title: "F Table — Free Critical Values (0.05, 0.01)",
  description:
    "Free F table with critical values at α = 0.05 and 0.01 for ANOVA and variance-ratio tests. Instant df lookup — no signup.",
  path: "/resources/statistical-tables/f-table",
  keywords: ["f table", "f score table", "f critical value", "anova table", "f distribution table"],
  brandMode: "none",
});

function FTable({ alpha }: { alpha: number }) {
  return (
    <Table className="min-w-[56rem]" regionLabel={`F critical values, α = ${alpha}`}>
      <TableCaption>Upper critical values of the F distribution at α = {alpha}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>df2 \ df1</TableHead>
          {F_DF1.map((d) => (
            <TableHead key={d}>{d}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {fCriticalTable(alpha).map((r) => (
          <TableRow key={r.df2}>
            <TableRowHeader className="font-mono">{r.df2}</TableRowHeader>
            {r.values.map((v, i) => (
              <TableCell key={i} className="font-mono">
                {v.toFixed(2)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function FTablePage() {
  return (
    <TablePage title="F-Table (α = 0.05 and 0.01)"
      blurb="Upper critical values of the F distribution at the 5% and 1% levels."
      guide={[
        {
          title: "How to read the F table",
          text: (
            <>
              The numerator degrees of freedom (df1) run along the top and the denominator degrees of freedom (df2) run down the side. With df1 = 3, df2 = 20 and α = 0.05, the critical value is 3.10. Reject the null hypothesis when F is larger.
            </>
          ),
        },
        {
          title: "Which degrees of freedom in ANOVA?",
          text: (
            <>
              For one-way ANOVA with k groups and N observations in total, df1 = k − 1 and df2 = N − k.
            </>
          ),
        },
        {
          title: "Run the whole test",
          text: (
            <>
              The <Link className="text-primary underline underline-offset-4" href="/calculators/hypothesis-testing/one-way-anova-calculator">one-way ANOVA calculator</Link>{" "}
              gives F, both df and the exact p-value from your data.
            </>
          ),
        },
      ]}
    >
      <div className="flex flex-col gap-8">
        <FTable alpha={0.05} />
        <FTable alpha={0.01} />
      </div>
    </TablePage>
  );
}
