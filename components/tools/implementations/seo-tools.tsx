"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function MetaTitleCheckerTool() {
  const [title, setTitle] = useState("One clean place for fast everyday tools");
  return (
    <SeoLengthChecker
      id="meta-title"
      label="Meta title"
      value={title}
      onChange={setTitle}
      min={45}
      max={60}
      type="input"
      copyLabel="Copy title"
    />
  );
}

export function MetaDescriptionCheckerTool() {
  const [description, setDescription] = useState(
    "Use fast text, developer, SEO, and fun tools without login. A MH HORIZON Product."
  );
  return (
    <SeoLengthChecker
      id="meta-description"
      label="Meta description"
      value={description}
      onChange={setDescription}
      min={120}
      max={160}
      type="textarea"
      copyLabel="Copy description"
    />
  );
}

function SeoLengthChecker({
  id,
  label,
  value,
  onChange,
  min,
  max,
  type,
  copyLabel
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  type: "input" | "textarea";
  copyLabel: string;
}) {
  const count = value.length;
  const status = useMemo(() => {
    if (count < min) return { label: "Too short", color: "bg-amber-500", suggestion: `Add ${min - count} or more characters.` };
    if (count > max) return { label: "Too long", color: "bg-red-500", suggestion: `Trim about ${count - max} characters.` };
    return { label: "Good", color: "bg-emerald-500", suggestion: "This is in a practical SEO-friendly range." };
  }, [count, max, min]);
  const progress = Math.min(100, Math.round((count / max) * 100));

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor={id}>{label}</Label>
        {type === "input" ? (
          <Input id={id} value={value} onChange={(event) => onChange(event.target.value)} />
        ) : (
          <Textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} />
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-[12rem_1fr]">
        <ToolResultCard label="Characters" value={count} hint={`${min}-${max} target range`} />
        <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-bold">{status.label}</p>
            <p className="text-xs font-semibold text-muted-foreground">{progress}%</p>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
            <div className={`h-full rounded-full ${status.color}`} style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{status.suggestion}</p>
        </div>
      </div>
      <CopyButton value={value} label={copyLabel} />
    </div>
  );
}
