"use client";

export type AnalyticsEventName =
  | "tool_open"
  | "tool_copy"
  | "tool_download"
  | "tool_favorite"
  | "tool_share"
  | "search_used"
  | "feedback_click";

type GtagWindow = Window & {
  gtag?: (
    command: "config" | "event",
    target: string,
    params?: Record<string, string | number | boolean>
  ) => void;
};

export function trackEvent(eventName: AnalyticsEventName, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  const gtag = (window as GtagWindow).gtag;
  if (!gtag) return;
  gtag("event", eventName, params);
}

export function trackPageView(gaId: string, path: string) {
  if (typeof window === "undefined" || !gaId) return;
  const gtag = (window as GtagWindow).gtag;
  if (!gtag) return;
  gtag("config", gaId, { page_path: path });
}
