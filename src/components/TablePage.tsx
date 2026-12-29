import { ContentPage } from "@/components/ContentPage";
import { Card, CardContent } from "@/components/ui/card";

export function TablePage({
  title,
  blurb,
  children,
  guide,
}: {
  title: string;
  blurb: string;
  children: React.ReactNode;
  /** How to read the table: short titled paragraphs shown below it. */
  guide?: { title: string; text: React.ReactNode }[];
}) {
  return (
    <ContentPage
      eyebrow="Resources"
      title={title}
      description={blurb}
      crumbs={[
        { href: "/", label: "Home" },
        { href: "/resources", label: "Resources" },
        { href: "/resources/statistical-tables", label: "Tables" },
        { label: title },
      ]}
      wide
    >
      <Card>
        <CardContent className="pt-(--card-spacing)">{children}</CardContent>
      </Card>
      {guide?.map((g) => (
        <section key={g.title} className="flex flex-col gap-2">
          <h2 className="font-heading text-xl">{g.title}</h2>
          <p className="max-w-prose text-muted-foreground">{g.text}</p>
        </section>
      ))}
    </ContentPage>
  );
}
