"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { useRecentTools } from "./tool-storage";

export function RecentToolTracker({ slug }: { slug: string }) {
  const { addRecentTool } = useRecentTools();

  useEffect(() => {
    addRecentTool(slug);
    trackEvent("tool_open", { slug });
  }, [addRecentTool, slug]);

  return null;
}
