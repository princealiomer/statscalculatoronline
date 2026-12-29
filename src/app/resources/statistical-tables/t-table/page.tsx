import type { Metadata } from "next";
import Link from "next/link";
import { T_ALPHAS, tCriticalTable } from "@/lib/stats/tables";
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
  title: "t-Table Calculator",
  description:
    "Free t table calculator — Student’s t critical values by df for one- and two-tailed tests. Instant reference.",
  path: "/resources/statistical-tables/t-table",
  keywords: [
    "t table calculator",
    "t tabel",
    "two-tailed t test table",
    "two tailed t table",
    "t test value table",
    "student t",
    "critical value",
  ],
});

export default function TTablePage() {
  const rows = tCriticalTable();
  return (
    <TablePage title="t-Table"
      blurb="Critical values of Student’s t distribution for one-tailed and two-tailed tests."
      guide={[
        {
          title: "How to read the t table",
          text: (
            <>
              Pick the column for your significance level, using the one-tail or two-tail label, then the row for your degrees of freedom. With df = 10 and a two-tailed α of 0.05, the critical value is 2.228. Reject the null hypothesis when |t| is larger.
            </>
          ),
        },
        {
          title: "Which degrees of freedom?",
          text: (
            <>
              One-sample and paired tests use n − 1. A two-sample test with equal variances uses n₁ + n₂ − 2. If your df is not listed, use the next smaller row, which is the cautious choice. The last row equals the z values.
            </>
          ),
        },
        {
          title: "Skip the lookup",
          text: (
            <>
              The <Link className="text-primary underline underline-offset-4" href="/calculators/hypothesis-testing/critical-value-calculator">critical value calculator</Link>{" "}
              works for any df and α, and the{" "}
              <Link className="text-primary underline underline-offset-4" href="/calculators/hypothesis-testing/two-sample-t-test-calculator">two-sample t-test calculator</Link>{" "}
              gives the exact p-value.
            </>
          ),
        },
      ]}
    >
      <Table className="min-w-[40rem]" regionLabel="t critical values">
        <TableCaption>Upper-tail critical values of Student’s t distribution</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>df</TableHead>
            {T_ALPHAS.map((a) => (
              <TableHead key={a}>
                {a} one-tail
                <br />
                {2 * a} two-tail
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.df}>
              <TableRowHeader className="font-mono">{r.df}</TableRowHeader>
              {r.values.map((v, i) => (
                <TableCell key={i} className="font-mono">
                  {v.toFixed(3)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePage>
  );
}
