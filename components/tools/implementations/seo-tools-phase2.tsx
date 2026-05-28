"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/copy-button";
import { DownloadButton } from "@/components/tools/download-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RobotsTxtGeneratorTool() {
  const [siteUrl, setSiteUrl] = useState("https://tools.mhhorizon.com");
  const [allow, setAllow] = useState("/");
  const [disallow, setDisallow] = useState("/admin\n/private");
  const [sitemap, setSitemap] = useState("https://tools.mhhorizon.com/sitemap.xml");

  const output = useMemo(() => {
    const lines = ["User-agent: *"];
    allow.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).forEach((path) => lines.push(`Allow: ${path}`));
    disallow.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).forEach((path) => lines.push(`Disallow: ${path}`));
    if (sitemap.trim()) lines.push("", `Sitemap: ${sitemap.trim()}`);
    if (siteUrl.trim()) lines.unshift(`# robots.txt for ${siteUrl.trim()}`, "");
    return lines.join("\n");
  }, [allow, disallow, sitemap, siteUrl]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="robots-site">Site URL</Label>
          <Input id="robots-site" value={siteUrl} onChange={(event) => setSiteUrl(event.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="robots-sitemap">Sitemap URL</Label>
          <Input id="robots-sitemap" value={sitemap} onChange={(event) => setSitemap(event.target.value)} />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="robots-allow">Allow paths</Label>
          <Textarea id="robots-allow" value={allow} onChange={(event) => setAllow(event.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="robots-disallow">Disallow paths</Label>
          <Textarea id="robots-disallow" value={disallow} onChange={(event) => setDisallow(event.target.value)} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy robots.txt" />
        <DownloadButton filename="robots.txt" content={output} label="Download robots.txt" />
      </div>
      <Textarea value={output} readOnly aria-label="Generated robots.txt" />
    </div>
  );
}

export function SerpPreviewTool() {
  const [title, setTitle] = useState("MH Tools - Fast Everyday Tools");
  const [url, setUrl] = useState("https://tools.mhhorizon.com/tools");
  const [description, setDescription] = useState("Use fast text, developer, SEO, and fun tools without login. A MH HORIZON Product.");
  const titleStatus = lengthStatus(title.length, 45, 60);
  const descriptionStatus = lengthStatus(description.length, 120, 160);
  const copyValue = `${title}\n${url}\n${description}`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="serp-title">Title</Label>
          <Input id="serp-title" value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="serp-url">URL</Label>
          <Input id="serp-url" value={url} onChange={(event) => setUrl(event.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="serp-description">Description</Label>
          <Textarea id="serp-description" value={description} onChange={(event) => setDescription(event.target.value)} />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <ToolResultCard label="Title status" value={titleStatus.label} hint={`${title.length} characters`} />
        <ToolResultCard label="Description status" value={descriptionStatus.label} hint={`${description.length} characters`} />
      </div>
      <div className="rounded-3xl border border-border/70 bg-white p-5 text-[#202124] shadow-inner dark:bg-[#f8fafd]">
        <p className="truncate text-sm text-[#4d5156]">{url}</p>
        <p className="mt-1 text-xl text-[#1a0dab]">{title || "Title preview"}</p>
        <p className="mt-2 text-sm leading-6 text-[#4d5156]">{description || "Description preview"}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={copyValue} label="Copy preview text" />
        <Button type="button" variant="outline" onClick={() => {
          setTitle("");
          setUrl("");
          setDescription("");
        }}>
          Reset
        </Button>
      </div>
    </div>
  );
}

function lengthStatus(length: number, min: number, max: number) {
  if (length < min) return { label: "Too short" };
  if (length > max) return { label: "Too long" };
  return { label: "Good" };
}
