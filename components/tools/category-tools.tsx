"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/tools/empty-state";
import { ToolCard } from "@/components/tools/tool-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getToolSearchText, sortTools } from "@/lib/tools/registry";
import type { ToolDefinition, ToolDifficulty } from "@/lib/tools/types";

export function CategoryTools({ tools }: { tools: ToolDefinition[] }) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<ToolDifficulty | "All">("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortTools(
      tools.filter((tool) => (!q || getToolSearchText(tool).includes(q)) && (difficulty === "All" || tool.difficulty === difficulty)),
      "popular"
    );
  }, [difficulty, search, tools]);

  return (
    <div className="space-y-6">
      <div className="relative max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          aria-label="Search tools in this category"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search in this category..."
          className="pl-12"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {(["All", "Easy", "Medium"] as const).map((item) => (
          <Button key={item} variant={difficulty === item ? "default" : "outline"} size="sm" onClick={() => setDifficulty(item)}>
            {item}
          </Button>
        ))}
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
        <EmptyState title="No tools here matched" description="Try a broader word or clear the category search." />
      )}
    </div>
  );
}
