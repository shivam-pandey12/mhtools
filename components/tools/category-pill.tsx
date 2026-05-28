import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { ToolCategory } from "@/lib/tools/types";

export function CategoryPill({ category }: { category: ToolCategory }) {
  return (
    <Link href={`/categories/${category.slug}`} className="focus-ring rounded-full">
      <Badge variant={category.isUpcoming ? "outline" : "secondary"}>{category.name}</Badge>
    </Link>
  );
}
