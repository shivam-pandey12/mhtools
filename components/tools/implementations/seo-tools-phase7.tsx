"use client";

import { useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { DownloadButton } from "@/components/tools/download-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function escapeAttribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

export function MetaTagsGeneratorTool() {
  const [title, setTitle] = useState("MH Tools - Fast Everyday Tools");
  const [description, setDescription] = useState("A premium library of fast browser tools for students, creators, developers, and everyday users.");
  const [pageUrl, setPageUrl] = useState("https://tools.mhhorizon.com/tools");
  const [siteName, setSiteName] = useState("MH Tools");
  const [imageUrl, setImageUrl] = useState("https://tools.mhhorizon.com/og-image.png");
  const [keywords, setKeywords] = useState("tools, seo tools, developer tools");
  const [author, setAuthor] = useState("MH HORIZON");

  const warnings = useMemo(() => {
    const items: string[] = [];
    if (title.length < 30) items.push("Title may be short for search snippets.");
    if (title.length > 60) items.push("Title is longer than the common 60 character target.");
    if (description.length < 80) items.push("Description may be short.");
    if (description.length > 160) items.push("Description is longer than the common 160 character target.");
    if (pageUrl && !isValidUrl(pageUrl)) items.push("Page URL should be an absolute http or https URL.");
    if (imageUrl && !isValidUrl(imageUrl)) items.push("Image URL should be absolute if you include one.");
    return items;
  }, [description, imageUrl, pageUrl, title]);

  const output = useMemo(() => {
    const lines = [
      `<title>${escapeAttribute(title)}</title>`,
      `<meta name="description" content="${escapeAttribute(description)}" />`,
      keywords.trim() ? `<meta name="keywords" content="${escapeAttribute(keywords)}" />` : "",
      author.trim() ? `<meta name="author" content="${escapeAttribute(author)}" />` : "",
      pageUrl.trim() ? `<link rel="canonical" href="${escapeAttribute(pageUrl)}" />` : "",
      `<meta property="og:title" content="${escapeAttribute(title)}" />`,
      `<meta property="og:description" content="${escapeAttribute(description)}" />`,
      pageUrl.trim() ? `<meta property="og:url" content="${escapeAttribute(pageUrl)}" />` : "",
      `<meta property="og:site_name" content="${escapeAttribute(siteName)}" />`,
      imageUrl.trim() ? `<meta property="og:image" content="${escapeAttribute(imageUrl)}" />` : "",
      `<meta name="twitter:card" content="${imageUrl.trim() ? "summary_large_image" : "summary"}" />`,
      `<meta name="twitter:title" content="${escapeAttribute(title)}" />`,
      `<meta name="twitter:description" content="${escapeAttribute(description)}" />`,
      imageUrl.trim() ? `<meta name="twitter:image" content="${escapeAttribute(imageUrl)}" />` : ""
    ].filter(Boolean);
    return lines.join("\n");
  }, [author, description, imageUrl, keywords, pageUrl, siteName, title]);

  function reset() {
    setTitle("");
    setDescription("");
    setPageUrl("");
    setSiteName("");
    setImageUrl("");
    setKeywords("");
    setAuthor("");
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Page title" value={title} onChange={setTitle} />
        <Field label="Site name" value={siteName} onChange={setSiteName} />
        <Field label="Page URL" value={pageUrl} onChange={setPageUrl} />
        <Field label="Image URL optional" value={imageUrl} onChange={setImageUrl} />
        <Field label="Keywords optional" value={keywords} onChange={setKeywords} />
        <Field label="Author optional" value={author} onChange={setAuthor} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="meta-description-generator">Description</Label>
        <Textarea id="meta-description-generator" value={description} onChange={(event) => setDescription(event.target.value)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <ToolResultCard label="Title length" value={title.length} />
        <ToolResultCard label="Description length" value={description.length} />
        <ToolResultCard label="Warnings" value={warnings.length} />
        <ToolResultCard label="Tags" value={output.split("\n").filter(Boolean).length} />
      </div>
      {warnings.length ? (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6">
          {warnings.join(" ")}
        </div>
      ) : null}
      <div className="rounded-3xl border border-border/70 bg-background/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Preview</p>
        <h3 className="mt-3 text-lg font-bold">{title || "Page title"}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description || "Meta description preview"}</p>
        <p className="mt-3 truncate text-xs text-primary">{pageUrl || "https://tools.mhhorizon.com/page"}</p>
      </div>
      <Textarea value={output} readOnly aria-label="Generated meta tags" className="min-h-56 font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy tags" />
        <DownloadButton filename="meta-tags.html" content={output} label="Download" />
        <ClearButton onClick={reset} label="Reset" />
      </div>
    </div>
  );
}

const schemaTypes = ["WebSite", "Article", "FAQPage", "BreadcrumbList", "LocalBusiness"] as const;

export function SchemaMarkupGeneratorTool() {
  const [type, setType] = useState<(typeof schemaTypes)[number]>("WebSite");
  const [name, setName] = useState("MH Tools");
  const [url, setUrl] = useState("https://tools.mhhorizon.com");
  const [description, setDescription] = useState("A premium everyday tools library.");
  const [author, setAuthor] = useState("MH HORIZON");
  const [questions, setQuestions] = useState("What is MH Tools?|A fast browser tools library.\nIs it free?|Yes, tools can be used without login.");
  const [breadcrumbs, setBreadcrumbs] = useState("Home|https://tools.mhhorizon.com\nTools|https://tools.mhhorizon.com/tools");

  const warnings = useMemo(() => {
    const items: string[] = [];
    if (!name.trim()) items.push("Name is required.");
    if (!url.trim() || !isValidUrl(url)) items.push("A valid absolute URL is required.");
    if (type === "Article" && !author.trim()) items.push("Article schema should include an author.");
    if (type === "FAQPage" && !questions.trim()) items.push("Add at least one FAQ row.");
    return items;
  }, [author, name, questions, type, url]);

  const schema = useMemo(() => {
    const base = { "@context": "https://schema.org", "@type": type, name, url };
    if (type === "Article") {
      return { ...base, headline: name, description, author: { "@type": "Organization", name: author } };
    }
    if (type === "FAQPage") {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: questions
          .split(/\r?\n/)
          .map((line) => line.split("|").map((part) => part.trim()))
          .filter(([question, answer]) => question && answer)
          .map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
      };
    }
    if (type === "BreadcrumbList") {
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs
          .split(/\r?\n/)
          .map((line, index) => line.split("|").map((part) => part.trim()).concat(String(index + 1)))
          .filter(([label, item]) => label && item)
          .map(([label, item], index) => ({ "@type": "ListItem", position: index + 1, name: label, item }))
      };
    }
    if (type === "LocalBusiness") {
      return { ...base, description, "@type": "LocalBusiness" };
    }
    return { ...base, description, potentialAction: { "@type": "SearchAction", target: `${url.replace(/\/$/, "")}/tools?q={search_term_string}`, "query-input": "required name=search_term_string" } };
  }, [author, breadcrumbs, description, name, questions, type, url]);

  const json = JSON.stringify(schema, null, 2);
  const script = `<script type="application/ld+json">\n${json}\n</script>`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Schema type</span>
          <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={type} onChange={(event) => setType(event.target.value as typeof type)}>
            {schemaTypes.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <Field label="Name or headline" value={name} onChange={setName} />
        <Field label="URL" value={url} onChange={setUrl} />
        <Field label="Author" value={author} onChange={setAuthor} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="schema-description">Description</Label>
        <Textarea id="schema-description" value={description} onChange={(event) => setDescription(event.target.value)} />
      </div>
      {type === "FAQPage" ? (
        <div className="grid gap-2">
          <Label htmlFor="schema-faqs">FAQ rows, one question|answer per line</Label>
          <Textarea id="schema-faqs" value={questions} onChange={(event) => setQuestions(event.target.value)} />
        </div>
      ) : null}
      {type === "BreadcrumbList" ? (
        <div className="grid gap-2">
          <Label htmlFor="schema-breadcrumbs">Breadcrumb rows, one label|url per line</Label>
          <Textarea id="schema-breadcrumbs" value={breadcrumbs} onChange={(event) => setBreadcrumbs(event.target.value)} />
        </div>
      ) : null}
      {warnings.length ? <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">{warnings.join(" ")}</div> : null}
      <Textarea value={script} readOnly aria-label="Generated JSON-LD schema" className="min-h-64 font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton value={script} label="Copy script" />
        <DownloadButton filename="schema-markup.json" content={json} mimeType="application/json" label="Download JSON" />
        <ClearButton onClick={() => setName("")} label="Clear name" />
      </div>
      <p className="text-sm leading-6 text-muted-foreground">Validate generated schema with Google Rich Results Test or Schema.org Validator before publishing.</p>
    </div>
  );
}

