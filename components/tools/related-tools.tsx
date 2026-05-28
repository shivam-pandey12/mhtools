import { ToolCard } from "@/components/tools/tool-card";
import type { ToolDefinition } from "@/lib/tools/types";

export function RelatedTools({ tools, title = "Related tools" }: { tools: ToolDefinition[]; title?: string }) {
  if (!tools.length) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
}
