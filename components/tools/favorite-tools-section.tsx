"use client";

import { useMemo } from "react";
import { SectionHeading } from "@/components/sections/section-heading";
import { ToolCard } from "@/components/tools/tool-card";
import { getTool } from "@/lib/tools/registry";
import type { ToolDefinition } from "@/lib/tools/types";
import { useFavoriteTools } from "./tool-storage";

export function FavoriteToolsSection({ title = "Favorite tools" }: { title?: string }) {
  const { favorites } = useFavoriteTools();
  const favoriteTools = useMemo(
    () => favorites.map((slug) => getTool(slug)).filter((tool): tool is ToolDefinition => Boolean(tool)),
    [favorites]
  );

  if (!favoriteTools.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading title={title} description="Saved in this browser for quick access." />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {favoriteTools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
      </div>
    </section>
  );
}
