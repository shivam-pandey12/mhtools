"use client";

import { useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const sampleMarkdown = `# MH Tools

Write **bold**, *italic*, and [links](https://tools.mhhorizon.com).

- Fast tools
- Clean previews

> Premium utility without clutter.

\`\`\`js
console.log("hello");
\`\`\``;

export function MarkdownPreviewerTool() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#>*_`-]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid gap-2">
        <Label htmlFor="markdown-input">Markdown</Label>
        <Textarea id="markdown-input" value={markdown} onChange={(event) => setMarkdown(event.target.value)} className="min-h-[340px]" />
        <div className="flex flex-wrap gap-2">
          <CopyButton value={markdown} label="Copy markdown" />
          <CopyButton value={plainText} label="Copy plain text" />
          <ClearButton onClick={() => setMarkdown("")} />
        </div>
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/55 p-5">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Live preview</p>
        <div className="prose-lite space-y-3 text-sm leading-7">{renderMarkdown(markdown)}</div>
      </div>
    </div>
  );
}

export function TextToHashtagsTool() {
  const [input, setInput] = useState("study motivation web development");
  const [style, setStyle] = useState<"lower" | "title">("lower");
  const tags = useMemo(() => {
    const phraseMode = /[,;\n]/.test(input);
    const chunks = phraseMode ? input.split(/[,;\n]+/) : input.trim().split(/\s+/);

    return chunks
      .map((chunk) =>
        chunk
          .trim()
          .split(/\s+/)
          .map((word) => word.replace(/[^a-zA-Z0-9]/g, ""))
          .filter(Boolean)
          .map((word) => (style === "lower" ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()))
          .join("")
      )
      .filter(Boolean)
      .map((phrase) => `#${phrase}`)
      .join(" ");
  }, [input, style]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="hashtag-input">Text</Label>
        <Textarea id="hashtag-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant={style === "lower" ? "default" : "outline"} onClick={() => setStyle("lower")}>lowercase</Button>
        <Button type="button" variant={style === "title" ? "default" : "outline"} onClick={() => setStyle("title")}>Title-style</Button>
      </div>
      <ToolResultCard label="Hashtags" value={tags ? tags.split(" ").length : 0} />
      <Textarea value={tags} readOnly aria-label="Generated hashtags" />
      <CopyButton value={tags} label="Copy hashtags" />
    </div>
  );
}

export function TextReverserTool() {
  const [input, setInput] = useState("Fast everyday tools");
  const [output, setOutput] = useState("");

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="reverse-input">Text</Label>
        <Textarea id="reverse-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => setOutput([...input].reverse().join(""))}>Reverse full text</Button>
        <Button type="button" variant="outline" onClick={() => setOutput(input.split(/\s+/).reverse().join(" "))}>Reverse word order</Button>
        <Button type="button" variant="outline" onClick={() => setOutput(input.split(/(\s+)/).map((part) => /\s+/.test(part) ? part : [...part].reverse().join("")).join(""))}>Reverse each word</Button>
        <CopyButton value={output} label="Copy output" />
        <ClearButton onClick={() => { setInput(""); setOutput(""); }} />
      </div>
      <Textarea value={output} onChange={(event) => setOutput(event.target.value)} aria-label="Reversed output" />
    </div>
  );
}

export function AlphabeticalSorterTool() {
  const [input, setInput] = useState("banana\napple\ncarrot\napple");
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [output, setOutput] = useState("");

  function sort(direction: "asc" | "desc") {
    let items = input.split(/\r?\n/);
    if (removeEmpty) items = items.filter((item) => item.trim());
    if (removeDuplicates) items = Array.from(new Set(items.map((item) => item.trim())));
    items.sort((a, b) => direction === "asc" ? a.localeCompare(b) : b.localeCompare(a));
    setOutput(items.join("\n"));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="sorter-input">Items, one per line</Label>
        <Textarea id="sorter-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Toggle label="Remove empty lines" checked={removeEmpty} onChange={setRemoveEmpty} />
        <Toggle label="Remove duplicates" checked={removeDuplicates} onChange={setRemoveDuplicates} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => sort("asc")}>Sort A-Z</Button>
        <Button type="button" variant="outline" onClick={() => sort("desc")}>Sort Z-A</Button>
        <CopyButton value={output} label="Copy output" />
      </div>
      <ToolResultCard label="Total items" value={output ? output.split(/\r?\n/).filter(Boolean).length : 0} />
      <Textarea value={output} onChange={(event) => setOutput(event.target.value)} aria-label="Sorted output" />
    </div>
  );
}

