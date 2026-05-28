import type { Metadata } from "next";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeaturedToolsGrid } from "@/components/tools/featured-tools-grid";
import { ToolCollectionBrowser } from "@/components/tools/tool-collection-browser";
import { featuredTools, newTools, popularTools } from "@/lib/tools/registry";

export const metadata: Metadata = {
  title: "Popular Tools",
  description: "Browse popular, featured, and recently added tools from MH Tools.",
  alternates: { canonical: "/popular" }
};

export default function PopularPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Popular" title="Popular MH Tools." description="Quick utilities people are most likely to open first." />
      <div className="mt-8">
        <ToolCollectionBrowser tools={popularTools} emptyTitle="No popular tools matched" />
      </div>
      <div className="mt-12 grid gap-10">
        <FeaturedToolsGrid tools={featuredTools.slice(0, 6)} title="Featured tools" />
        <FeaturedToolsGrid tools={newTools.slice(0, 6)} title="Recently added" />
      </div>
    </div>
  );
}
