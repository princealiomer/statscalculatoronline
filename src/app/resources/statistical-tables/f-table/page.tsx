import type { Metadata } from "next";
import { fCriticalTable } from "@/lib/stats/tables";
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
  title: "F Table — Free Critical Values (α=0.05)",
  description:
    "Free F table with critical values at α = 0.05 for ANOVA and variance-ratio tests. Instant df lookup — no signup.",
  path: "/resources/statistical-tables/f-table",
  keywords: ["f table", "f score table", "f critical value", "anova table", "f distribution table"],
  brandMode: "none",
});

export default function FTablePage() {
  const rows = fCriticalTable(0.05);
  const df1s = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20];
  return (
    <TablePage title="F-Table (α = 0.05)" blurb="Upper critical values of the F distribution.">
      <Table className="min-w-[48rem]" regionLabel="F critical values">
        <TableCaption>Upper critical values of the F distribution at α = 0.05</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>df2 \ df1</TableHead>
            {df1s.map((d) => (
              <TableHead key={d}>{d}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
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
    </TablePage>
  );
}
