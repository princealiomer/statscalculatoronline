import type { Metadata } from "next";
import { zCriticalRows } from "@/lib/stats/tables";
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
  title: "Z Table Online — Free Critical Values",
  description:
    "Free z table online with one-tailed and two-tailed standard normal critical values for common α levels. Instant lookup — no signup.",
  path: "/resources/statistical-tables/z-table",
  keywords: [
    "z table calculator",
    "z table",
    "z-table",
    "z table online",
    "z table -1",
    "standard normal table",
    "normal cdf",
    "critical value",
  ],
  brandMode: "none",
});

export default function ZTablePage() {
  const rows = zCriticalRows();
  return (
    <TablePage title="Z-Table" blurb="Critical values from the standard normal distribution.">
      <Table regionLabel="Z critical values">
        <TableCaption>Critical values from the standard normal distribution</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>α</TableHead>
            <TableHead>One-tailed z</TableHead>
            <TableHead>Two-tailed z</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.alpha}>
              <TableRowHeader className="font-mono">{r.alpha}</TableRowHeader>
              <TableCell className="font-mono">{r.oneTail.toFixed(4)}</TableCell>
              <TableCell className="font-mono">{r.twoTail.toFixed(4)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePage>
  );
}
