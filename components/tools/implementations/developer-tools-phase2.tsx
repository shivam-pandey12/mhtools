"use client";

import { useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function UuidGeneratorTool() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);

  function generate() {
    const safeCount = Math.min(100, Math.max(1, Math.floor(count)));
    setUuids(Array.from({ length: safeCount }, () => crypto.randomUUID?.() ?? fallbackUuid()));
  }

  return (
    <div className="grid gap-6">
      <div className="grid max-w-xs gap-2">
        <Label htmlFor="uuid-count">How many UUIDs?</Label>
        <Input id="uuid-count" type="number" min={1} max={100} value={count} onChange={(event) => setCount(Number(event.target.value))} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate}>Generate</Button>
        <CopyButton value={uuids.join("\n")} label="Copy all" />
        <ClearButton onClick={() => setUuids([])} />
      </div>
      <div className="grid gap-2">
        {uuids.map((uuid) => (
          <div key={uuid} className="flex flex-col gap-2 rounded-2xl border border-border/70 bg-background/50 p-3 sm:flex-row sm:items-center sm:justify-between">
            <code className="break-all text-sm">{uuid}</code>
            <CopyButton value={uuid} label="Copy" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimestampConverterTool() {
  const now = Date.now();
  const [timestamp, setTimestamp] = useState(String(now));
  const [dateValue, setDateValue] = useState(new Date(now).toISOString().slice(0, 16));
  const [timestampResult, setTimestampResult] = useState("");
  const [dateResult, setDateResult] = useState("");
  const [error, setError] = useState("");

  function convertTimestamp() {
    const numeric = Number(timestamp.trim());
    if (!Number.isFinite(numeric)) {
      setError("Enter a valid numeric timestamp.");
      setTimestampResult("");
      return;
    }
    const millis = Math.abs(numeric) < 100000000000 ? numeric * 1000 : numeric;
    const date = new Date(millis);
    if (Number.isNaN(date.getTime())) {
      setError("This timestamp cannot be converted.");
      setTimestampResult("");
      return;
    }
    setError("");
    setTimestampResult(`${date.toLocaleString()} | ${date.toISOString()}`);
  }

  function convertDate() {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
      setError("Enter a valid date and time.");
      setDateResult("");
      return;
    }
    setError("");
    setDateResult(`Seconds: ${Math.floor(date.getTime() / 1000)}\nMilliseconds: ${date.getTime()}`);
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="grid gap-3">
          <Label htmlFor="timestamp-input">Unix timestamp</Label>
          <Input id="timestamp-input" value={timestamp} onChange={(event) => setTimestamp(event.target.value)} />
          <Button type="button" onClick={convertTimestamp}>Convert to date</Button>
          <Textarea value={timestampResult} readOnly aria-label="Timestamp conversion result" />
          <CopyButton value={timestampResult} label="Copy result" />
        </div>
        <div className="grid gap-3">
          <Label htmlFor="date-input">Date and time</Label>
          <Input id="date-input" type="datetime-local" value={dateValue} onChange={(event) => setDateValue(event.target.value)} />
          <Button type="button" onClick={convertDate}>Convert to Unix</Button>
          <Textarea value={dateResult} readOnly aria-label="Date conversion result" />
          <CopyButton value={dateResult} label="Copy result" />
        </div>
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
    </div>
  );
}

export function HtmlFormatterTool() {
  return <CodeFormatterTool kind="html" sample="<main><h1>MH Tools</h1><p>Fast tools</p></main>" />;
}

export function CssFormatterTool() {
  return <CodeFormatterTool kind="css" sample="body{color:#18130e;background:#f7f2e8}.card{padding:1rem;border-radius:1rem}" />;
}

function CodeFormatterTool({ kind, sample }: { kind: "html" | "css"; sample: string }) {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState("");

  function format() {
    setOutput(kind === "html" ? formatHtml(input) : formatCss(input));
  }

  function minify() {
    setOutput(input.replace(/\s+/g, " ").replace(/\s*([{}:;,<>])\s*/g, "$1").trim());
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor={`${kind}-formatter-input`}>{kind.toUpperCase()} input</Label>
        <Textarea id={`${kind}-formatter-input`} value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={format}>Format</Button>
        <Button type="button" variant="outline" onClick={minify}>Minify</Button>
        <CopyButton value={output} label="Copy output" />
        <ClearButton onClick={() => setOutput("")} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${kind}-formatter-output`}>Output</Label>
        <Textarea id={`${kind}-formatter-output`} value={output} onChange={(event) => setOutput(event.target.value)} />
      </div>
    </div>
  );
}

function formatHtml(value: string) {
  const tokens = value.replace(/>\s*</g, "><").split(/(?=<)|(?<=>)/g).filter(Boolean);
  let indent = 0;
  return tokens
    .map((token) => {
      const trimmed = token.trim();
      if (/^<\//.test(trimmed)) indent = Math.max(0, indent - 1);
      const line = `${"  ".repeat(indent)}${trimmed}`;
      if (/^<[^/!][^>]*[^/]?>$/.test(trimmed) && !/^<(br|hr|img|input|meta|link)\b/i.test(trimmed)) indent += 1;
      return line;
    })
    .join("\n");
}

function formatCss(value: string) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\s*{\s*/g, " {\n  ")
    .replace(/;\s*/g, ";\n  ")
    .replace(/\s*}\s*/g, "\n}\n")
    .replace(/,\s*/g, ", ")
    .trim();
}

function fallbackUuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}
