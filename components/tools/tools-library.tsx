"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/tools/empty-state";
import { MobileFilterSheet } from "@/components/tools/mobile-filter-sheet";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolFilters, type ToolFilterState } from "@/components/tools/tool-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/analytics";
import { getToolSearchText, sortTools, tools } from "@/lib/tools/registry";
import { useFavoriteTools } from "./tool-storage";

const initialFilters: ToolFilterState = {
  category: "all",
  difficulty: "All",
  featuredOnly: false,
  popularOnly: false,
  newOnly: false,
  favoritesOnly: false,
  sort: "popular",
  tag: "all",
  toolType: "all"
};

function matchesToolType(tool: (typeof tools)[number], type: string) {
  if (type === "all") return true;
  if (type === "text") return tool.categorySlug === "text-tools" || tool.inputType === "text";
  if (type === "image") return tool.categorySlug === "image-tools" || tool.inputType === "image";
  if (type === "fun") return tool.categorySlug === "fun-tools";
  if (type === "utility") return tool.categorySlug === "utility-tools" || tool.tags.includes("utility");
  return tool.inputType === type || tool.tags.includes(type);
}

export function ToolsLibrary({ initialSearch = "" }: { initialSearch?: string }) {
  const [search, setSearch] = useState(initialSearch);
  const [filters, setFilters] = useState(initialFilters);
  const { favorites, favoriteSet } = useFavoriteTools();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matches = tools.filter((tool) => {
      return (
        (!q || getToolSearchText(tool).includes(q)) &&
        (filters.category === "all" || tool.categorySlug === filters.category) &&
        (filters.difficulty === "All" || tool.difficulty === filters.difficulty) &&
        (!filters.featuredOnly || tool.isFeatured) &&
        (!filters.popularOnly || tool.isPopular) &&
        (!filters.newOnly || tool.isNew) &&
        (!filters.favoritesOnly || favoriteSet.has(tool.slug)) &&
        (filters.tag === "all" || tool.tags.includes(filters.tag)) &&
        matchesToolType(tool, filters.toolType)
      );
    });
    return sortTools(matches, filters.sort);
  }, [favoriteSet, filters, search]);

  function clearFilters() {
    setSearch("");
    setFilters(initialFilters);
  }

  const renderFilterControls = () => <ToolFilters value={filters} onChange={setFilters} hasFavorites={favorites.length > 0} />;

  return (
    <div className="space-y-8">
      <div className="royale-panel rounded-3xl p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search the tools library"
            value={search}
            onChange={(event) => {
              const next = event.target.value;
              setSearch(next);
              if (next.trim().length === 3) trackEvent("search_used", { source: "tools_page", query_length: 3 });
            }}
            placeholder="Search by name, category, keyword, or description..."
            className="pl-12"
          />
        </div>
        <div className="mt-4 hidden lg:block">{renderFilterControls()}</div>
        <div className="mt-4">
          <MobileFilterSheet>{renderFilterControls()}</MobileFilterSheet>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-muted-foreground">{filtered.length} tools found</p>
        <Button type="button" variant="ghost" size="sm" onClick={clearFilters}>
          Clear filters
        </Button>
      </div>

      {filtered.length ? (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="space-y-4">
          <EmptyState
            title="No tool matched"
            description="Try a shorter search, clear one filter, or browse the featured tools while the library grows."
          />
          <div className="text-center">
            <Button type="button" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
