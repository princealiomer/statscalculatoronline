import Link from "next/link";
import type { CalculatorDef } from "@/lib/calculators/types";
import { getCalculatorOutline } from "@/lib/calculators/explain";
import { Formula } from "@/components/calculator/Formula";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

function SectionNav({
  tool,
  hasFormulas,
  hasReferences,
}: {
  tool: string;
  hasFormulas: boolean;
  hasReferences: boolean;
}) {
  const items = [
    { href: "#what-is", label: "1. What is it?" },
    { href: "#why", label: "2. Why it matters" },
    { href: "#how-used", label: "3. How it’s used" },
    ...(hasFormulas ? [{ href: "#formula", label: "4. Formula" }] : []),
    { href: "#results-guide", label: "5. Results" },
    { href: "#workflow", label: "6. How to act" },
    { href: "#ui-tips", label: "UI tips" },
    { href: "#faq", label: "FAQ" },
    { href: "#benchmarks", label: "Contexts" },
    { href: "#integrations", label: "Related tools" },
    ...(hasReferences ? [{ href: "#references", label: "References" }] : []),
  ];
  return (
    <nav aria-label={`${tool} guide sections`} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Button
          key={item.href}
          size="sm"
          variant="outline"
          className="bg-card"
          render={<a href={item.href} />}
          nativeButton={false}
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );
}