export function FindAndReplaceTextTool() {
  const [input, setInput] = useState("MH Tools is fast. MH Tools is clean.");
  const [find, setFind] = useState("MH Tools");
  const [replace, setReplace] = useState("This library");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [output, setOutput] = useState("");
  const [count, setCount] = useState(0);

  function replaceText(all: boolean) {
    if (!find) {
      setOutput(input);
      setCount(0);
      return;
    }
    const flags = caseSensitive ? "g" : "gi";
    const regex = new RegExp(escapeRegex(find), flags);
    const matches = input.match(regex) ?? [];
    setCount(all ? matches.length : Math.min(1, matches.length));
    setOutput(all ? input.replace(regex, replace) : input.replace(new RegExp(escapeRegex(find), caseSensitive ? "" : "i"), replace));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="find-replace-input">Text</Label>
        <Textarea id="find-replace-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Input aria-label="Find text" value={find} onChange={(event) => setFind(event.target.value)} placeholder="Find" />
        <Input aria-label="Replace with" value={replace} onChange={(event) => setReplace(event.target.value)} placeholder="Replace with" />
        <Toggle label="Case-sensitive" checked={caseSensitive} onChange={setCaseSensitive} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => replaceText(false)}>Replace first</Button>
        <Button type="button" variant="outline" onClick={() => replaceText(true)}>Replace all</Button>
        <CopyButton value={output} label="Copy output" />
      </div>
      <ToolResultCard label="Replacements" value={count} />
      <Textarea value={output} onChange={(event) => setOutput(event.target.value)} aria-label="Find and replace output" />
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

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderMarkdown(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const output: React.ReactNode[] = [];
  let inCode = false;
  let code: string[] = [];
  let listItems: React.ReactNode[] = [];

  function flushList(key: string) {
    if (!listItems.length) return;
    output.push(
      <ul key={key} className="list-disc space-y-1 pl-5">
        {listItems}
      </ul>
    );
    listItems = [];
  }

  lines.forEach((line, index) => {
    if (line.trim().startsWith("```")) {
      if (inCode) {
        output.push(<pre key={`code-${index}`} className="overflow-auto rounded-2xl bg-foreground/10 p-4"><code>{code.join("\n")}</code></pre>);
        code = [];
      }
      inCode = !inCode;
      return;
    }
    if (inCode) {
      code.push(line);
      return;
    }
    if (!line.trim()) {
      flushList(`list-${index}`);
      output.push(<div key={index} className="h-2" />);
      return;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushList(`list-${index}`);
      const level = Math.min(heading[1].length, 3);
      const className = level === 1 ? "text-3xl font-bold" : level === 2 ? "text-2xl font-bold" : "text-xl font-bold";
      const HeadingTag = (`h${level}` as "h1" | "h2" | "h3");
      output.push(<HeadingTag key={index} className={className}>{inlineMarkdown(heading[2])}</HeadingTag>);
      return;
    }
    if (line.startsWith(">")) {
      flushList(`list-${index}`);
      output.push(<blockquote key={index} className="border-l-4 border-primary/50 pl-4 text-muted-foreground">{inlineMarkdown(line.replace(/^>\s?/, ""))}</blockquote>);
      return;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      listItems.push(<li key={index}>{inlineMarkdown(line.replace(/^\s*[-*]\s+/, ""))}</li>);
      return;
    }
    flushList(`list-${index}`);
    output.push(<p key={index}>{inlineMarkdown(line)}</p>);
  });
  flushList("list-end");
  return output;
}

function inlineMarkdown(text: string) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    const remaining = text.slice(cursor);
    const matches = [
      matchInline(remaining, /`([^`\n]+)`/, (match, key) => <code key={key}>{match[1]}</code>),
      matchInline(remaining, /\[([^\]\n]+)\]\(([^)\s]+)\)/, (match, key) => {
        const href = safeMarkdownHref(match[2]);
        if (!href) return <span key={key}>{match[1]}</span>;
        return (
          <a key={key} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
            {inlineMarkdown(match[1])}
          </a>
        );
      }),
      matchInline(remaining, /\*\*([^*\n]+)\*\*/, (match, key) => <strong key={key}>{inlineMarkdown(match[1])}</strong>),
      matchInline(remaining, /\*([^*\n]+)\*/, (match, key) => <em key={key}>{inlineMarkdown(match[1])}</em>)
    ]
      .filter((match): match is InlineMatch => Boolean(match))
      .sort((a, b) => a.index - b.index || a.order - b.order);

    const next = matches[0];
    if (!next) {
      nodes.push(text.slice(cursor));
      break;
    }

    if (next.index > 0) nodes.push(remaining.slice(0, next.index));
    nodes.push(next.node(`inline-${cursor}-${next.index}`));
    cursor += next.index + next.length;
  }

  return nodes;
}

type InlineMatch = {
  index: number;
  length: number;
  order: number;
  node: (key: string) => React.ReactNode;
};

function matchInline(
  text: string,
  regex: RegExp,
  render: (match: RegExpExecArray, key: string) => React.ReactNode
): InlineMatch | null {
  const match = regex.exec(text);
  if (!match) return null;
  return {
    index: match.index,
    length: match[0].length,
    order: regex.source.startsWith("`") ? 0 : regex.source.startsWith("\\[") ? 1 : regex.source.startsWith("\\*\\*") ? 2 : 3,
    node: (key) => render(match, key)
  };
}

function safeMarkdownHref(value: string) {
  const trimmed = value.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.startsWith("/\\")) return trimmed;
  try {
    const url = new URL(trimmed);
    return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.toString() : "";
  } catch {
    return "";
  }
}