type HreflangRow = { id: number; language: string; region: string; url: string; xDefault?: boolean };

export function HreflangTagGeneratorTool() {
  const [rows, setRows] = useState<HreflangRow[]>([
    { id: 1, language: "en", region: "US", url: "https://tools.mhhorizon.com/en-us" },
    { id: 2, language: "hi", region: "IN", url: "https://tools.mhhorizon.com/hi-in" }
  ]);
  const [xDefaultUrl, setXDefaultUrl] = useState("https://tools.mhhorizon.com");

  const tags = useMemo(() => {
    const hreflangRows = rows
      .map((row) => {
        const code = `${row.language.trim().toLowerCase()}${row.region.trim() ? `-${row.region.trim().toUpperCase()}` : ""}`;
        return row.language.trim() && row.url.trim() ? `<link rel="alternate" hreflang="${escapeAttribute(code)}" href="${escapeAttribute(row.url.trim())}" />` : "";
      })
      .filter(Boolean);
    if (xDefaultUrl.trim()) hreflangRows.push(`<link rel="alternate" hreflang="x-default" href="${escapeAttribute(xDefaultUrl.trim())}" />`);
    return hreflangRows.join("\n");
  }, [rows, xDefaultUrl]);

  const warnings = useMemo(() => {
    const codes = rows.map((row) => `${row.language.trim().toLowerCase()}-${row.region.trim().toUpperCase()}`).filter((item) => item !== "-");
    const duplicates = codes.filter((code, index) => codes.indexOf(code) !== index);
    const invalidUrls = rows.filter((row) => row.url.trim() && !isValidUrl(row.url));
    return [
      duplicates.length ? "Duplicate language-region codes found." : "",
      invalidUrls.length ? "Some rows have invalid URLs." : "",
      xDefaultUrl.trim() && !isValidUrl(xDefaultUrl) ? "x-default URL is invalid." : ""
    ].filter(Boolean);
  }, [rows, xDefaultUrl]);

  function updateRow(id: number, field: keyof HreflangRow, value: string) {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        {rows.map((row) => (
          <div key={row.id} className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-[0.8fr_0.8fr_2fr_auto]">
            <Field label={`Language ${row.id}`} value={row.language} onChange={(value) => updateRow(row.id, "language", value)} />
            <Field label={`Region ${row.id}`} value={row.region} onChange={(value) => updateRow(row.id, "region", value)} />
            <Field label={`URL ${row.id}`} value={row.url} onChange={(value) => updateRow(row.id, "url", value)} />
            <Button type="button" variant="outline" size="sm" className="self-end" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}>Remove</Button>
          </div>
        ))}
      </div>
      <Field label="x-default URL optional" value={xDefaultUrl} onChange={setXDefaultUrl} />
      {warnings.length ? <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">{warnings.join(" ")}</div> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => setRows((current) => [...current, { id: Date.now(), language: "", region: "", url: "" }])}>Add language</Button>
        <CopyButton value={tags} label="Copy tags" />
        <DownloadButton filename="hreflang-tags.html" content={tags} label="Download" />
      </div>
      <Textarea value={tags} readOnly aria-label="Generated hreflang tags" className="min-h-44 font-mono text-xs" />
    </div>
  );
}

