"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function JavaScriptFormatterTool() {
  return <JavaScriptCodeTool mode="format" />;
}

export function JavaScriptMinifierTool() {
  return <JavaScriptCodeTool mode="minify" />;
}

function JavaScriptCodeTool({ mode }: { mode: "format" | "minify" }) {
  const [input, setInput] = useState("function hello(name){console.log('Hello '+name);}");
  const [output, setOutput] = useState("");

  function format() {
    setOutput(formatJavaScript(input));
  }

  function minify() {
    setOutput(minifyJavaScript(input));
  }

  const before = input.length;
  const after = output.length;

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor={`${mode}-js-input`}>JavaScript input</Label>
        <Textarea id={`${mode}-js-input`} value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={mode === "format" ? format : minify}>{mode === "format" ? "Format JavaScript" : "Minify JavaScript"}</Button>
        <Button type="button" variant="outline" onClick={mode === "format" ? minify : format}>{mode === "format" ? "Minify instead" : "Format instead"}</Button>
        <CopyButton value={output} label="Copy output" />
        <ClearButton onClick={() => setOutput("")} />
      </div>
      {mode === "minify" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <ToolResultCard label="Before" value={`${before} chars`} />
          <ToolResultCard label="After" value={`${after} chars`} />
        </div>
      ) : null}
      <Textarea value={output} onChange={(event) => setOutput(event.target.value)} aria-label="JavaScript output" />
    </div>
  );
}

export function ColorPickerConverterTool() {
  const [hex, setHex] = useState("#c89536");
  const [recent, setRecent] = useState<string[]>([]);
  const normalized = normalizeHex(hex);
  const rgb = normalized ? hexToRgb(normalized) : null;
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("mh-tools:recent-colors:v1") ?? "[]");
      if (Array.isArray(stored)) setRecent(stored.filter((item): item is string => typeof item === "string"));
    } catch {
      setRecent([]);
    }
  }, []);

  function saveColor(value: string) {
    const clean = normalizeHex(value);
    if (!clean) {
      toast.error("Enter a valid HEX color.");
      return;
    }
    setHex(clean);
    const next = [clean, ...recent.filter((item) => item !== clean)].slice(0, 8);
    setRecent(next);
    localStorage.setItem("mh-tools:recent-colors:v1", JSON.stringify(next));
  }

  const rgbText = rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "";
  const hslText = hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="color-picker">Pick color</Label>
          <Input id="color-picker" type="color" value={normalized ?? "#000000"} onChange={(event) => saveColor(event.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="hex-color">HEX</Label>
          <Input id="hex-color" value={hex} onChange={(event) => setHex(event.target.value)} onBlur={() => saveColor(hex)} />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <ValueCard label="HEX" value={normalized ?? ""} />
          <ValueCard label="RGB" value={rgbText} />
          <ValueCard label="HSL" value={hslText} />
        </div>
        {recent.length ? (
          <div className="flex flex-wrap gap-2">
            {recent.map((color) => (
              <button key={color} type="button" aria-label={`Use ${color}`} className="h-9 w-9 rounded-full border border-border" style={{ background: color }} onClick={() => setHex(color)} />
            ))}
          </div>
        ) : null}
      </div>
      <div className="rounded-3xl border border-border/70 p-5 shadow-inner" style={{ background: normalized ?? "#c89536" }} />
    </div>
  );
}

