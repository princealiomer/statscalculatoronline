import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/meta";
import { ContentPage } from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildPageMetadata({
  title: "Methodology",
  description: `How ${siteConfig.name} verifies calculator formulas and results against open references and scipy.stats.`,
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <ContentPage
      title="Methodology & accuracy"
      crumbs={[{ href: "/", label: "Home" }, { label: "Methodology" }]}
      description={
        <>
          How we write tool pages, which engines are indexed, and how numeric results are checked.
          Editor: {siteConfig.editor}. Last updated: {siteConfig.contentUpdated}.
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">What we verify</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              Closed-form calculators are checked against textbook identities and, where practical,{" "}
              <code className="text-foreground">scipy.stats</code> or hand calculation on fixed
              sample inputs. Reference tables (z, t, χ², F) are compared cell-by-cell to scipy
              quantiles.
            </p>
            <p>
              Each tool page should state <strong className="text-foreground">its own</strong>{" "}
              definition and formula. Shared domain boilerplate is kept short so neighboring tools
              do not inherit another method’s text.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Indexing policy for failing tools</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              If QA shows the runner does not match the page title (for example a two-way ANOVA that
              still returns one-way F, or a chart URL that only draws a bar preview), the page stays
              available for users but is{" "}
              <strong className="text-foreground">noindex</strong> and omitted from the XML sitemap
              until it PASSes. Copy on those pages should describe the current behavior honestly.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Content standards</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
            <ul className="list-disc pl-5">
              <li>Definition unique to the tool (60–100 words) with a clear alternative link.</li>
              <li>Formula cards in static HTML when a closed form exists.</li>
              <li>Worked example with real numbers matching the engine output when verified.</li>
              <li>Three visible FAQ answers that apply only to that tool when a slug guide exists.</li>
              <li>References on priority statistics pages; author/editor line on every guide.</li>
            </ul>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-2">
          <Button render={<Link href="/about" />} nativeButton={false}>
            About
          </Button>
          <Button variant="outline" render={<Link href="/contact" />} nativeButton={false}>
            Contact
          </Button>
          <Button variant="outline" render={<Link href="/calculators" />} nativeButton={false}>
            Calculators
          </Button>
        </div>
      </div>
    </ContentPage>
  );
}
