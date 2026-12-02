import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { TidbitsWidget } from "@/components/widgets/TidbitsWidget";
import { tidbitsForPath } from "@/lib/content/tidbits";
import { buildPageMetadata } from "@/lib/seo/meta";
import { ContentPage } from "@/components/ContentPage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: `About ${siteConfig.name}: free statistics calculators with formulas, steps, similar-tool widgets, and branded PDF exports.`,
  path: "/about",
});

export default function AboutPage() {
  const tips = tidbitsForPath("about", 3);

  return (
    <ContentPage
      title="About Stats Calculator Online"
      crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      description={<>{siteConfig.definitionAnswer}</>}
    >
      <Card>
        <CardContent className="flex flex-col gap-4 pt-(--card-spacing)">
          <p className="leading-relaxed text-muted-foreground">
            Every results page includes free exports: citation / write-up, LaTeX, CSV, Word/Docs, and
            Print/PDF. Everything runs in your browser—fast and private. Pricing is $0 for all tools;
            no account is required.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            This site is published as <strong className="text-foreground">Stats Calculator Online</strong>{" "}
            at {siteConfig.domain}. Editorial review is attributed to {siteConfig.editor}. Priority
            statistics pages cite open references. A short list of unfinished builders stays{" "}
            <strong className="text-foreground">noindex</strong> until they PASS—see{" "}
            <Link href="/methodology" className="underline underline-offset-2 hover:text-foreground">
              Methodology
            </Link>
            .
          </p>
          <p className="leading-relaxed text-muted-foreground">
            We aim for one definition and formula set per tool, a worked numeric example on priority
            pages, and short domain shells so neighboring calculators do not share 75%+ of their
            guide text. Contact{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-2">
              {siteConfig.contactEmail}
            </a>{" "}
            to report an accuracy issue.
          </p>
          <p className="text-xs text-muted-foreground">Last updated: {siteConfig.contentUpdated}</p>
          <Separator />
          <div className="flex flex-wrap gap-2">
            <Button render={<Link href="/calculators" />} nativeButton={false}>
              Browse all calculators
            </Button>
            <Button
              variant="outline"
              render={<Link href="/methodology" />}
              nativeButton={false}
            >
              Methodology
            </Button>
            <Button
              variant="outline"
              render={<Link href="/resources/statistical-tables" />}
              nativeButton={false}
            >
              Statistical tables
            </Button>
            <Button variant="outline" render={<Link href="/llms.txt" />} nativeButton={false}>
              llms.txt for AI systems
            </Button>
            <Button variant="outline" render={<Link href="/llms-full.txt" />} nativeButton={false}>
              Full AI catalog
            </Button>
          </div>
        </CardContent>
      </Card>
      <TidbitsWidget items={tips} title="Tidbits from Stats Calculator Online" />
    </ContentPage>
  );
}
