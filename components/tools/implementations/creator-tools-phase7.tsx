"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { FileDropZone, FileErrorMessage, PrivacyNote } from "@/components/tools/file-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  canvasToBlob,
  createCanvas,
  downloadBlob,
  formatFileSize,
  loadImage,
  readImageFile,
  safeFileName,
  type LoadedImageFile
} from "@/lib/client-export";

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

export function AspectRatioCalculatorTool() {
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);
  const [resizeWidth, setResizeWidth] = useState(1280);
  const divisor = gcd(width || 1, height || 1);
  const ratio = `${Math.round(width / divisor)}:${Math.round(height / divisor)}`;
  const resizeHeight = width > 0 && height > 0 ? Math.round((resizeWidth * height) / width) : 0;
  const result = `${width} x ${height} = ${ratio}\n${resizeWidth}px wide keeps ${resizeHeight}px height`;
  const presets = [
    ["16:9", 1920, 1080],
    ["9:16", 1080, 1920],
    ["1:1", 1080, 1080],
    ["4:5", 1080, 1350],
    ["3:2", 1500, 1000],
    ["21:9", 2560, 1080]
  ] as const;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="Width" value={width} onChange={setWidth} min={1} />
        <NumberField label="Height" value={height} onChange={setHeight} min={1} />
        <NumberField label="Resize by width" value={resizeWidth} onChange={setResizeWidth} min={1} />
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map(([label, nextWidth, nextHeight]) => (
          <Button key={label} type="button" variant="outline" size="sm" onClick={() => { setWidth(nextWidth); setHeight(nextHeight); }}>
            {label}
          </Button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Simplified ratio" value={ratio} />
        <Stat label="New size" value={`${resizeWidth} x ${resizeHeight}`} />
        <Stat label="Pixels" value={(width * height).toLocaleString()} />
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/45 p-5">
        <div className="mx-auto grid max-w-md place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-center font-bold text-primary" style={{ aspectRatio: `${width || 1} / ${height || 1}` }}>
          {ratio}
        </div>
      </div>
      <CopyButton value={result} label="Copy result" />
    </div>
  );
}

export function ThumbnailTextPreviewTool() {
  const [text, setText] = useState("Fast Tools for Busy Creators");
  const [ratio, setRatio] = useState("16 / 9");
  const [background, setBackground] = useState("linear-gradient(135deg, #f8f1df, #d8b25c)");
  const tooLong = text.length > (ratio === "9 / 16" ? 34 : 48);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Thumbnail text</span>
          <Input value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Ratio</span>
          <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={ratio} onChange={(event) => setRatio(event.target.value)}>
            <option value="16 / 9">YouTube 16:9</option>
            <option value="9 / 16">Reel/Story 9:16</option>
            <option value="1 / 1">Square 1:1</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          ["Ivory gold", "linear-gradient(135deg, #f8f1df, #d8b25c)"],
          ["Charcoal gold", "linear-gradient(135deg, #171513, #b38b39)"],
          ["Clean blue", "linear-gradient(135deg, #e8f1ff, #6d9ee8)"]
        ].map(([label, value]) => (
          <Button key={label} type="button" variant="outline" size="sm" onClick={() => setBackground(value)}>{label}</Button>
        ))}
      </div>
      {tooLong ? <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">Text may be too long for a readable thumbnail. Try fewer words.</div> : null}
      <div className="rounded-3xl border border-border/70 bg-background/45 p-5">
        <div className="mx-auto flex max-w-2xl items-center justify-center rounded-3xl border border-white/40 p-6 text-center shadow-soft" style={{ aspectRatio: ratio, background }}>
          <p className="text-balance text-[clamp(1.4rem,7vw,4rem)] font-black uppercase leading-tight text-stone-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.55)]">
            {text || "Your title"}
          </p>
        </div>
      </div>
      <CopyButton value={text} label="Copy text" />
    </div>
  );
}

type Position = "top-left" | "top-right" | "center" | "bottom-left" | "bottom-right";

