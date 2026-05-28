import { SectionHeading } from "@/components/sections/section-heading";
import { ToolCard } from "@/components/tools/tool-card";
import type { ToolDefinition } from "@/lib/tools/types";

export function FeaturedToolsGrid({
  tools,
  title = "Featured tools",
  description
}: {
  tools: ToolDefinition[];
  title?: string;
  description?: string;
}) {
  if (!tools.length) return null;

  return (
    <section>
      <SectionHeading title={title} description={description} />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
}
