"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { ToolIcon } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/analytics";
import { getToolSearchText, tools } from "@/lib/tools/registry";

export function ToolSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools.filter((tool) => getToolSearchText(tool).includes(q)).slice(0, 6);
  }, [query]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstMatch = matches[0];
    if (query.trim()) trackEvent("search_used", { source: "home", query_length: query.trim().length, results: matches.length });
    if (firstMatch) {
      router.push(`/tools/${firstMatch.slug}`);
      return;
    }
    router.push(`/tools?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <form onSubmit={submit} className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          aria-label="Search tools"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search word counter, JSON formatter, QR code..."
          className={compact ? "h-12 pl-12" : "h-16 rounded-[1.6rem] pl-14 text-base shadow-royale"}
        />
      </form>
      {query.trim() ? (
        <div className="absolute left-0 right-0 top-full z-30 mt-3 overflow-hidden rounded-3xl border border-border/70 bg-card/95 p-2 shadow-royale backdrop-blur-xl">
          {matches.length ? (
            matches.map((tool) => (
              <button
                key={tool.slug}
                type="button"
                className="focus-ring flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left hover:bg-primary/10"
                onClick={() => {
                  trackEvent("search_used", { source: "home_dropdown", query_length: query.trim().length, results: matches.length });
                  router.push(`/tools/${tool.slug}`);
                }}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ToolIcon name={tool.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{tool.name}</span>
                  <span className="mt-1 line-clamp-1 block text-xs text-muted-foreground">{tool.shortDescription}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
              </button>
            ))
          ) : (
            <div className="rounded-2xl px-4 py-5 text-sm text-muted-foreground">No tool found yet.</div>
          )}
          <Link
            href={`/tools?search=${encodeURIComponent(query.trim())}`}
            className="mt-1 flex items-center justify-center gap-2 rounded-2xl border border-primary/25 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary"
          >
            View all tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