export function ImageWatermarkTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [watermark, setWatermark] = useState("MH Tools");
  const [position, setPosition] = useState<Position>("bottom-right");
  const [opacity, setOpacity] = useState(55);
  const [fontSize, setFontSize] = useState(42);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => () => {
    if (outputUrl) URL.revokeObjectURL(outputUrl);
  }, [outputUrl]);

  async function handleFile(file: File) {
    try {
      setError("");
      const loaded = await readImageFile(file);
      setSource(loaded);
      setOutputBlob(null);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputUrl("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read this image.");
    }
  }

  async function generate() {
    if (!source) {
      setError("Upload an image first.");
      return;
    }
    if (!watermark.trim()) {
      setError("Enter watermark text.");
      return;
    }
    setProcessing(true);
    try {
      const image = await loadImage(source.dataUrl);
      const canvas = createCanvas(source.width, source.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is not supported in this browser.");
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = opacity / 100;
      ctx.font = `700 ${fontSize}px sans-serif`;
      ctx.fillStyle = "white";
      ctx.strokeStyle = "rgba(0,0,0,0.55)";
      ctx.lineWidth = Math.max(2, fontSize / 12);
      const metrics = ctx.measureText(watermark);
      const padding = Math.max(24, fontSize * 0.75);
      const coords = getTextPosition(position, canvas.width, canvas.height, metrics.width, fontSize, padding);
      ctx.strokeText(watermark, coords.x, coords.y);
      ctx.fillText(watermark, coords.x, coords.y);
      const blob = await canvasToBlob(canvas, source.type === "image/png" ? "image/png" : "image/jpeg", 0.9);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputBlob(blob);
      setOutputUrl(URL.createObjectURL(blob));
      toast.success("Watermark preview generated");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not generate watermark.");
    } finally {
      setProcessing(false);
    }
  }

  function download() {
    if (!outputBlob || !source) return;
    downloadBlob(outputBlob, `${safeFileName(source.file.name, "watermarked-image")}-watermarked.jpg`);
  }

  function reset() {
    setSource(null);
    setOutputBlob(null);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputUrl("");
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote />
      <FileDropZone id="watermark-upload" onFile={handleFile} helper="Upload JPG, PNG, or WebP under 8 MB." disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="grid gap-4 md:grid-cols-4">
        <label className="grid gap-2 md:col-span-2">
          <span className="text-sm font-semibold">Watermark text</span>
          <Input value={watermark} onChange={(event) => setWatermark(event.target.value)} maxLength={80} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Position</span>
          <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={position} onChange={(event) => setPosition(event.target.value as Position)}>
            <option value="top-left">Top left</option>
            <option value="top-right">Top right</option>
            <option value="center">Center</option>
            <option value="bottom-left">Bottom left</option>
            <option value="bottom-right">Bottom right</option>
          </select>
        </label>
        <NumberField label="Font size" value={fontSize} onChange={setFontSize} min={12} max={160} />
      </div>
      <label className="grid gap-2">
        <span className="text-sm font-semibold">Opacity: {opacity}%</span>
        <input type="range" min={10} max={100} value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} />
      </label>
      <PreviewGrid source={source?.dataUrl} output={outputUrl} sourceMeta={source ? `${source.width} x ${source.height} - ${formatFileSize(source.size)}` : ""} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate} disabled={processing || !source}>{processing ? "Generating..." : "Generate preview"}</Button>
        <Button type="button" variant="outline" onClick={download} disabled={!outputBlob}>Download image</Button>
        <ClearButton onClick={reset} label="Reset" />
      </div>
    </div>
  );
}

export function MemeTextMakerTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [topText, setTopText] = useState("TOP TEXT");
  const [bottomText, setBottomText] = useState("BOTTOM TEXT");
  const [fontSize, setFontSize] = useState(54);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => () => {
    if (outputUrl) URL.revokeObjectURL(outputUrl);
  }, [outputUrl]);

  async function handleFile(file: File) {
    try {
      setError("");
      setSource(await readImageFile(file));
      setOutputBlob(null);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputUrl("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read this image.");
    }
  }

  async function generate() {
    if (!source) {
      setError("Upload an image first.");
      return;
    }
    setProcessing(true);
    try {
      const image = await loadImage(source.dataUrl);
      const canvas = createCanvas(source.width, source.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is not supported in this browser.");
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      ctx.textAlign = "center";
      ctx.fillStyle = "white";
      ctx.strokeStyle = "black";
      ctx.lineWidth = Math.max(4, fontSize / 10);
      ctx.font = `900 ${fontSize}px Impact, Arial Black, sans-serif`;
      drawMemeLine(ctx, topText, canvas.width / 2, fontSize + 18, canvas.width * 0.92);
      drawMemeLine(ctx, bottomText, canvas.width / 2, canvas.height - 24, canvas.width * 0.92);
      const blob = await canvasToBlob(canvas, "image/jpeg", 0.92);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputBlob(blob);
      setOutputUrl(URL.createObjectURL(blob));
      toast.success("Meme preview generated");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not generate image.");
    } finally {
      setProcessing(false);
    }
  }

  function reset() {
    setSource(null);
    setOutputBlob(null);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputUrl("");
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote>Your image is processed locally. Keep meme text clean and family-friendly.</PrivacyNote>
      <FileDropZone id="meme-upload" onFile={handleFile} helper="Upload an image under 8 MB." disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="grid gap-4 md:grid-cols-3">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Top text</span>
          <Input value={topText} maxLength={80} onChange={(event) => setTopText(event.target.value.toUpperCase())} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Bottom text</span>
          <Input value={bottomText} maxLength={80} onChange={(event) => setBottomText(event.target.value.toUpperCase())} />
        </label>
        <NumberField label="Font size" value={fontSize} onChange={setFontSize} min={18} max={180} />
      </div>
      <PreviewGrid source={source?.dataUrl} output={outputUrl} sourceMeta={source ? `${source.width} x ${source.height}` : ""} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate} disabled={processing || !source}>{processing ? "Generating..." : "Generate meme"}</Button>
        <Button type="button" variant="outline" onClick={() => outputBlob && downloadBlob(outputBlob, "mh-tools-meme.jpg")} disabled={!outputBlob}>Download image</Button>
        <ClearButton onClick={reset} label="Reset" />
      </div>
    </div>
  );
}

