import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { ToolCard } from "@/components/tools/tool-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { absoluteUrl } from "@/lib/site-config";
import { getGuide, guides } from "@/lib/guides";
import { getToolsBySlugs } from "@/lib/tools/registry";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) {
    return {
      title: "Guide Not Found",
      description: "This MH Tools guide could not be found."
    };
  }

  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: { canonical: absoluteUrl(`/guides/${guide.slug}`) },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: absoluteUrl(`/guides/${guide.slug}`)
    },
    twitter: {
      card: "summary",
      title: guide.seoTitle,
      description: guide.seoDescription
    }
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const relatedTools = getToolsBySlugs(guide.relatedToolSlugs);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Button asChild variant="ghost" size="sm">
        <Link href="/guides">
          <ArrowLeft className="h-4 w-4" />
          All guides
        </Link>
      </Button>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="royale-panel rounded-[2rem] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{guide.category}</Badge>
            <Badge variant="outline">{guide.readingTime}</Badge>
          </div>
          <SectionHeading title={guide.title} description={guide.description} className="mt-5" />
          <div className="mt-8 grid gap-7 text-sm leading-7 text-muted-foreground">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-foreground">{section.heading}</h2>
                <div className="mt-3 grid gap-3">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        <aside className="grid gap-5 self-start">
          <div className="royale-panel rounded-3xl p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BookOpen className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-bold">Primary topic</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{guide.primaryKeyword}</p>
          </div>
          <div className="royale-panel rounded-3xl p-5">
            <h2 className="text-lg font-bold">Related tools</h2>
            <div className="mt-4 grid gap-3">
              {relatedTools.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/55 p-3 text-sm font-semibold hover:border-primary/40">
                  {tool.name}
                  <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {relatedTools.length ? (
        <section className="mt-10">
          <h2 className="text-2xl font-bold">Open the related tools</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.slice(0, 3).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
