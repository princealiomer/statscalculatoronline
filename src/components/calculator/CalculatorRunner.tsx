"use client";

import { useId, useState, useTransition } from "react";
import dynamic from "next/dynamic";
import type { CalculatorDef } from "@/lib/calculators/types";
import type { FieldDef } from "@/lib/calculators/fields";
import { isNumberList, visibleFields } from "@/lib/calculators/fieldHelpers";
import { sampleValuesFor } from "@/lib/calculators/sampleInputs";
import type { CalcResult } from "@/lib/stats/format";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";

const ResultsReport = dynamic(
  () => import("@/components/calculator/ResultsReport").then((m) => m.ResultsReport),
  { ssr: false, loading: () => null },
);

const ChartPreview = dynamic(
  () => import("@/components/calculator/ChartPreview").then((m) => m.ChartPreview),
  { ssr: false, loading: () => null },
);

function initialValues(fields: FieldDef[]) {
  const init: Record<string, string> = {};
  for (const f of fields) if (f.defaultValue != null) init[f.name] = f.defaultValue;
  return init;
}

export function CalculatorRunner({
  calculator,
  fields,
}: {
  calculator: CalculatorDef;
  fields: FieldDef[];
}) {
  const formId = useId();
  const [values, setValues] = useState<Record<string, string>>(() => initialValues(fields));
  const [result, setResult] = useState<CalcResult | null>(null);
  // Inputs as they were when the result was computed, so the report never mixes old and new.
  const [ran, setRan] = useState<{ values: Record<string, string>; fields: FieldDef[] } | null>(null);
  const [pending, startTransition] = useTransition();
  const shown = visibleFields(fields, values);
  const hasPaste = shown.some((f) => f.type === "textarea");

  async function onRun(e: React.FormEvent) {
    e.preventDefault();
    const { runCalculator } = await import("@/lib/calculators/runCalculator");
    const next = runCalculator(calculator.engine, values);
    startTransition(() => {
      setResult(next);
      setRan({
        fields: shown,
        values: Object.fromEntries(shown.map((f) => [f.name, values[f.name] ?? ""])),
      });
    });
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("results")?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  }

  function onClear() {
    setValues(initialValues(fields));
    setResult(null);
  }

  function onLoadSample() {
    setValues((prev) => sampleValuesFor(calculator.engine, fields, prev));
    setResult(null);
  }

  return (
    <div className="grid items-start gap-5 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <CardHeader className="border-b">
          <CardTitle id={`${formId}-title`} className="font-display text-lg sm:text-xl">
            Calculator
          </CardTitle>
          <CardDescription>
            {fields.length === 0
              ? "Press Calculate to see the guide."
              : shown.some(isNumberList)
                ? "Separate numbers with commas, spaces, or new lines. Pasting from a spreadsheet works."
                : hasPaste
                  ? "Put one row per line. Pasting from a spreadsheet works."
                  : "Enter your values, then press Calculate."}
            {fields.some((f) => f.name === "sampleType")
              ? " Choose Sample if your data is part of a larger group."
              : ""}
          </CardDescription>
          <CardAction>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onLoadSample}>
                Sample data
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={onClear}>
                Clear
              </Button>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={onRun}
            className="flex flex-col gap-4 pt-1"
            aria-labelledby={`${formId}-title`}
            autoComplete="off"
          >
            {fields.length === 0 ? (
              <Empty className="border border-dashed py-8">
                <EmptyHeader>
                  <EmptyTitle>No inputs required</EmptyTitle>
                  <EmptyDescription>Run the calculator to see guidance.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <FieldGroup>
                {shown.map((f) => {
                  const id = `${formId}-${f.name}`;
                  return (
                    <Field key={f.name}>
                      <FieldLabel htmlFor={id}>{f.label}</FieldLabel>
                      {f.type === "textarea" ? (
                        <Textarea
                          id={id}
                          name={f.name}
                          className="min-h-28 font-mono"
                          placeholder={f.placeholder}
                          value={values[f.name] ?? ""}
                          onChange={(e) =>
                            setValues((v) => ({ ...v, [f.name]: e.target.value }))
                          }
                        />
                      ) : f.type === "select" ? (
                        <NativeSelect
                          id={id}
                          name={f.name}
                          className="w-full"
                          value={values[f.name] ?? f.defaultValue ?? ""}
                          onChange={(e) =>
                            setValues((v) => ({ ...v, [f.name]: e.target.value }))
                          }
                        >
                          {f.options?.map((o) => (
                            <NativeSelectOption key={o.value} value={o.value}>
                              {o.label}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      ) : (
                        <Input
                          id={id}
                          name={f.name}
                          type="text"
                          inputMode={f.type === "number" ? "decimal" : "text"}
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="done"
                          className="min-h-12"
                          placeholder={f.placeholder}
                          value={values[f.name] ?? ""}
                          onChange={(e) =>
                            setValues((v) => ({ ...v, [f.name]: e.target.value }))
                          }
                        />
                      )}
                    </Field>
                  );
                })}
              </FieldGroup>
            )}
            <div className="sticky bottom-3 z-10 -mx-1 bg-gradient-to-t from-card via-card/90 to-transparent pt-3 sm:static sm:mx-0 sm:bg-none sm:pt-0">
              <Button
                type="submit"
                size="lg"
                className="min-h-12 w-full sm:w-auto"
                disabled={pending}
                aria-disabled={pending}
              >
                {pending ? <Spinner data-icon="inline-start" /> : null}
                {pending ? "Calculating…" : "Calculate"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div id="results" className="flex scroll-mt-24 flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg sm:text-xl">Results</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="sr-only" role="status">
              {result?.error
                ? `Could not calculate: ${result.error}`
                : result
                  ? `Results ready: ${result.fields.map((f) => `${f.label} ${f.value}`).join(". ")}`
                  : ""}
            </p>
            {!result && (
              <Empty className="py-6">
                <EmptyHeader>
                  <EmptyTitle>Your results will appear here</EmptyTitle>
                  <EmptyDescription>
                    Enter your values and press Calculate, or try the sample data.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
            {result?.error && (
              <Alert variant="destructive">
                <AlertTitle>Could not calculate</AlertTitle>
                <AlertDescription>{result.error}</AlertDescription>
              </Alert>
            )}
            {result?.notice && (
              <Alert className="mb-3">
                <AlertTitle>Check your input</AlertTitle>
                <AlertDescription>{result.notice}</AlertDescription>
              </Alert>
            )}
            {result && !result.error && (
              <dl className="flex flex-col gap-1">
                {result.fields.map((f, i) => (
                  <div
                    key={`${i}-${f.label}`}
                    className="flex flex-col gap-1 border-b border-border py-2.5 text-sm last:border-b-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 text-muted-foreground">{f.label}</dt>
                    <dd className="break-all font-mono font-medium text-foreground sm:max-w-[60%] sm:text-right">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {result?.apa && (
              <Alert className="mt-4">
                <AlertTitle>APA-style</AlertTitle>
                <AlertDescription>{result.apa}</AlertDescription>
              </Alert>
            )}
            {result && !result.error && (
              <p className="mt-4 text-sm text-muted-foreground">
                Need a complete write-up?{" "}
                <a href="#exports" className="font-semibold text-primary hover:underline">
                  Download a branded PDF
                </a>{" "}
                with inputs, formulas, worked steps, and final results.
              </p>
            )}
          </CardContent>
        </Card>

        {calculator.engine.startsWith("chart-") && ran && (
          <ChartPreview engine={calculator.engine} values={ran.values} result={result} />
        )}

        {result && !result.error && result.steps.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">Step-by-step (show work)</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col gap-3">
                {result.steps.map((s, i) => (
                  <li key={`${i}-${s.title}`} className="flex flex-col gap-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{i + 1}</Badge>
                      <p className="font-medium text-foreground">{s.title}</p>
                    </div>
                    <p className="text-muted-foreground">{s.detail}</p>
                    {i < result.steps.length - 1 ? <Separator className="mt-2" /> : null}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        )}

        {result && !result.error && ran && (
          <ResultsReport calculator={calculator} result={result} values={ran.values} fields={ran.fields} />
        )}
      </div>
    </div>
  );
}