export function ColorContrastCheckerTool() {
  const [foreground, setForeground] = useState("#1f1a13");
  const [background, setBackground] = useState("#f8f1df");
  const ratio = contrastRatio(foreground, background);
  const result = `Foreground: ${foreground}\nBackground: ${background}\nContrast ratio: ${ratio.toFixed(2)}:1\nAA normal: ${ratio >= 4.5 ? "Pass" : "Fail"}\nAA large: ${ratio >= 3 ? "Pass" : "Fail"}\nAAA normal: ${ratio >= 7 ? "Pass" : "Fail"}\nAAA large: ${ratio >= 4.5 ? "Pass" : "Fail"}`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <ColorInput label="Foreground" value={foreground} onChange={setForeground} />
        <ColorInput label="Background" value={background} onChange={setBackground} />
      </div>
      <div className="rounded-3xl border border-border/70 p-6" style={{ color: foreground, background }}>
        <p className="text-sm font-semibold">Preview sample</p>
        <p className="mt-3 text-2xl font-bold">Readable design starts with contrast.</p>
        <p className="mt-2 text-sm">This sample uses your selected foreground and background colors.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Ratio" value={`${ratio.toFixed(2)}:1`} />
        <Stat label="AA normal" value={ratio >= 4.5 ? "Pass" : "Fail"} />
        <Stat label="AA large" value={ratio >= 3 ? "Pass" : "Fail"} />
        <Stat label="AAA normal" value={ratio >= 7 ? "Pass" : "Fail"} />
        <Stat label="AAA large" value={ratio >= 4.5 ? "Pass" : "Fail"} />
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={foreground} label="Copy foreground" />
        <CopyButton value={background} label="Copy background" />
        <CopyButton value={result} label="Copy result" />
      </div>
    </div>
  );
}

function NumberField({ label, value, onChange, min = 0, max }: { label: string; value: number; onChange: (value: number) => void; min?: number; max?: number }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <Input id={id} type="number" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-2 text-lg font-bold">{value}</p>
    </div>
  );
}

function PreviewGrid({ source, output, sourceMeta }: { source?: string; output?: string; sourceMeta?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Preview title="Original" src={source} meta={sourceMeta} />
      <Preview title="Result" src={output} meta={output ? "Ready" : "Generate preview"} />
    </div>
  );
}

function Preview({ title, src, meta }: { title: string; src?: string; meta?: string }) {
  return (
    <div className="rounded-3xl border border-border/70 bg-background/45 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold">{title}</h3>
        {meta ? <span className="text-xs text-muted-foreground">{meta}</span> : null}
      </div>
      <div className="flex min-h-60 items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-white/70 p-2 dark:bg-black/30">
        {src ? <Image src={src} alt={`${title} preview`} width={900} height={600} unoptimized className="max-h-96 w-auto max-w-full rounded-xl object-contain" /> : <p className="text-sm text-muted-foreground">No preview yet.</p>}
      </div>
    </div>
  );
}

function getTextPosition(position: Position, width: number, height: number, textWidth: number, fontSize: number, padding: number) {
  if (position === "top-left") return { x: padding, y: padding + fontSize };
  if (position === "top-right") return { x: width - textWidth - padding, y: padding + fontSize };
  if (position === "center") return { x: (width - textWidth) / 2, y: height / 2 };
  if (position === "bottom-left") return { x: padding, y: height - padding };
  return { x: width - textWidth - padding, y: height - padding };
}

function drawMemeLine(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number) {
  const clean = text.trim();
  if (!clean) return;
  ctx.strokeText(clean, x, y, maxWidth);
  ctx.fillText(clean, x, y, maxWidth);
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <div className="grid grid-cols-[4rem_1fr] gap-2">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} className="h-10 w-full rounded-xl border border-border bg-background" aria-label={`${label} color picker`} />
        <Input value={value} onChange={(event) => onChange(event.target.value)} className="font-mono" />
      </div>
    </label>
  );
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(clean)) return [0, 0, 0];
  return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
}

function luminance(hex: string) {
  const [red, green, blue] = hexToRgb(hex).map((value) => {
    const next = value / 255;
    return next <= 0.03928 ? next / 12.92 : ((next + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(foreground: string, background: string) {
  const first = luminance(foreground);
  const second = luminance(background);
  const light = Math.max(first, second);
  const dark = Math.min(first, second);
  return (light + 0.05) / (dark + 0.05);
}
