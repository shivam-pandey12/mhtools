"use client";

import { useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function decodeBase64Url(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  const binary = atob(padded);
  return decodeURIComponent(Array.from(binary).map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`).join(""));
}

export function JwtDecoderTool() {
  const [token, setToken] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtaC10b29scyIsImV4cCI6MTg5MzQ1NjAwMH0.signature");
  const decoded = useMemo(() => {
    const parts = token.trim().split(".");
    if (parts.length < 2) return { error: "A JWT should have header.payload.signature parts.", header: "", payload: "", exp: "" };
    try {
      const header = JSON.stringify(JSON.parse(decodeBase64Url(parts[0])), null, 2);
      const payloadObject = JSON.parse(decodeBase64Url(parts[1]));
      const payload = JSON.stringify(payloadObject, null, 2);
      const exp = typeof payloadObject.exp === "number" ? new Date(payloadObject.exp * 1000).toLocaleString() : "";
      return { error: "", header, payload, exp };
    } catch {
      return { error: "Could not decode this token. Check that it is a valid JWT.", header: "", payload: "", exp: "" };
    }
  }, [token]);
  const output = `Header:\n${decoded.header}\n\nPayload:\n${decoded.payload}${decoded.exp ? `\n\nExpires: ${decoded.exp}` : ""}`;

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6">
        Decoding happens locally and does not verify the signature. Avoid pasting sensitive production tokens if you are unsure.
      </div>
      <Textarea value={token} onChange={(event) => setToken(event.target.value)} aria-label="JWT input" className="min-h-32 font-mono text-xs" />
      {decoded.error ? <ErrorText message={decoded.error} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <OutputBlock title="Header" value={decoded.header} />
        <OutputBlock title="Payload" value={decoded.payload} />
      </div>
      {decoded.exp ? <ToolResultCard label="Expiry time" value={decoded.exp} /> : null}
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy decoded" />
        <ClearButton onClick={() => setToken("")} />
      </div>
    </div>
  );
}

export function HtmlEntityEncoderDecoderTool() {
  const [input, setInput] = useState("<section class=\"hero\">MH Tools & creators</section>");
  const [output, setOutput] = useState("");

  function encode() {
    setOutput(input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"));
  }

  function decode() {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = input;
    setOutput(textarea.value);
  }

  return (
    <div className="grid gap-6">
      <Textarea value={input} onChange={(event) => setInput(event.target.value)} aria-label="HTML entity input" className="min-h-40" />
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={encode}>Encode entities</Button>
        <Button type="button" variant="outline" onClick={decode}>Decode entities</Button>
        <CopyButton value={output} label="Copy output" />
        <ClearButton onClick={() => { setInput(""); setOutput(""); }} />
      </div>
      <Textarea value={output} readOnly aria-label="HTML entity output" className="min-h-40 font-mono text-xs" />
    </div>
  );
}

export function CssClampGeneratorTool() {
  const [minSize, setMinSize] = useState(16);
  const [maxSize, setMaxSize] = useState(42);
  const [minViewport, setMinViewport] = useState(360);
  const [maxViewport, setMaxViewport] = useState(1280);
  const valid = minSize > 0 && maxSize > minSize && maxViewport > minViewport;
  const slope = valid ? ((maxSize - minSize) / (maxViewport - minViewport)) * 100 : 0;
  const intercept = valid ? minSize - (slope * minViewport) / 100 : 0;
  const css = valid ? `font-size: clamp(${minSize}px, ${intercept.toFixed(3)}px + ${slope.toFixed(3)}vw, ${maxSize}px);` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <NumberField label="Min size px" value={minSize} onChange={setMinSize} />
        <NumberField label="Max size px" value={maxSize} onChange={setMaxSize} />
        <NumberField label="Min viewport px" value={minViewport} onChange={setMinViewport} />
        <NumberField label="Max viewport px" value={maxViewport} onChange={setMaxViewport} />
      </div>
      {!valid ? <ErrorText message="Use positive sizes and make max values larger than min values." /> : null}
      <div className="rounded-3xl border border-border/70 bg-background/45 p-6">
        <p style={{ fontSize: valid ? `clamp(${minSize}px, ${intercept}px + ${slope}vw, ${maxSize}px)` : undefined }} className="font-bold">
          Fluid type preview
        </p>
      </div>
      <Textarea value={css} readOnly aria-label="Generated CSS clamp" className="font-mono text-xs" />
      <CopyButton value={css} label="Copy CSS" />
    </div>
  );
}

export function BoxShadowGeneratorTool() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(18);
  const [blur, setBlur] = useState(42);
  const [spread, setSpread] = useState(-18);
  const [opacity, setOpacity] = useState(28);
  const [color, setColor] = useState("#7a5a20");
  const [inset, setInset] = useState(false);
  const rgba = hexToRgba(color, opacity / 100);
  const css = `box-shadow: ${inset ? "inset " : ""}${x}px ${y}px ${blur}px ${spread}px ${rgba};`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="X offset" value={x} onChange={setX} />
        <NumberField label="Y offset" value={y} onChange={setY} />
        <NumberField label="Blur" value={blur} onChange={setBlur} />
        <NumberField label="Spread" value={spread} onChange={setSpread} />
        <NumberField label="Opacity %" value={opacity} onChange={setOpacity} min={0} max={100} />
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Color</span>
          <Input type="color" value={color} onChange={(event) => setColor(event.target.value)} />
        </label>
      </div>
      <label className="flex items-center gap-2 rounded-2xl border border-border/70 bg-background/50 p-4 text-sm font-semibold">
        <input type="checkbox" checked={inset} onChange={(event) => setInset(event.target.checked)} />
        Inset shadow
      </label>
      <div className="grid min-h-56 place-items-center rounded-3xl border border-border/70 bg-background/45 p-8">
        <div className="h-36 w-56 rounded-3xl border border-primary/20 bg-primary/10" style={{ boxShadow: css.replace("box-shadow: ", "").replace(";", "") }} />
      </div>
      <Textarea value={css} readOnly aria-label="Generated box shadow CSS" className="font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton value={css} label="Copy CSS" />
        <ClearButton onClick={() => { setX(0); setY(18); setBlur(42); setSpread(-18); setOpacity(28); setInset(false); }} label="Reset" />
      </div>
    </div>
  );
}

export function FlexboxGeneratorTool() {
  const [direction, setDirection] = useState("row");
  const [justify, setJustify] = useState("center");
  const [align, setAlign] = useState("center");
  const [gap, setGap] = useState(16);
  const [wrap, setWrap] = useState("wrap");
  const css = `.container {\n  display: flex;\n  flex-direction: ${direction};\n  justify-content: ${justify};\n  align-items: ${align};\n  gap: ${gap}px;\n  flex-wrap: ${wrap};\n}`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-5">
        <Select label="Direction" value={direction} onChange={setDirection} values={["row", "row-reverse", "column", "column-reverse"]} />
        <Select label="Justify" value={justify} onChange={setJustify} values={["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"]} />
        <Select label="Align" value={align} onChange={setAlign} values={["stretch", "flex-start", "center", "flex-end", "baseline"]} />
        <NumberField label="Gap px" value={gap} onChange={setGap} min={0} />
        <Select label="Wrap" value={wrap} onChange={setWrap} values={["nowrap", "wrap", "wrap-reverse"]} />
      </div>
      <div className="min-h-60 rounded-3xl border border-border/70 bg-background/45 p-5" style={{ display: "flex", flexDirection: direction as never, justifyContent: justify, alignItems: align, gap, flexWrap: wrap as never }}>
        {[1, 2, 3, 4].map((item) => <div key={item} className="grid h-16 w-20 place-items-center rounded-2xl bg-primary/15 font-bold text-primary">{item}</div>)}
      </div>
      <Textarea value={css} readOnly aria-label="Generated flexbox CSS" className="min-h-40 font-mono text-xs" />
      <CopyButton value={css} label="Copy CSS" />
    </div>
  );
}

export function CssGridGeneratorTool() {
  const [columns, setColumns] = useState(3);
  const [rows, setRows] = useState(2);
  const [gap, setGap] = useState(16);
  const safeColumns = Math.min(12, Math.max(1, Math.round(columns)));
  const safeRows = Math.min(8, Math.max(1, Math.round(rows)));
  const css = `.grid {\n  display: grid;\n  grid-template-columns: repeat(${safeColumns}, minmax(0, 1fr));\n  grid-template-rows: repeat(${safeRows}, auto);\n  gap: ${Math.max(0, gap)}px;\n}`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="Columns" value={columns} onChange={setColumns} min={1} max={12} />
        <NumberField label="Rows" value={rows} onChange={setRows} min={1} max={8} />
        <NumberField label="Gap px" value={gap} onChange={setGap} min={0} />
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/45 p-5">
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${safeColumns}, minmax(0, 1fr))`, gap }} className="min-h-48">
          {Array.from({ length: safeColumns * safeRows }, (_, index) => <div key={index} className="grid min-h-16 place-items-center rounded-2xl bg-primary/15 font-bold text-primary">{index + 1}</div>)}
        </div>
      </div>
      <Textarea value={css} readOnly aria-label="Generated CSS grid" className="min-h-40 font-mono text-xs" />
      <CopyButton value={css} label="Copy CSS" />
    </div>
  );
}

function OutputBlock({ title, value }: { title: string; value: string }) {
  return (
    <div className="grid gap-2">
      <Label>{title}</Label>
      <Textarea value={value} readOnly className="min-h-52 font-mono text-xs" />
    </div>
  );
}

function NumberField({ label, value, onChange, min, max }: { label: string; value: number; onChange: (value: number) => void; min?: number; max?: number }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <Input type="number" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function Select({ label, value, onChange, values }: { label: string; value: string; onChange: (value: string) => void; values: string[] }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>
        {values.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
    </label>
  );
}

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const red = parseInt(clean.slice(0, 2), 16) || 0;
  const green = parseInt(clean.slice(2, 4), 16) || 0;
  const blue = parseInt(clean.slice(4, 6), 16) || 0;
  return `rgba(${red}, ${green}, ${blue}, ${Math.min(1, Math.max(0, alpha)).toFixed(2)})`;
}

function ErrorText({ message }: { message: string }) {
  return <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{message}</p>;
}
