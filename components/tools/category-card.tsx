import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { ToolIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { getToolsByCategory, getToolsBySlugs } from "@/lib/tools/registry";
import type { ToolCategory } from "@/lib/tools/types";

export function CategoryCard({ category }: { category: ToolCategory }) {
  const count = getToolsByCategory(category.slug).length;
  const featured = getToolsBySlugs(category.featuredToolSlugs).slice(0, 3);

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="royale-panel group flex h-full flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ToolIcon name={category.icon} className="h-5 w-5" />
        </span>
        {category.isUpcoming ? (
          <Badge variant="outline" className="gap-1">
            <Lock className="h-3 w-3" /> Upcoming
          </Badge>
        ) : (
          <Badge variant="secondary">{count} tools</Badge>
        )}
      </div>
      <h3 className="mt-5 text-xl font-bold">{category.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{category.description}</p>
      {featured.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {featured.map((tool) => (
            <Badge key={tool.slug} variant="outline">{tool.name}</Badge>
          ))}
        </div>
      ) : null}
      <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
        View category <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