export function GradientGeneratorTool() {
  const [colors, setColors] = useState(["#c89536", "#345d8a"]);
  const [direction, setDirection] = useState("135deg");
  const css = `linear-gradient(${direction}, ${colors.join(", ")})`;

  function randomize() {
    setColors((current) => current.map(() => randomColor()));
  }

  function updateColor(index: number, value: string) {
    setColors((current) => current.map((color, colorIndex) => (colorIndex === index ? value : color)));
  }

  function addColor() {
    setColors((current) => (current.length >= 6 ? current : [...current, randomColor()]));
  }

  function removeColor(index: number) {
    setColors((current) => (current.length <= 2 ? current : current.filter((_, colorIndex) => colorIndex !== index)));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div className="grid gap-2">
          <Label htmlFor="gradient-direction">Direction</Label>
          <select id="gradient-direction" value={direction} onChange={(event) => setDirection(event.target.value)} className="focus-ring h-12 rounded-2xl border border-input bg-background/60 px-4 text-sm">
            <option value="90deg">Left to right</option>
            <option value="135deg">Diagonal</option>
            <option value="180deg">Top to bottom</option>
            <option value="45deg">Rising diagonal</option>
          </select>
        </div>
        <Button type="button" variant="outline" className="self-end" onClick={addColor} disabled={colors.length >= 6}>
          Add color
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {colors.map((color, index) => (
          <div key={`${color}-${index}`} className="grid gap-2 rounded-2xl border border-border/70 bg-background/45 p-3">
            <Label htmlFor={`gradient-color-${index}`}>Color {index + 1}</Label>
            <div className="flex gap-2">
              <Input id={`gradient-color-${index}`} type="color" value={color} onChange={(event) => updateColor(index, event.target.value)} />
              <Button type="button" variant="ghost" size="sm" onClick={() => removeColor(index)} disabled={colors.length <= 2}>
                Remove
              </Button>
            </div>
            <Input value={color} onChange={(event) => updateColor(index, event.target.value)} aria-label={`Gradient color ${index + 1} hex`} />
          </div>
        ))}
      </div>
      <div className="h-48 rounded-3xl border border-border/70 shadow-inner" style={{ background: css }} />
      <div className="rounded-2xl border border-border/70 bg-background/50 p-4 font-mono text-sm">{`background: ${css};`}</div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={`background: ${css};`} label="Copy CSS" />
        <Button type="button" variant="outline" onClick={randomize}>Random gradient</Button>
        <Button type="button" variant="ghost" onClick={() => { setColors(["#c89536", "#345d8a"]); setDirection("135deg"); }}>Reset</Button>
      </div>
    </div>
  );
}

export function RegexTesterTool() {
  const [pattern, setPattern] = useState("\\btool\\w*");
  const [text, setText] = useState("MH Tools is a premium tools library.");
  const [flags, setFlags] = useState({ g: true, i: true, m: false });
  const flagText = `${flags.g ? "g" : ""}${flags.i ? "i" : ""}${flags.m ? "m" : ""}`;
  const result = useMemo(() => {
    try {
      const regex = new RegExp(pattern, flagText || undefined);
      const matches = Array.from(text.matchAll(flags.g ? regex : new RegExp(pattern, flagText.includes("g") ? flagText : `${flagText}g`))).map((match) => match[0]);
      return { error: "", matches };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Invalid regex", matches: [] };
    }
  }, [flagText, flags.g, pattern, text]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <Input aria-label="Regex pattern" value={pattern} onChange={(event) => setPattern(event.target.value)} placeholder="Pattern" />
        <div className="flex gap-2">
          {(["g", "i", "m"] as const).map((flag) => (
            <Button key={flag} type="button" variant={flags[flag] ? "default" : "outline"} onClick={() => setFlags((current) => ({ ...current, [flag]: !current[flag] }))}>
              {flag}
            </Button>
          ))}
        </div>
      </div>
      <Textarea value={text} onChange={(event) => setText(event.target.value)} aria-label="Regex test text" />
      {result.error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{result.error}</p> : null}
      <ToolResultCard label="Matches" value={result.matches.length} />
      <div className="grid gap-2">
        {result.matches.slice(0, 30).map((match, index) => (
          <code key={`${match}-${index}`} className="rounded-2xl border border-border/70 bg-background/50 p-3 text-sm">{match}</code>
        ))}
      </div>
      <CopyButton value={`/${pattern}/${flagText}`} label="Copy regex" />
    </div>
  );
}

function ValueCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-2 break-all text-sm font-bold">{value || "Invalid"}</p>
      <CopyButton value={value} label="Copy" />
    </div>
  );
}

function formatJavaScript(value: string) {
  let indent = 0;
  return value
    .replace(/\s+/g, " ")
    .replace(/([{};])/g, "$1\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith("}")) indent = Math.max(0, indent - 1);
      const output = `${"  ".repeat(indent)}${line}`;
      if (line.endsWith("{")) indent += 1;
      return output;
    })
    .join("\n");
}

function minifyJavaScript(value: string) {
  return value
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}()[\]=+\-*/%,;:<>])\s*/g, "$1")
    .trim();
}

function normalizeHex(value: string) {
  const clean = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toLowerCase();
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return `#${clean.toLowerCase()}`;
  return "";
}

function hexToRgb(hex: string) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function randomColor() {
  return `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;
}