export function CalculatorGuide({ calculator }: { calculator: CalculatorDef }) {
  const o = getCalculatorOutline(calculator);
  const tool = o.toolName;
  const hasFormulas = o.formula.formulas.length > 0;
  const hasReferences = (o.references?.length ?? 0) > 0;

  return (
    <section
      id="guide"
      className="mt-10 flex scroll-mt-24 flex-col gap-10 sm:mt-12 sm:gap-12"
      aria-labelledby="guide-heading"
    >
      <header className="flex flex-col gap-3">
        <Badge variant="secondary">{siteConfig.name} guide</Badge>
        <h2
          id="guide-heading"
          className="font-display text-2xl leading-tight text-foreground sm:text-3xl"
        >
          Understanding &amp; Using {tool}
        </h2>
        <p className="max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          What {tool} computes, when to use it, the formula, and how to read the result.
        </p>
        <SectionNav tool={tool} hasFormulas={hasFormulas} hasReferences={hasReferences} />
        <p className="text-xs text-muted-foreground">
          Reviewed by {siteConfig.editor} ·{" "}
          {o.reviewedAt ? `Content review ${o.reviewedAt}` : `Site update ${siteConfig.contentUpdated}`}
          {" · "}
          <Link href="/methodology" className="underline underline-offset-2 hover:text-foreground">
            Methodology
          </Link>
        </p>
      </header>

      <section id="what-is" className="flex scroll-mt-24 flex-col gap-4">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          1. What Is {tool}? (Definition &amp; Core Concept)
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Badge variant="outline">What it calculates</Badge>
              <CardDescription className="text-[15px] leading-relaxed text-foreground/80">
                {o.whatIs.definition}
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Badge variant="outline">What problem it solves</Badge>
              <CardDescription className="text-[15px] leading-relaxed text-foreground/80">
                {o.whatIs.problemSolved}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
        {o.whatIs.keyComponents.length > 0 ? (
          <div className="flex flex-col gap-2">
            <h4 className="text-sm font-semibold text-foreground">Key components</h4>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-muted-foreground">
              {o.whatIs.keyComponents.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section id="why" className="flex scroll-mt-24 flex-col gap-4">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          2. Why Use {tool}?
        </h3>
        <Card>
          <CardContent className="flex flex-col gap-3 pt-(--card-spacing) text-[15px] leading-relaxed text-muted-foreground">
            {o.why.value ? (
              <p>
                <span className="font-semibold text-foreground">Why it helps: </span>
                {o.why.value}
              </p>
            ) : null}
            {o.why.withoutIt ? (
              <p>
                <span className="font-semibold text-foreground">What goes wrong without it: </span>
                {o.why.withoutIt}
              </p>
            ) : null}
            <p>
              <span className="font-semibold text-foreground">When to use it: </span>
              {o.why.whenToRely}
            </p>
          </CardContent>
        </Card>
      </section>

      {(o.howUsed.roles.length > 0 || o.howUsed.scenario) && (
        <section id="how-used" className="flex scroll-mt-24 flex-col gap-4">
          <h3 className="font-display text-xl text-foreground sm:text-2xl">
            3. How Is {tool} Used? (Context &amp; Practical Applications)
          </h3>
          {o.howUsed.roles.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-3">
              {o.howUsed.roles.map((r) => (
                <Card key={r.role}>
                  <CardHeader>
                    <CardTitle className="text-sm">{r.role}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-4 text-xs leading-relaxed text-muted-foreground">
                      {r.uses.map((u) => (
                        <li key={u}>{u}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : null}
          {o.howUsed.scenario ? (
            <Alert>
              <AlertTitle>Real-world scenario</AlertTitle>
              <AlertDescription>{o.howUsed.scenario}</AlertDescription>
            </Alert>
          ) : null}
        </section>
      )}

      <section id="formula" className="flex scroll-mt-24 flex-col gap-4">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          {hasFormulas ? `4. Formula for ${tool}` : `4. Method for ${tool}`}
        </h3>
        <p className="text-sm text-muted-foreground">{o.formula.intro}</p>
        {hasFormulas ? (
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {o.formula.formulas.map((f) => (
              <li key={f.label + f.latex}>
                <Card className="min-w-0">
                  <CardHeader>
                    <Badge variant="secondary">{f.label}</Badge>
                  </CardHeader>
                  <CardContent>
                    <div
                      className="formula-scroll min-h-9 max-w-full overflow-x-auto"
                      tabIndex={0}
                      role="region"
                      aria-label={`${f.label} formula`}
                    >
                      <Formula latex={f.latex} />
                    </div>
                    {f.note ? <p className="mt-2 text-xs text-muted-foreground">{f.note}</p> : null}
                    <p className="sr-only">
                      {f.label}: {f.latex}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        ) : null}
        {hasFormulas ? (
          <div className="flex flex-col gap-2">
            <h4 className="text-sm font-semibold text-foreground">Variable breakdown</h4>
            <ul className="list-disc pl-5 text-sm text-muted-foreground">
              {o.formula.variableBreakdown.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {o.formula.sampleCalculation ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Worked example</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                {o.formula.sampleCalculation}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" render={<a href="#calculator" />} nativeButton={false}>
                Try this example in the calculator
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </section>

      <section id="results-guide" className="flex scroll-mt-24 flex-col gap-4">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          5. What Are the Results? (Interpreting Outputs &amp; Benchmarks)
        </h3>
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-foreground">Decoding the numbers</h4>
          <ul className="list-disc pl-5 text-sm text-muted-foreground">
            {o.results.decoding.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className={`grid gap-4 ${o.results.hiddenWins.length ? "md:grid-cols-2" : ""}`}>
          <Alert variant="destructive">
            <AlertTitle>Common patterns &amp; red flags</AlertTitle>
            <AlertDescription>
              <ul className="mt-2 list-disc pl-5">
                {o.results.redFlags.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
          {o.results.hiddenWins.length > 0 ? (
            <Alert>
              <AlertTitle>Hidden wins</AlertTitle>
              <AlertDescription>
                <ul className="mt-2 list-disc pl-5">
                  {o.results.hiddenWins.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          ) : null}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Impact assessment: </span>
          {o.results.impact}
        </p>
      </section>

      <section id="workflow" className="flex scroll-mt-24 flex-col gap-4">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          6. How to Use {tool}
        </h3>
        <ol className="grid gap-3 sm:grid-cols-2">
          {(
            [
              ["Prepare inputs", o.workflow.audit],
              ["Check the result", o.workflow.diagnose],
              ["Apply it", o.workflow.execute],
              ["Re-check if needed", o.workflow.measure],
            ] as const
          ).map(([label, text], i) => (
            <li key={label}>
              <Card>
                <CardHeader>
                  <Badge variant="secondary">
                    Step {i + 1} · {label}
                  </Badge>
                  <CardDescription className="text-sm leading-relaxed">{text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section id="ui-tips" className="flex scroll-mt-24 flex-col gap-3">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          Tips for using this page
        </h3>
        <p className="text-sm text-muted-foreground">
          Quick path through the {tool} calculator on {siteConfig.name}.
        </p>
        <ol className="list-decimal pl-5 text-sm text-muted-foreground">
          {o.uiTips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">
          <Button variant="link" className="h-auto px-0" render={<a href="#calculator" />} nativeButton={false}>
            ↑ Jump to the live {tool} calculator
          </Button>
          <Button
            variant="link"
            className="h-auto px-0"
            render={<Link href="/sitemap" />}
            nativeButton={false}
          >
            Browse all calculators in the HTML sitemap
          </Button>
        </div>
      </section>

      <section id="faq" className="flex scroll-mt-24 flex-col gap-3">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          Troubleshooting &amp; FAQ
        </h3>
        {/* Visible Q&A (not accordion-only) so crawlers and AI agents can extract answers from HTML */}
        <dl className="flex flex-col gap-3">
          {o.troubleshooting.map((item) => (
            <div
              key={item.q}
              className="rounded-md border bg-card px-3 py-3 sm:px-4"
            >
              <dt className="text-[15px] font-medium text-foreground">{item.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {o.benchmarks.length > 0 ? (
        <section id="benchmarks" className="flex scroll-mt-24 flex-col gap-3">
          <h3 className="font-display text-xl text-foreground sm:text-2xl">
            Practical contexts
          </h3>
          <p className="text-sm text-muted-foreground">
            How people typically use {tool} in different settings—starting guidance, not universal rules.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {o.benchmarks.map((b) => (
              <li key={b.segment}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">{b.segment}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{b.guidance}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="integrations" className="flex scroll-mt-24 flex-col gap-3">
        <h3 className="font-display text-xl text-foreground sm:text-2xl">
          Related tools
        </h3>
        <Separator />
        <ul className="list-disc pl-5 text-sm leading-relaxed text-muted-foreground">
          {o.integrations.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </section>

      {hasReferences ? (
        <section id="references" className="flex scroll-mt-24 flex-col gap-3">
          <h3 className="font-display text-xl text-foreground sm:text-2xl">
            References
          </h3>
          <ol className="list-decimal pl-5 text-sm leading-relaxed text-muted-foreground">
            {o.references!.map((r) => (
              <li key={r.title}>
                {r.url ? (
                  <a
                    href={r.url}
                    className="underline underline-offset-2 hover:text-foreground"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {r.title}
                  </a>
                ) : (
                  r.title
                )}
              </li>
            ))}
          </ol>
          <p className="text-xs text-muted-foreground">
            Author/editor: {siteConfig.editor}. Methods checked against open references and, where
            noted, scipy.stats. See the{" "}
            <Link href="/methodology" className="underline underline-offset-2 hover:text-foreground">
              methodology page
            </Link>
            .
          </p>
        </section>
      ) : (
        <p className="text-xs text-muted-foreground">
          Editor: {siteConfig.editor}.{" "}
          <Link href="/methodology" className="underline underline-offset-2 hover:text-foreground">
            How we verify calculators
          </Link>
          .
        </p>
      )}
    </section>
  );
}
