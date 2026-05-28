import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeaturedToolsGrid } from "@/components/tools/featured-tools-grid";
import { ToolCollectionBrowser } from "@/components/tools/tool-collection-browser";
import { Badge } from "@/components/ui/badge";
import { absoluteUrl } from "@/lib/site-config";
import {
  getCollectionFeaturedTools,
  getCollectionRelatedCategories,
  getCollectionTools,
  getToolCollection,
  toolCollections
} from "@/lib/tools/collections";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return toolCollections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getToolCollection(slug);

  if (!collection) {
    return {
      title: "Collection Not Found",
      description: "The requested MH Tools collection could not be found."
    };
  }

  return {
    title: collection.seoTitle,
    description: collection.seoDescription,
    alternates: { canonical: absoluteUrl(`/collections/${collection.slug}`) },
    openGraph: {
      title: collection.seoTitle,
      description: collection.seoDescription,
      url: absoluteUrl(`/collections/${collection.slug}`)
    },
    twitter: {
      card: "summary",
      title: collection.seoTitle,
      description: collection.seoDescription
    }
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = getToolCollection(slug);
  if (!collection) notFound();

  const tools = getCollectionTools(collection);
  const featuredTools = getCollectionFeaturedTools(collection);
  const relatedCategories = getCollectionRelatedCategories(collection);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="royale-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
        <Badge>Tool collection</Badge>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-normal sm:text-5xl">{collection.name}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{collection.longDescription}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge variant="secondary">{tools.length} tools</Badge>
          {collection.tags.slice(0, 6).map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </section>

      <div className="mt-12">
        <FeaturedToolsGrid
          tools={featuredTools}
          title={`Featured ${collection.name}`}
          description="A polished starting set from this collection."
        />
      </div>

      <section className="mt-12">
        <SectionHeading title={`Browse ${collection.name}`} description={collection.description} />
        <div className="mt-8">
          <ToolCollectionBrowser tools={tools} emptyTitle="No tools matched this collection search" />
        </div>
      </section>

      <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="royale-panel rounded-3xl p-6">
          <h2 className="text-2xl font-bold">About this collection</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{collection.longDescription}</p>
        </div>
        <div className="royale-panel rounded-3xl p-6">
          <h2 className="text-2xl font-bold">Quick FAQ</h2>
          <div className="mt-4 grid gap-4">
            {collection.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-bold">{faq.question}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedCategories.length ? (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Related categories</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="royale-panel flex items-center justify-between gap-4 rounded-3xl p-5 transition hover:-translate-y-1 hover:border-primary/40"
              >
                <span>
                  <span className="block font-bold">{category.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{category.description}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
