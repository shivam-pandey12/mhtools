"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ToolCard } from "@/components/tools/tool-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories } from "@/lib/tools/categories";
import { getToolSearchText, sortTools } from "@/lib/tools/registry";
import type { ToolDefinition } from "@/lib/tools/types";
import { EmptyState } from "./empty-state";

export function ToolCollectionBrowser({ tools, emptyTitle }: { tools: ToolDefinition[]; emptyTitle: string }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const liveCategories = categories.filter((item) => !item.isUpcoming);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortTools(
      tools.filter((tool) => (!q || getToolSearchText(tool).includes(q)) && (category === "all" || tool.categorySlug === category)),
      "popular"
    );
  }, [category, search, tools]);

  return (
    <div className="space-y-6">
      <div className="royale-panel rounded-3xl p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Search this collection" value={search} onChange={(event) => setSearch(event.target.value)} className="pl-12" placeholder="Search this collection..." />
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          <Button type="button" size="sm" variant={category === "all" ? "default" : "outline"} onClick={() => setCategory("all")}>All</Button>
          {liveCategories.map((item) => (
            <Button key={item.slug} type="button" size="sm" variant={category === item.slug ? "default" : "outline"} onClick={() => setCategory(item.slug)}>
              {item.name}
            </Button>
          ))}
        </div>
      </div>
      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
        </div>
      ) : (
        <EmptyState title={emptyTitle} description="Try a shorter search or choose a different category." />
      )}
    </div>
  );
}
