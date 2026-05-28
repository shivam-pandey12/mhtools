"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function secureRandomIndex(length: number) {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return values[0] % Math.max(1, length);
}

export function DecisionMakerTool() {
  const [options, setOptions] = useState("Study for 45 minutes\nTake a short walk\nWork on the project\nClean the desk");
  const [weighted, setWeighted] = useState(false);
  const [winner, setWinner] = useState("");

  function pick() {
    const lines = options.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, 80);
    if (!lines.length) {
      toast.error("Add at least one option.");
      return;
    }
    const pool = weighted
      ? lines.flatMap((line) => {
          const [label, weight] = line.split("|").map((part) => part.trim());
          return Array.from({ length: Math.min(20, Math.max(1, Number(weight) || 1)) }, () => label);
        })
      : lines;
    setWinner(pool[secureRandomIndex(pool.length)]);
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <label htmlFor="decision-options" className="text-sm font-semibold">Options, one per line</label>
        <Textarea id="decision-options" value={options} onChange={(event) => setOptions(event.target.value)} className="min-h-44" />
        <p className="text-xs text-muted-foreground">Weighted mode supports Option | 3. Keep the list under 80 options for a quick decision.</p>
      </div>
      <label className="flex items-center gap-2 rounded-2xl border border-border/70 bg-background/50 p-4 text-sm font-semibold">
        <input type="checkbox" checked={weighted} onChange={(event) => setWeighted(event.target.checked)} />
        Use simple weights
      </label>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={pick}>Pick one</Button>
        <CopyButton value={winner} label="Copy result" />
        <ClearButton onClick={() => { setOptions(""); setWinner(""); }} />
      </div>
      <div className="rounded-3xl border border-primary/25 bg-primary/10 p-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Decision</p>
        <p className="mt-3 text-2xl font-bold">{winner || "Your result will appear here"}</p>
      </div>
    </div>
  );
}

const prompts: Record<string, string[]> = {
  writing: [
    "Write about a small habit that made a day easier.",
    "Describe a place using only sound, smell, and texture.",
    "Write a friendly note to your future self."
  ],
  study: [
    "Review one topic and write five quick recall questions.",
    "Explain a difficult idea in simple words.",
    "Make a 20-minute revision sprint for one subject."
  ],
  creativity: [
    "Sketch or describe a useful tool that does one thing well.",
    "Combine two ordinary objects into a new idea.",
    "Create a title for a short story about a quiet discovery."
  ],
  reflection: [
    "Name one thing that went well today and why.",
    "Write one lesson from a recent mistake.",
    "List three things that helped you focus this week."
  ],
  productivity: [
    "Pick one task and define the next tiny action.",
    "Plan a 30-minute clean-up sprint for your workspace.",
    "Write a short priority list with only three items."
  ]
};

export function DailyPromptGeneratorTool() {
  const [category, setCategory] = useState("writing");
  const [prompt, setPrompt] = useState(prompts.writing[0]);

  function nextPrompt() {
    const list = prompts[category] ?? prompts.writing;
    let next = list[secureRandomIndex(list.length)];
    if (list.length > 1) {
      while (next === prompt) next = list[secureRandomIndex(list.length)];
    }
    setPrompt(next);
  }

  return (
    <div className="grid gap-6">
      <label className="grid max-w-sm gap-2">
        <span className="text-sm font-semibold">Category</span>
        <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={category} onChange={(event) => { setCategory(event.target.value); setPrompt((prompts[event.target.value] ?? prompts.writing)[0]); }}>
          {Object.keys(prompts).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <div className="rounded-3xl border border-primary/25 bg-primary/10 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Prompt</p>
        <p className="mt-3 text-xl font-bold leading-8">{prompt}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={nextPrompt}>Next prompt</Button>
        <CopyButton value={prompt} label="Copy prompt" />
      </div>
      <p className="text-sm leading-6 text-muted-foreground">Prompts are clean, safe, and designed for light writing, study, creativity, reflection, and productivity.</p>
    </div>
  );
}
