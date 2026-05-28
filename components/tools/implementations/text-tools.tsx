"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/lib/utils";

export function WordCounterTool() {
  const [text, setText] = useState("");
  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.match(/\b[\w'-]+\b/g)?.length ?? 0 : 0;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((item) => item.trim()).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((item) => item.trim()).length : 0;
    return {
      words,
      withSpaces: text.length,
      withoutSpaces: text.replace(/\s/g, "").length,
      sentences,
      paragraphs,
      readingTime: words ? `${Math.max(1, Math.ceil(words / 200))} min` : "0 min"
    };
  }, [text]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="word-counter-input">Text</Label>
        <Textarea id="word-counter-input" value={text} onChange={(event) => setText(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <ToolResultCard label="Words" value={stats.words} />
        <ToolResultCard label="Characters" value={stats.withSpaces} hint="With spaces" />
        <ToolResultCard label="Characters" value={stats.withoutSpaces} hint="Without spaces" />
        <ToolResultCard label="Sentences" value={stats.sentences} />
        <ToolResultCard label="Paragraphs" value={stats.paragraphs} />
        <ToolResultCard label="Reading time" value={stats.readingTime} />
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={text} label="Copy text" />
        <Button type="button" variant="outline" onClick={() => setText("")}>
          Clear text
        </Button>
      </div>
    </div>
  );
}

export function CharacterCounterTool() {
  const [text, setText] = useState("");
  const stats = useMemo(() => {
    const spaces = text.match(/\s/g)?.length ?? 0;
    const numbers = text.match(/[0-9]/g)?.length ?? 0;
    const letters = text.match(/[a-zA-Z]/g)?.length ?? 0;
    return {
      total: text.length,
      withoutSpaces: text.replace(/\s/g, "").length,
      spaces,
      numbers,
      letters,
      special: text.length - spaces - numbers - letters
    };
  }, [text]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="character-counter-input">Text</Label>
        <Textarea id="character-counter-input" value={text} onChange={(event) => setText(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <ToolResultCard label="Total" value={stats.total} />
        <ToolResultCard label="No spaces" value={stats.withoutSpaces} />
        <ToolResultCard label="Spaces" value={stats.spaces} />
        <ToolResultCard label="Numbers" value={stats.numbers} />
        <ToolResultCard label="Letters" value={stats.letters} />
        <ToolResultCard label="Special" value={stats.special} />
      </div>
    </div>
  );
}

export function CaseConverterTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const words = (value: string) => value.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const titleCase = (value: string) =>
    value
      .toLowerCase()
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  const sentenceCase = (value: string) =>
    value.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (letter) => letter.toUpperCase());
  const camelCase = (value: string) =>
    words(value)
      .map((word, index) => (index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)))
      .join("");

  const actions = [
    ["UPPERCASE", () => input.toUpperCase()],
    ["lowercase", () => input.toLowerCase()],
    ["Title Case", () => titleCase(input)],
    ["Sentence case", () => sentenceCase(input)],
    ["camelCase", () => camelCase(input)],
    ["kebab-case", () => words(input).join("-")],
    ["snake_case", () => words(input).join("_")]
  ] as const;

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="case-input">Text</Label>
        <Textarea id="case-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map(([label, convert]) => (
          <Button key={label} type="button" variant="outline" size="sm" onClick={() => setOutput(convert())}>
            {label}
          </Button>
        ))}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="case-output">Output</Label>
        <Textarea id="case-output" value={output} onChange={(event) => setOutput(event.target.value)} />
      </div>
      <CopyButton value={output} label="Copy output" />
    </div>
  );
}

export function RemoveExtraSpacesTool() {
  const [input, setInput] = useState("");
  const [trimEdges, setTrimEdges] = useState(true);
  const [duplicateSpaces, setDuplicateSpaces] = useState(true);
  const [emptyLines, setEmptyLines] = useState(true);
  const [lineBreaks, setLineBreaks] = useState(false);

  const output = useMemo(() => {
    let value = input;
    if (lineBreaks) value = value.replace(/\r\n?/g, "\n");
    if (duplicateSpaces) value = value.replace(/[ \t]{2,}/g, " ");
    if (emptyLines) value = value.replace(/\n\s*\n+/g, "\n");
    if (trimEdges) value = value.trim();
    return value;
  }, [duplicateSpaces, emptyLines, input, lineBreaks, trimEdges]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="spaces-input">Text</Label>
        <Textarea id="spaces-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Toggle label="Trim start/end" checked={trimEdges} onChange={setTrimEdges} />
        <Toggle label="Remove duplicate spaces" checked={duplicateSpaces} onChange={setDuplicateSpaces} />
        <Toggle label="Remove empty lines" checked={emptyLines} onChange={setEmptyLines} />
        <Toggle label="Normalize line breaks" checked={lineBreaks} onChange={setLineBreaks} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="spaces-output">Output</Label>
        <Textarea id="spaces-output" value={output} readOnly />
      </div>
      <CopyButton value={output} label="Copy output" />
    </div>
  );
}

export function SlugGeneratorTool() {
  const [input, setInput] = useState("");
  const [lowercase, setLowercase] = useState(true);
  const [removeSpecial, setRemoveSpecial] = useState(true);
  const [hyphenSpaces, setHyphenSpaces] = useState(true);

  const output = useMemo(() => {
    let value = input.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
    if (removeSpecial) value = value.replace(/[^a-zA-Z0-9\s-]/g, "");
    if (lowercase) value = value.toLowerCase();
    value = value.trim();
    if (hyphenSpaces) value = value.replace(/\s+/g, "-");
    return hyphenSpaces ? value.replace(/-+/g, "-") : slugify(value).replace(/-/g, " ");
  }, [hyphenSpaces, input, lowercase, removeSpecial]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="slug-input">Title or phrase</Label>
        <Input id="slug-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Toggle label="Lowercase" checked={lowercase} onChange={setLowercase} />
        <Toggle label="Remove special characters" checked={removeSpecial} onChange={setRemoveSpecial} />
        <Toggle label="Replace spaces with hyphen" checked={hyphenSpaces} onChange={setHyphenSpaces} />
      </div>
      <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Generated slug</p>
        <p className="mt-3 break-all text-lg font-bold">{output || "your-clean-slug"}</p>
      </div>
      <CopyButton value={output} label="Copy slug" />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="focus-within:ring-ring flex cursor-pointer items-center gap-3 rounded-2xl border border-border/70 bg-background/40 p-4 text-sm font-semibold focus-within:ring-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-primary"
      />
      {label}
    </label>
  );
}
