import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { CategoryCard } from "@/components/tools/category-card";
import { ToolCollectionBrowser } from "@/components/tools/tool-collection-browser";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/tools/categories";
import { newTools } from "@/lib/tools/registry";

export const metadata: Metadata = {
  title: "New Tools",
  description: "Browse recently added tools and growing MH Tools categories.",
  alternates: { canonical: "/new" }
};

export default function NewToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="New" title="Recently added tools." description="The latest lightweight utilities added to the MH Tools library." />
      <div className="mt-8">
        <ToolCollectionBrowser tools={newTools} emptyTitle="No new tools matched" />
      </div>
      <section className="mt-12">
        <SectionHeading title="Growing categories" description="The library grows in focused clusters so it stays easy to browse." />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
        </div>
      </section>
      <div className="mt-10 text-center">
        <Button asChild>
          <Link href="/tools">Explore all tools <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
    </div>
  );
}
