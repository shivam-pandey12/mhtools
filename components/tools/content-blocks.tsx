import { CheckCircle2, Lightbulb } from "lucide-react";
import type { ToolDefinition } from "@/lib/tools/types";

export function WhatItDoesBlock({ tool }: { tool: ToolDefinition }) {
  return (
    <section className="royale-panel rounded-3xl p-6">
      <h2 className="text-xl font-bold">What this tool does</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{tool.whatItDoes}</p>
    </section>
  );
}

export function UseCasesBlock({ tool }: { tool: ToolDefinition }) {
  return (
    <section className="royale-panel rounded-3xl p-6">
      <h2 className="text-xl font-bold">Common use cases</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {tool.useCases.map((item) => (
          <div key={item} className="rounded-2xl bg-background/40 p-4 text-sm leading-6 text-muted-foreground">
            <CheckCircle2 className="mb-3 h-5 w-5 text-primary" />
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export function TipsBlock({ tool }: { tool: ToolDefinition }) {
  return (
    <section className="royale-panel rounded-3xl p-6">
      <h2 className="text-xl font-bold">Tips</h2>
      <div className="mt-5 grid gap-3">
        {tool.tips.map((tip) => (
          <div key={tip} className="flex gap-3 rounded-2xl bg-background/40 p-4 text-sm leading-6 text-muted-foreground">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            {tip}
          </div>
        ))}
      </div>
    </section>
  );
}
