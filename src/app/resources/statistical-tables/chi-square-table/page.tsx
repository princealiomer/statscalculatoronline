import type { Metadata } from "next";
import Link from "next/link";
import { CHI_ALPHAS, chiCriticalTable } from "@/lib/stats/tables";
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
  title: "Chi-Square Table Calculator — Free Online",
  description:
    "Free chi-square table calculator — χ² critical values by degrees of freedom for common α levels. Instant lookup, no signup.",
  path: "/resources/statistical-tables/chi-square-table",
  keywords: [
    "chi-square table calculator",
    "chi square table calculator",
    "chi square table",
    "chi-square critical value",
  ],
  brandMode: "none",
});

export default function ChiTablePage() {
  const rows = chiCriticalTable();
  return (
    <TablePage title="Chi-Square Table"
      blurb="Right-tail critical values of the χ² distribution for df 1 to 100."
      guide={[
        {
          title: "How to read the chi-square table",
          text: (
            <>
              Each column heading is the area to the right of the value. Find your degrees of freedom in the left column and your α along the top. With df = 5 and α = 0.05, the critical value is 11.070. Reject the null hypothesis when χ² is larger.
            </>
          ),
        },
        {
          title: "Which degrees of freedom?",
          text: (
            <>
              A goodness-of-fit test uses the number of categories minus 1. A test of independence uses (rows − 1) × (columns − 1), so a 2×3 table has 2 degrees of freedom.
            </>
          ),
        },
        {
          title: "Run the whole test",
          text: (
            <>
              The <Link className="text-primary underline underline-offset-4" href="/calculators/hypothesis-testing/chi-square-test-of-independence-calculator">chi-square test of independence calculator</Link>{" "}
              gives χ², df and the exact p-value from your counts.
            </>
          ),
        },
      ]}
    >
      <Table className="min-w-[48rem]" regionLabel="Chi-square critical values">
        <TableCaption>Critical values of the chi-square distribution</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>df</TableHead>
            {CHI_ALPHAS.map((a) => (
              <TableHead key={a}>α={a}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.df}>
              <TableRowHeader className="font-mono">{r.df}</TableRowHeader>
              {r.values.map((v, i) => (
                <TableCell key={i} className="font-mono">
                  {v.toFixed(2)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePage>
  );
}