function cleanSlug(value: string) {
  const last = value.split("/").filter(Boolean).pop() ?? value;
  return last
    .toLowerCase()
    .replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]+/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function UrlSlugAuditTool() {
  const [input, setInput] = useState("https://tools.mhhorizon.com/SEO Tools\nMy Great Post\nstudent_tools\nquick-tools");
  const rows = useMemo(() => {
    const lines = input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const counts = lines.reduce<Record<string, number>>((acc, line) => {
      const slug = cleanSlug(line);
      acc[slug] = (acc[slug] ?? 0) + 1;
      return acc;
    }, {});
    return lines.map((line) => {
      const suggestion = cleanSlug(line);
      const issues = [
        /[A-Z]/.test(line) ? "uppercase" : "",
        /\s/.test(line) ? "spaces" : "",
        /_/.test(line) ? "underscores" : "",
        /[^a-zA-Z0-9\-/_:.]/.test(line) ? "special characters" : "",
        suggestion.length > 75 ? "long slug" : "",
        counts[suggestion] > 1 ? "duplicate" : ""
      ].filter(Boolean);
      return { line, suggestion, issues };
    });
  }, [input]);
  const report = rows.map((row) => `${row.line}\nIssues: ${row.issues.join(", ") || "none"}\nSuggestion: ${row.suggestion}`).join("\n\n");

  return (
    <div className="grid gap-6">
      <Textarea value={input} onChange={(event) => setInput(event.target.value)} aria-label="URLs or slugs to audit" className="min-h-40" />
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Items" value={rows.length} />
        <ToolResultCard label="With issues" value={rows.filter((row) => row.issues.length).length} />
        <ToolResultCard label="Duplicates" value={rows.filter((row) => row.issues.includes("duplicate")).length} />
      </div>
      <div className="grid gap-3">
        {rows.map((row) => (
          <div key={row.line} className="rounded-3xl border border-border/70 bg-background/45 p-4">
            <p className="break-all text-sm font-semibold">{row.line}</p>
            <p className="mt-2 text-sm text-muted-foreground">Issues: {row.issues.join(", ") || "none"}</p>
            <p className="mt-2 break-all font-mono text-sm text-primary">{row.suggestion}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={report} label="Copy report" />
        <DownloadButton filename="slug-audit.txt" content={report} label="Download report" />
        <ClearButton onClick={() => setInput("")} />
      </div>
    </div>
  );
}

const keywordStopWords = new Set(["the", "a", "an", "and", "or", "for", "with", "to", "of", "in", "on", "near", "best", "free"]);

export function KeywordGroupingTool() {
  const [input, setInput] = useState("free seo tools\nseo tools for beginners\nimage compressor online\nimage resizer online\nstudent study timer\npomodoro study timer");
  const [minimum, setMinimum] = useState(2);
  const groups = useMemo(() => {
    const keywords = Array.from(new Set(input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)));
    const buckets = new Map<string, string[]>();
    for (const keyword of keywords) {
      const token = keyword.toLowerCase().match(/[a-z0-9]+/g)?.find((word) => word.length > 2 && !keywordStopWords.has(word)) ?? "ungrouped";
      buckets.set(token, [...(buckets.get(token) ?? []), keyword]);
    }
    const grouped = Array.from(buckets.entries()).filter(([, items]) => items.length >= minimum);
    const groupedSet = new Set(grouped.flatMap(([, items]) => items));
    const ungrouped = keywords.filter((keyword) => !groupedSet.has(keyword));
    return { grouped, ungrouped };
  }, [input, minimum]);
  const output = [
    ...groups.grouped.map(([group, items]) => `[${group}]\n${items.map((item) => `- ${item}`).join("\n")}`),
    groups.ungrouped.length ? `[ungrouped]\n${groups.ungrouped.map((item) => `- ${item}`).join("\n")}` : ""
  ].filter(Boolean).join("\n\n");

  return (
    <div className="grid gap-6">
      <Textarea value={input} onChange={(event) => setInput(event.target.value)} aria-label="Keyword list" className="min-h-44" />
      <label className="grid max-w-xs gap-2">
        <span className="text-sm font-semibold">Minimum group size: {minimum}</span>
        <input type="range" min={2} max={6} value={minimum} onChange={(event) => setMinimum(Number(event.target.value))} />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Groups" value={groups.grouped.length} />
        <ToolResultCard label="Ungrouped" value={groups.ungrouped.length} />
        <ToolResultCard label="Keywords" value={input.split(/\r?\n/).filter((line) => line.trim()).length} />
      </div>
      <Textarea value={output} readOnly aria-label="Grouped keyword output" className="min-h-52 font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy groups" />
        <DownloadButton filename="keyword-groups.txt" content={output} label="Download" />
        <ClearButton onClick={() => setInput("")} />
      </div>
    </div>
  );
}

const titleTemplates: Record<string, string[]> = {
  "how-to": ["How to {topic} Without Overcomplicating It", "How to {topic}: A Simple Step-by-Step Guide"],
  list: ["10 Practical Ways to {topic}", "7 Quick Tips for Better {topic}"],
  comparison: ["{topic}: Simple Options Compared", "{topic} vs Alternatives: What to Check First"],
  beginner: ["{topic} for Beginners", "A Beginner-Friendly Guide to {topic}"],
  mistakes: ["Common {topic} Mistakes and How to Avoid Them", "5 {topic} Mistakes That Slow You Down"],
  guide: ["The Practical Guide to {topic}", "{topic} Guide: What to Know Before You Start"]
};

export function TitleIdeasGeneratorTool() {
  const [topic, setTopic] = useState("image compression");
  const [style, setStyle] = useState("how-to");
  const ideas = useMemo(() => {
    const cleanTopic = topic.trim() || "your topic";
    const base = titleTemplates[style] ?? titleTemplates.guide;
    return Array.from({ length: 10 }, (_, index) => {
      const template = base[index % base.length];
      const extras = ["Fast", "Simple", "Useful", "Practical", "Beginner", "Clean", "Smart", "Quick", "Helpful", "No-Fluff"];
      return index < base.length
        ? template.replaceAll("{topic}", cleanTopic)
        : `${extras[index]} ${cleanTopic.charAt(0).toUpperCase()}${cleanTopic.slice(1)} Ideas`;
    });
  }, [style, topic]);
  const output = ideas.map((idea, index) => `${index + 1}. ${idea} (${idea.length} chars)`).join("\n");

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
        <Field label="Topic or keyword" value={topic} onChange={setTopic} />
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Title style</span>
          <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={style} onChange={(event) => setStyle(event.target.value)}>
            {Object.keys(titleTemplates).map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="grid gap-3">
        {ideas.map((idea) => (
          <div key={idea} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background/50 p-3">
            <span className="font-medium">{idea}</span>
            <span className="text-xs text-muted-foreground">{idea.length} chars</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy all ideas" />
        <DownloadButton filename="title-ideas.txt" content={output} label="Download" />
        <ClearButton onClick={() => setTopic("")} />
      </div>
    </div>
  );
}
