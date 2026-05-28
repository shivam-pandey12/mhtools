"use client";

import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/tools/categories";
import { tools } from "@/lib/tools/registry";
import type { ToolDifficulty, ToolSort } from "@/lib/tools/types";

export interface ToolFilterState {
  category: string;
  difficulty: ToolDifficulty | "All";
  featuredOnly: boolean;
  popularOnly: boolean;
  newOnly: boolean;
  favoritesOnly: boolean;
  sort: ToolSort;
  tag: string;
  toolType: string;
}

export function ToolFilters({
  value,
  onChange,
  hasFavorites
}: {
  value: ToolFilterState;
  onChange: (next: ToolFilterState) => void;
  hasFavorites: boolean;
}) {
  const liveCategories = categories.filter((category) => !category.isUpcoming);
  const tags = Array.from(new Set(tools.flatMap((tool) => tool.tags))).sort().slice(0, 18);
  const toolTypes = ["Text", "Image", "Generator", "Converter", "Checker", "Calculator", "Fun", "Utility"];

  function update(patch: Partial<ToolFilterState>) {
    onChange({ ...value, ...patch });
  }

  return (
    <div className="grid gap-4">
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Button variant={value.category === "all" ? "default" : "outline"} size="sm" onClick={() => update({ category: "all" })}>
          All
        </Button>
        {liveCategories.map((category) => (
          <Button
            key={category.slug}
            variant={value.category === category.slug ? "default" : "outline"}
            size="sm"
            onClick={() => update({ category: category.slug })}
          >
            {category.name}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {(["All", "Easy", "Medium"] as const).map((difficulty) => (
          <Button
            key={difficulty}
            variant={value.difficulty === difficulty ? "secondary" : "ghost"}
            size="sm"
            onClick={() => update({ difficulty })}
          >
            {difficulty}
          </Button>
        ))}
        <Button variant={value.featuredOnly ? "default" : "outline"} size="sm" onClick={() => update({ featuredOnly: !value.featuredOnly })}>
          Featured
        </Button>
        <Button variant={value.popularOnly ? "default" : "outline"} size="sm" onClick={() => update({ popularOnly: !value.popularOnly })}>
          Popular
        </Button>
        <Button variant={value.newOnly ? "default" : "outline"} size="sm" onClick={() => update({ newOnly: !value.newOnly })}>
          New
        </Button>
        <Button
          variant={value.favoritesOnly ? "default" : "outline"}
          size="sm"
          disabled={!hasFavorites}
          onClick={() => update({ favoritesOnly: !value.favoritesOnly })}
        >
          Favorites
        </Button>
        <label className="ml-auto flex min-w-[11rem] items-center gap-2 rounded-full border border-border bg-background/50 px-3 text-sm font-semibold">
          <Filter className="h-4 w-4 text-primary" />
          <select
            aria-label="Sort tools"
            value={value.sort}
            onChange={(event) => update({ sort: event.target.value as ToolSort })}
            className="h-9 flex-1 bg-transparent outline-none"
          >
            <option value="popular">Popular</option>
            <option value="newest">Newest</option>
            <option value="az">A-Z</option>
            <option value="easy-first">Easy first</option>
          </select>
        </label>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Button variant={value.tag === "all" ? "default" : "outline"} size="sm" onClick={() => update({ tag: "all" })}>
          All tags
        </Button>
        {tags.map((tag) => (
          <Button key={tag} variant={value.tag === tag ? "default" : "outline"} size="sm" onClick={() => update({ tag })}>
            {tag}
          </Button>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Button variant={value.toolType === "all" ? "default" : "outline"} size="sm" onClick={() => update({ toolType: "all" })}>
          All types
        </Button>
        {toolTypes.map((type) => (
          <Button
            key={type}
            variant={value.toolType === type.toLowerCase() ? "default" : "outline"}
            size="sm"
            onClick={() => update({ toolType: type.toLowerCase() })}
          >
            {type}
          </Button>
        ))}
      </div>
    </div>
  );
}
