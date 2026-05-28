"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { useFavoriteTools } from "./tool-storage";

export function FavoriteButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { favoriteSet, toggleFavorite } = useFavoriteTools();
  const active = favoriteSet.has(slug);

  return (
    <Button
      type="button"
      variant={active ? "default" : "outline"}
      size={compact ? "icon" : "sm"}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      className={cn(compact && "h-9 w-9")}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(slug);
        trackEvent("tool_favorite", { slug, action: active ? "remove" : "add" });
        toast.success(active ? "Removed from favorites" : "Added to favorites");
      }}
    >
      <Heart className={cn("h-4 w-4", active && "fill-current")} />
      {compact ? null : active ? "Favorited" : "Favorite"}
    </Button>
  );
}
