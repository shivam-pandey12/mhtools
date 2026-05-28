"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

export function AnalyticsPageView() {
  const pathname = usePathname();

  useEffect(() => {
    if (!siteConfig.gaId) return;
    trackPageView(siteConfig.gaId, `${pathname}${window.location.search}`);
  }, [pathname]);

  return null;
}
