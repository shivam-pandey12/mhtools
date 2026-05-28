import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { CategoryTools } from "@/components/tools/category-tools";
import { FeaturedToolsGrid } from "@/components/tools/featured-tools-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, getCategory } from "@/lib/tools/categories";
import { getFeaturedToolsByCategory, getToolsByCategory, getToolsBySlugs } from "@/lib/tools/registry";
import { absoluteUrl } from "@/lib/site-config";
import type { ToolCategory } from "@/lib/tools/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      description: "The requested MH Tools category could not be found."
    };
  }

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical: absoluteUrl(`/categories/${category.slug}`) },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: absoluteUrl(`/categories/${category.slug}`)
    },
    twitter: {
      card: "summary",
      title: category.seoTitle,
      description: category.seoDescription
    }
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const categoryTools = getToolsByCategory(category.slug);
  const featuredTools = getToolsBySlugs(category.featuredToolSlugs);
  const fallbackFeaturedTools = featuredTools.length ? featuredTools : getFeaturedToolsByCategory(category.slug);
  const relatedCategories = category.relatedCategorySlugs
    .map((relatedSlug) => getCategory(relatedSlug))
    .filter((item): item is ToolCategory => Boolean(item));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="royale-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
        <Badge>{category.isUpcoming ? "Upcoming category" : "Tool category"}</Badge>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-normal sm:text-5xl">{category.name}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{category.longDescription}</p>
        <p className="mt-5 text-sm font-semibold text-primary">
          {categoryTools.length} {categoryTools.length === 1 ? "tool" : "tools"} available
        </p>
        {category.isUpcoming ? (
          <div className="mt-6 flex max-w-2xl gap-3 rounded-3xl border border-primary/25 bg-primary/10 p-4">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-6 text-muted-foreground">
              This category is intentionally locked for a future expansion so the site can stay fast and focused while
              the foundation is prepared for new clusters.
            </p>
          </div>
        ) : null}
      </section>

      {category.slug === "image-tools" ? (
        <section className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="royale-panel flex gap-3 rounded-3xl p-5">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <div>
              <h2 className="font-bold">Private by design</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Images are processed in your browser where possible. MH Tools does not upload or permanently store your
                image files for these tools.
              </p>
            </div>
          </div>
          <div className="royale-panel rounded-3xl p-5">
            <h2 className="font-bold">Image tools FAQ</h2>
            <div className="mt-3 grid gap-3 text-sm leading-6 text-muted-foreground">
              <p><strong className="text-foreground">Are images uploaded?</strong> No. The current image tools use browser APIs and canvas locally.</p>
              <p><strong className="text-foreground">Which formats work?</strong> JPG, PNG, and WebP work when your browser supports decoding and exporting them.</p>
              <p><strong className="text-foreground">Can I use these on mobile?</strong> Yes, but very large images may be slower on older phones.</p>
            </div>
          </div>
        </section>
      ) : null}

      <div className="mt-12">
        <FeaturedToolsGrid
          tools={fallbackFeaturedTools}
          title={`Featured ${category.name}`}
          description="Fast, polished utilities from this category."
        />
      </div>

      <section className="mt-12">
        <SectionHeading
          title={category.isUpcoming ? "Tools are coming soon." : `Tools in ${category.name}`}
          description={
            category.isUpcoming
              ? "This area is ready in the routing and category system, but heavier tools are saved for a future expansion."
              : "Search within this category and open any live utility."
          }
        />
        <div className="mt-8">
          {categoryTools.length ? (
            <CategoryTools tools={categoryTools} />
          ) : (
            <div className="royale-panel rounded-3xl p-8 text-center">
              <p className="text-lg font-bold">No live tools in this category yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">The page structure is ready for future releases.</p>
              <Button asChild className="mt-5">
                <Link href="/tools">Browse live tools</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Related categories</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {relatedCategories.map((related) => (
            <Link
              key={related.slug}
              href={`/categories/${related.slug}`}
              className="royale-panel flex items-center justify-between gap-4 rounded-3xl p-5 transition hover:-translate-y-1 hover:border-primary/40"
            >
              <span>
                <span className="block font-bold">{related.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{related.description}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
