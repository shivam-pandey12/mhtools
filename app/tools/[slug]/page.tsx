import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Flag, Lightbulb } from "lucide-react";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { ToolJsonLd } from "@/components/seo/json-ld";
import { TipsBlock, UseCasesBlock, WhatItDoesBlock } from "@/components/tools/content-blocks";
import { FAQBlock } from "@/components/tools/faq-block";
import { HowToUseBlock } from "@/components/tools/how-to-use-block";
import { PopularToolsStrip } from "@/components/tools/popular-tools-strip";
import { RecentTools } from "@/components/tools/recent-tools";
import { RecentToolTracker } from "@/components/tools/recent-tool-tracker";
import { RelatedTools } from "@/components/tools/related-tools";
import { ToolRenderer } from "@/components/tools/tool-renderer";
import { ToolShell } from "@/components/tools/tool-shell";
import { getRelatedTools, getSameCategoryTools, getTool, tools } from "@/lib/tools/registry";
import { absoluteUrl } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
      description: "The requested MH Tools utility could not be found."
    };
  }

  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    alternates: { canonical: absoluteUrl(`/tools/${tool.slug}`) },
    openGraph: {
      title: tool.ogTitle ?? tool.seoTitle,
      description: tool.ogDescription ?? tool.seoDescription,
      url: absoluteUrl(`/tools/${tool.slug}`),
      images: tool.ogImage ? [tool.ogImage] : undefined,
      type: "article"
    },
    twitter: {
      card: "summary",
      title: tool.ogTitle ?? tool.seoTitle,
      description: tool.ogDescription ?? tool.seoDescription
    },
    keywords: [...tool.keywords, ...tool.tags]
  };
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) notFound();

  const related = getRelatedTools(tool);
  const sameCategory = getSameCategoryTools(tool);
  const isFileTool = tool.inputType === "image" || tool.inputType === "file" || tool.categorySlug === "image-tools";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ToolJsonLd tool={tool} />
      <RecentToolTracker slug={tool.slug} />
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/tools" className="hover:text-foreground">Tools</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/categories/${tool.categorySlug}`} className="hover:text-foreground">{tool.category}</Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div>
          <ToolShell
            tool={tool}
            fileHelperText={
              isFileTool
                ? "For best performance, use supported browser file types and keep large image work to one file at a time."
                : undefined
            }
          >
            <ToolRenderer componentKey={tool.componentKey} />
          </ToolShell>
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <TrackedButtonLink
              href={`/contact?tool=${tool.slug}&type=bug`}
              eventName="feedback_click"
              eventParams={{ source: "tool_page", type: "bug_report", slug: tool.slug }}
              variant="ghost"
              size="sm"
            >
                <Flag className="h-4 w-4" />
                Report a problem
            </TrackedButtonLink>
            <TrackedButtonLink
              href={`/request-tool?tool=${tool.slug}`}
              eventName="feedback_click"
              eventParams={{ source: "tool_page", type: "improvement_request", slug: tool.slug }}
              variant="ghost"
              size="sm"
            >
              <Lightbulb className="h-4 w-4" />
              Request improvement
            </TrackedButtonLink>
          </div>

          <div className="mt-10 grid gap-6">
            <section className="royale-panel rounded-3xl p-6">
              <h2 className="text-xl font-bold">About this tool</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {tool.name} is part of the {tool.category} collection in MH Tools. It is designed for fast, no-login
                use and works well for quick browser-based tasks.
              </p>
            </section>
            <WhatItDoesBlock tool={tool} />
            <HowToUseBlock steps={tool.howToUse} />
            <UseCasesBlock tool={tool} />
            <TipsBlock tool={tool} />
            <FAQBlock faqs={tool.faqs} />
            <RelatedTools tools={related} />
            <RelatedTools tools={sameCategory} title={`More from ${tool.category}`} />
            <div className="-mx-4 sm:-mx-6 lg:-mx-8">
              <RecentTools title="Recently used tools" />
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <PopularToolsStrip />
          </div>
        </div>
      </div>
    </div>
  );
}
