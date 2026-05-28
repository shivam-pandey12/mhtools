"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { DownloadButton } from "@/components/tools/download-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const stopWords = new Set(["the", "a", "an", "and", "or", "to", "of", "in", "on", "for", "with", "is", "are", "as", "by", "at", "from", "this", "that"]);

export function KeywordDensityCheckerTool() {
  const [text, setText] = useState("MH Tools gives students and developers fast useful tools for everyday work.");
  const [ignoreStopWords, setIgnoreStopWords] = useState(true);
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const filtered = ignoreStopWords ? words.filter((word) => !stopWords.has(word)) : words;
  const rows = Object.entries(filtered.reduce<Record<string, number>>((acc, word) => {
    acc[word] = (acc[word] ?? 0) + 1;
    return acc;
  }, {}))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15);
  const report = rows.map(([word, count]) => `${word}: ${count} (${((count / Math.max(1, filtered.length)) * 100).toFixed(1)}%)`).join("\n");

  return (
    <div className="grid gap-6">
      <Textarea value={text} onChange={(event) => setText(event.target.value)} aria-label="SEO content text" />
      <label className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/40 p-4 text-sm font-semibold">
        <input type="checkbox" checked={ignoreStopWords} onChange={(event) => setIgnoreStopWords(event.target.checked)} className="h-4 w-4 accent-primary" />
        Ignore common stop words
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <ToolResultCard label="Total words" value={words.length} />
        <ToolResultCard label="Analyzed words" value={filtered.length} />
      </div>
      <div className="grid gap-2">
        {rows.map(([word, count]) => (
          <div key={word} className="grid grid-cols-[1fr_auto_auto] gap-3 rounded-2xl border border-border/70 bg-background/50 p-3 text-sm">
            <span className="font-semibold">{word}</span>
            <span>{count}</span>
            <span className="text-muted-foreground">{((count / Math.max(1, filtered.length)) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={report} label="Copy result" />
        <ClearButton onClick={() => setText("")} />
      </div>
    </div>
  );
}

export function OpenGraphPreviewTool() {
  const [title, setTitle] = useState("MH Tools - Fast Everyday Tools");
  const [description, setDescription] = useState("A premium library of fast, useful everyday tools.");
  const [url, setUrl] = useState("https://tools.mhhorizon.com");
  const [image, setImage] = useState("https://tools.mhhorizon.com/og-image.png");
  const [siteName, setSiteName] = useState("MH Tools");
  const [imageFailed, setImageFailed] = useState(false);
  const safeImageUrl = useMemo(() => {
    try {
      const parsed = new URL(image.trim());
      return ["http:", "https:"].includes(parsed.protocol) ? parsed.toString() : "";
    } catch {
      return "";
    }
  }, [image]);
  const tags = `<meta property="og:title" content="${escapeAttribute(title)}" />
<meta property="og:description" content="${escapeAttribute(description)}" />
<meta property="og:url" content="${escapeAttribute(url)}" />
<meta property="og:image" content="${escapeAttribute(image)}" />
<meta property="og:site_name" content="${escapeAttribute(siteName)}" />`;

  useEffect(() => {
    setImageFailed(false);
  }, [safeImageUrl]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" value={title} onChange={setTitle} />
        <Field label="Site name" value={siteName} onChange={setSiteName} />
        <Field label="URL" value={url} onChange={setUrl} />
        <Field label="Image URL" value={image} onChange={setImage} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="og-description">Description</Label>
        <Textarea id="og-description" value={description} onChange={(event) => setDescription(event.target.value)} />
      </div>
      <div className="overflow-hidden rounded-3xl border border-border/70 bg-background/50">
        <div className="relative flex aspect-[1.91/1] items-center justify-center overflow-hidden bg-muted text-sm text-muted-foreground">
          {safeImageUrl && !imageFailed ? (
            <Image
              src={safeImageUrl}
              alt="Open Graph image preview"
              fill
              unoptimized
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="px-6 text-center">
              {safeImageUrl ? "Image preview could not load. Some remote images block browser previews." : "Enter a valid http or https image URL."}
            </div>
          )}
        </div>
        <div className="p-5">
          <p className="text-xs uppercase text-muted-foreground">{siteName}</p>
          <p className="mt-2 text-lg font-bold">{title}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
          <p className="mt-3 truncate text-xs text-primary">{url}</p>
        </div>
      </div>
      <Textarea value={tags} readOnly aria-label="Open Graph meta tags" />
      <CopyButton value={tags} label="Copy meta tags" />
    </div>
  );
}

export function HeadingStructureCheckerTool() {
  const [input, setInput] = useState("<h1>MH Tools</h1>\n<h2>Text Tools</h2>\n<h3>Word Counter</h3>");
  const headings = useMemo(() => {
    return Array.from(input.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)).map((match) => ({
      level: Number(match[1]),
      text: match[2].replace(/<[^>]+>/g, "").trim()
    }));
  }, [input]);
  const h1Count = headings.filter((heading) => heading.level === 1).length;
  const jumps = headings.filter((heading, index) => index > 0 && heading.level - headings[index - 1].level > 1);
  const warnings = [
    h1Count === 0 ? "No H1 found." : "",
    h1Count > 1 ? "Multiple H1 headings found." : "",
    jumps.length ? "Heading levels jump by more than one level." : ""
  ].filter(Boolean);
  const summary = headings.map((heading) => `${"  ".repeat(heading.level - 1)}H${heading.level}: ${heading.text}`).join("\n");

  return (
    <div className="grid gap-6">
      <Textarea value={input} onChange={(event) => setInput(event.target.value)} aria-label="HTML headings input" />
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Headings" value={headings.length} />
        <ToolResultCard label="H1 count" value={h1Count} />
        <ToolResultCard label="Warnings" value={warnings.length} />
      </div>
      {warnings.length ? <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">{warnings.join(" ")}</div> : null}
      <div className="grid gap-2">
        {headings.map((heading, index) => (
          <div key={`${heading.text}-${index}`} className="rounded-2xl border border-border/70 bg-background/50 p-3 text-sm" style={{ marginLeft: `${(heading.level - 1) * 12}px` }}>
            <strong>H{heading.level}</strong> {heading.text}
          </div>
        ))}
      </div>
      <CopyButton value={`${summary}\n${warnings.join("\n")}`} label="Copy summary" />
    </div>
  );
}

export function CanonicalUrlCheckerTool() {
  const [pageUrl, setPageUrl] = useState("https://tools.mhhorizon.com/tools");
  const [canonicalUrl, setCanonicalUrl] = useState("https://tools.mhhorizon.com/tools");
  const result = useMemo(() => checkCanonical(pageUrl, canonicalUrl), [canonicalUrl, pageUrl]);
  const tag = canonicalUrl ? `<link rel="canonical" href="${escapeAttribute(canonicalUrl)}" />` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Page URL" value={pageUrl} onChange={setPageUrl} />
        <Field label="Canonical URL" value={canonicalUrl} onChange={setCanonicalUrl} />
      </div>
      <div className="grid gap-2">
        {result.warnings.map((warning) => (
          <div key={warning} className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">{warning}</div>
        ))}
        {!result.warnings.length ? <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">Canonical looks consistent.</div> : null}
      </div>
      <Textarea value={tag} readOnly aria-label="Canonical tag" />
      <CopyButton value={tag} label="Copy canonical tag" />
    </div>
  );
}

export function SitemapUrlListGeneratorTool() {
  const [base, setBase] = useState("https://tools.mhhorizon.com");
  const [input, setInput] = useState("/\n/tools\n/categories\n/tools/word-counter");
  const [format, setFormat] = useState<"txt" | "xml">("txt");
  const urls = useMemo(() => {
    const origin = base.replace(/\/+$/, "");
    return Array.from(new Set(input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
      if (/^https?:\/\//i.test(line)) return line;
      return `${origin}/${line.replace(/^\/+/, "")}`;
    })));
  }, [base, input]);
  const output = format === "txt" ? urls.join("\n") : `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}\n</urlset>`;

  return (
    <div className="grid gap-6">
      <Field label="Base domain" value={base} onChange={setBase} />
      <Textarea value={input} onChange={(event) => setInput(event.target.value)} aria-label="URLs or paths" />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant={format === "txt" ? "default" : "outline"} onClick={() => setFormat("txt")}>Text list</Button>
        <Button type="button" variant={format === "xml" ? "default" : "outline"} onClick={() => setFormat("xml")}>XML sitemap</Button>
        <CopyButton value={output} label="Copy output" />
        <DownloadButton filename={format === "xml" ? "sitemap.xml" : "urls.txt"} content={output} label="Download" />
      </div>
      <ToolResultCard label="URLs" value={urls.length} />
      <Textarea value={output} readOnly aria-label="Generated sitemap output" />
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function checkCanonical(pageUrl: string, canonicalUrl: string) {
  const warnings: string[] = [];
  if (!canonicalUrl.trim()) warnings.push("Canonical URL is missing.");
  try {
    const page = new URL(pageUrl);
    const canonical = new URL(canonicalUrl);
    if (page.hostname !== canonical.hostname) warnings.push("Canonical URL uses a different domain.");
    if (page.pathname.endsWith("/") !== canonical.pathname.endsWith("/")) warnings.push("Trailing slash style is different.");
  } catch {
    warnings.push("Enter valid absolute URLs.");
  }
  return { warnings };
}

function escapeAttribute(value: string) {
  return value.replace(/"/g, "&quot;");
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
