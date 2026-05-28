"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function LineCounterTool() {
  const [text, setText] = useState("");
  const stats = useMemo(() => {
    const lines = text ? text.split(/\r\n|\r|\n/) : [];
    const nonEmpty = lines.filter((line) => line.trim().length > 0);
    return {
      total: lines.length,
      nonEmpty: nonEmpty.length,
      empty: lines.length - nonEmpty.length,
      longest: lines.reduce((max, line) => Math.max(max, line.length), 0)
    };
  }, [text]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="line-counter-text">Text</Label>
        <Textarea id="line-counter-text" value={text} onChange={(event) => setText(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <ToolResultCard label="Total lines" value={stats.total} />
        <ToolResultCard label="Non-empty" value={stats.nonEmpty} />
        <ToolResultCard label="Empty lines" value={stats.empty} />
        <ToolResultCard label="Longest line" value={stats.longest} hint="Characters" />
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={text} label="Copy text" />
        <ClearButton onClick={() => setText("")} label="Clear text" />
      </div>
    </div>
  );
}

export function DuplicateLineRemoverTool() {
  const [input, setInput] = useState("");
  const [keepOrder, setKeepOrder] = useState(true);
  const [trimCompare, setTrimCompare] = useState(true);

  const { output, removed } = useMemo(() => {
    const lines = input.split(/\r\n|\r|\n/);
    const seen = new Set<string>();
    const unique: string[] = [];
    let removedCount = 0;
    lines.forEach((line) => {
      const key = trimCompare ? line.trim() : line;
      if (seen.has(key)) {
        removedCount += 1;
        return;
      }
      seen.add(key);
      unique.push(trimCompare ? line.trim() : line);
    });
    const finalLines = keepOrder ? unique : [...unique].sort((a, b) => a.localeCompare(b));
    return { output: finalLines.join("\n"), removed: removedCount };
  }, [input, keepOrder, trimCompare]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="duplicate-lines-input">Lines</Label>
        <Textarea id="duplicate-lines-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Toggle label="Keep original order" checked={keepOrder} onChange={setKeepOrder} />
        <Toggle label="Trim lines before comparing" checked={trimCompare} onChange={setTrimCompare} />
      </div>
      <ToolResultCard label="Removed duplicates" value={removed} />
      <div className="grid gap-2">
        <Label htmlFor="duplicate-lines-output">Output</Label>
        <Textarea id="duplicate-lines-output" value={output} readOnly />
      </div>
      <CopyButton value={output} label="Copy output" />
    </div>
  );
}

export function TextRepeaterTool() {
  const [text, setText] = useState("MH Tools");
  const [count, setCount] = useState(5);
  const [separator, setSeparator] = useState("newline");
  const [custom, setCustom] = useState(" - ");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function generate() {
    const repeatCount = Math.floor(count);
    if (!text.trim()) {
      setError("Enter text to repeat.");
      return;
    }
    if (repeatCount < 1 || repeatCount > 500) {
      setError("Repeat count must be between 1 and 500.");
      return;
    }
    const sep = separator === "newline" ? "\n" : separator === "space" ? " " : separator === "comma" ? ", " : custom;
    const result = Array.from({ length: repeatCount }, () => text).join(sep);
    if (result.length > 50000) {
      setError("Output is too large. Reduce the count or input length.");
      return;
    }
    setError("");
    setOutput(result);
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="repeat-text">Text</Label>
        <Textarea id="repeat-text" value={text} onChange={(event) => setText(event.target.value)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="repeat-count">Repeat count</Label>
          <Input id="repeat-count" type="number" min={1} max={500} value={count} onChange={(event) => setCount(Number(event.target.value))} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="repeat-separator">Separator</Label>
          <select
            id="repeat-separator"
            value={separator}
            onChange={(event) => setSeparator(event.target.value)}
            className="focus-ring h-12 rounded-2xl border border-input bg-background/60 px-4 text-sm"
          >
            <option value="newline">Newline</option>
            <option value="space">Space</option>
            <option value="comma">Comma</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="repeat-custom">Custom separator</Label>
          <Input id="repeat-custom" value={custom} onChange={(event) => setCustom(event.target.value)} disabled={separator !== "custom"} />
        </div>
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate}>Generate</Button>
        <CopyButton value={output} label="Copy output" />
        <ClearButton onClick={() => setOutput("")} />
      </div>
      <Textarea value={output} onChange={(event) => setOutput(event.target.value)} aria-label="Repeated output" />
    </div>
  );
}

const loremWords = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");

export function LoremIpsumGeneratorTool() {
  const [mode, setMode] = useState("paragraphs");
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");

  function sentence(wordCount = 12) {
    const words = Array.from({ length: wordCount }, (_, index) => loremWords[index % loremWords.length]);
    const text = words.join(" ");
    return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
  }

  function generate() {
    const safeCount = Math.min(50, Math.max(1, Math.floor(count)));
    if (mode === "words") {
      setOutput(Array.from({ length: safeCount }, (_, index) => loremWords[index % loremWords.length]).join(" "));
      return;
    }
    if (mode === "sentences") {
      setOutput(Array.from({ length: safeCount }, () => sentence()).join(" "));
      return;
    }
    setOutput(Array.from({ length: safeCount }, () => Array.from({ length: 4 }, () => sentence()).join(" ")).join("\n\n"));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="lorem-mode">Generate</Label>
          <select id="lorem-mode" value={mode} onChange={(event) => setMode(event.target.value)} className="focus-ring h-12 rounded-2xl border border-input bg-background/60 px-4 text-sm">
            <option value="words">Words</option>
            <option value="sentences">Sentences</option>
            <option value="paragraphs">Paragraphs</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lorem-count">Count</Label>
          <Input id="lorem-count" type="number" min={1} max={50} value={count} onChange={(event) => setCount(Number(event.target.value))} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate}>Generate</Button>
        <CopyButton value={output} label="Copy output" />
        <ClearButton onClick={() => setOutput("")} label="Reset" />
      </div>
      <Textarea value={output} onChange={(event) => setOutput(event.target.value)} aria-label="Generated lorem ipsum" />
    </div>
  );
}

export function TitleCapitalizerTool() {
  const [input, setInput] = useState("one clean place for fast everyday tools");
  const smallWords = new Set(["a", "an", "the", "of", "in", "on", "and", "or", "for", "to", "with", "by"]);
  const output = input
    .toLowerCase()
    .split(/\s+/)
    .map((word, index, words) => {
      if (index > 0 && index < words.length - 1 && smallWords.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="title-capitalizer-input">Title</Label>
        <Textarea id="title-capitalizer-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Output</p>
        <p className="mt-3 text-xl font-bold">{output}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy output" />
        <Button type="button" variant="outline" onClick={() => toast.info("Small words stay lowercase in the middle of a title.")}>
          Smart rule
        </Button>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="focus-within:ring-ring flex cursor-pointer items-center gap-3 rounded-2xl border border-border/70 bg-background/40 p-4 text-sm font-semibold focus-within:ring-2">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-primary" />
      {label}
    </label>
  );
}
