import type { Metadata } from "next";
import { SectionHeading } from "@/components/sections/section-heading";
import { FavoriteToolsSection } from "@/components/tools/favorite-tools-section";
import { RecentTools } from "@/components/tools/recent-tools";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolsLibrary } from "@/components/tools/tools-library";
import { featuredTools } from "@/lib/tools/registry";

export const metadata: Metadata = {
  title: "Tools Library",
  description: "Browse fast text, developer, SEO, QR, and fun tools from MH Tools.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Tools Library | MH Tools",
    description: "Browse fast everyday tools without login."
  }
};

export default async function ToolsPage({
  searchParams
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Library"
        title="Explore the MH Tools library."
        description="Search, filter, and open quick utilities built for everyday work."
      />
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Featured tools</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.slice(0, 4).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
      <section className="mt-12">
        <ToolsLibrary initialSearch={resolved.search ?? ""} />
      </section>
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <RecentTools title="Recently opened" />
        <FavoriteToolsSection title="Your favorites" />
      </div>
    </div>
  );
}
