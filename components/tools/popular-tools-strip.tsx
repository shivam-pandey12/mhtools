import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolIcon } from "@/components/icons";
import { popularTools } from "@/lib/tools/registry";

export function PopularToolsStrip({ limit = 5 }: { limit?: number }) {
  return (
    <aside className="royale-panel rounded-3xl p-5">
      <h2 className="text-lg font-bold">Popular tools</h2>
      <div className="mt-4 grid gap-2">
        {popularTools.slice(0, limit).map((tool) => (
          <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group flex items-center gap-3 rounded-2xl p-3 hover:bg-primary/10">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ToolIcon name={tool.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{tool.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{tool.category}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </aside>
  );
}
