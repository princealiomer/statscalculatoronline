import type { Metadata } from "next";
import Link from "next/link";
import { zCriticalRows, zCumulativeTable } from "@/lib/stats/tables";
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
  title: "Z Table Online — Full Chart & Critical Values",
  description:
    "Full z table: area to the left of z from −3.49 to 3.49, plus one-tailed and two-tailed critical values. Includes how to read it. Free, no signup.",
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

function CumulativeTable({ sign, caption }: { sign: 1 | -1; caption: string }) {
  return (
    <Table className="min-w-[44rem]" regionLabel={caption}>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>z</TableHead>
          {Array.from({ length: 10 }, (_, h) => (
            <TableHead key={h}>0.0{h}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {zCumulativeTable(sign).map((r) => (
          <TableRow key={r.z}>
            <TableRowHeader className="font-mono">{r.z}</TableRowHeader>
            {r.values.map((v, h) => (
              <TableCell key={h} className="font-mono">
                {v.toFixed(4)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function ZTablePage() {
  const rows = zCriticalRows();
  return (
    <TablePage title="Z-Table"
      blurb="Area to the left of z under the standard normal curve, with common critical values."
      guide={[
        {
          title: "How to read the z table",
          text: (
            <>
              Find the first decimal of z in the left column and the second decimal along the top. The cell is the probability of a value at or below z. For z = 1.96, go to row 1.9 and column 0.06: the area is 0.9750.
            </>
          ),
        },
        {
          title: "Area to the right, and between two values",
          text: (
            <>
              For the area to the right of z, subtract the cell from 1: P(Z &gt; 1.96) = 1 − 0.9750 = 0.0250. For the area between two values, subtract the smaller area from the larger. Between −1.96 and 1.96 that is 0.9750 − 0.0250 = 0.95.
            </>
          ),
        },
        {
          title: "Need an exact value?",
          text: (
            <>
              Use the <Link className="text-primary underline underline-offset-4" href="/calculators/probability/normal-distribution-calculator">normal distribution calculator</Link>{" "}
              for any mean and SD, or the{" "}
              <Link className="text-primary underline underline-offset-4" href="/calculators/descriptive-statistics/z-score-calculator">z-score calculator</Link>{" "}
              to standardize your data first.
            </>
          ),
        },
      ]}
    >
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
      <div className="mt-8 flex flex-col gap-8">
        <CumulativeTable sign={1} caption="Positive z table: area to the left of z, P(Z ≤ z)" />
        <CumulativeTable sign={-1} caption="Negative z table: area to the left of z, P(Z ≤ z)" />
      </div>
    </TablePage>
  );
}
