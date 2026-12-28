import type { Metadata } from "next";
import { chiCriticalTable } from "@/lib/stats/tables";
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
  const alphas = [0.995, 0.99, 0.975, 0.95, 0.9, 0.1, 0.05, 0.025, 0.01];
  return (
    <TablePage title="Chi-Square Table" blurb="Critical values of the χ² distribution.">
      <Table className="min-w-[48rem]" regionLabel="Chi-square critical values">
        <TableCaption>Critical values of the chi-square distribution</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>df</TableHead>
            {alphas.map((a) => (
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
