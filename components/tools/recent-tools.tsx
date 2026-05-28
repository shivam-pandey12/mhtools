"use client";

import { useMemo } from "react";
import { SectionHeading } from "@/components/sections/section-heading";
import { ToolCard } from "@/components/tools/tool-card";
import { getTool } from "@/lib/tools/registry";
import type { ToolDefinition } from "@/lib/tools/types";
import { useRecentTools } from "./tool-storage";

export function RecentTools({ title = "Recent tools" }: { title?: string }) {
  const { recent } = useRecentTools();
  const recentTools = useMemo(
    () => recent.map((slug) => getTool(slug)).filter((tool): tool is ToolDefinition => Boolean(tool)),
    [recent]
  );

  if (!recentTools.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading title={title} description="Quickly reopen tools you used on this browser." />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {recentTools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
      </div>
    </section>
  );
}
