"use client";

import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function ShareToolButton({ title, url }: { title: string; url: string }) {
  async function share() {
    const fullUrl = typeof window === "undefined" ? url : new URL(url, window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title, url: fullUrl });
        trackEvent("tool_share", { title, method: "native" });
        return;
      } catch {
        // Use clipboard fallback below when sharing is cancelled or unavailable.
      }
    }
    await navigator.clipboard.writeText(fullUrl);
    trackEvent("tool_share", { title, method: "clipboard" });
    toast.success("Tool link copied");
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={share}>
      <Share2 className="h-4 w-4" />
      Share tool
    </Button>
  );
}
