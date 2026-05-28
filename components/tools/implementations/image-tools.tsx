"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  canvasToBlob,
  canExportImageType,
  createCanvas,
  drawImageToCanvas,
  formatFileSize,
  loadImage,
  readImageFile,
  safeFileName,
  type LoadedImageFile
} from "@/lib/client-export";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CopyButton } from "@/components/tools/copy-button";
import { ImageDownloadButton } from "@/components/tools/image-download-button";
import {
  FileDropZone,
  FileErrorMessage,
  ColorSwatchGrid,
  ImagePreviewCard,
  ImageStats,
  PrivacyNote,
  RatioPreviewCard
} from "@/components/tools/file-ui";
import { ClearButton } from "@/components/tools/clear-button";

type ImageResult = {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  mimeType: string;
};

type ExportSupport = {
  jpeg: boolean;
  png: boolean;
  webp: boolean;
};

const defaultSupport: ExportSupport = {
  jpeg: true,
  png: true,
  webp: false
};

function useExportSupport() {
  const [support, setSupport] = useState(defaultSupport);

  useEffect(() => {
    setSupport({
      jpeg: canExportImageType("image/jpeg"),
      png: canExportImageType("image/png"),
      webp: canExportImageType("image/webp")
    });
  }, []);

  return support;
}

function useResultCleanup(result: ImageResult | null) {
  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result?.url]);
}

function constrainedDimensions(width: number, height: number, maxWidth: number, maxHeight: number) {
  const safeMaxWidth = maxWidth > 0 ? maxWidth : width;
  const safeMaxHeight = maxHeight > 0 ? maxHeight : height;
  const scale = Math.min(1, safeMaxWidth / width, safeMaxHeight / height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale))
  };
}

function extensionForMime(mimeType: string) {
  if (mimeType === "image/jpeg") return "jpg";
  if (mimeType === "image/webp") return "webp";
  return "png";
}

async function exportImage(
  source: LoadedImageFile,
  width: number,
  height: number,
  mimeType: string,
  quality: number
): Promise<ImageResult> {
  const image = await loadImage(source.dataUrl);
  const canvas = drawImageToCanvas(image, width, height);
  const blob = await canvasToBlob(canvas, mimeType, quality);
  return {
    blob,
    url: URL.createObjectURL(blob),
    width,
    height,
    mimeType
  };
}

function fileStats(source: LoadedImageFile | null, result: ImageResult | null) {
  const saved =
    source && result ? Math.max(-999, Math.round(((source.size - result.blob.size) / source.size) * 100)) : 0;
  return [
    { label: "Original", value: source ? formatFileSize(source.size) : "-" },
    { label: "Output", value: result ? formatFileSize(result.blob.size) : "-" },
    { label: "Saved", value: result ? `${saved}%` : "-" },
    { label: "Size", value: result ? `${result.width} x ${result.height}` : source ? `${source.width} x ${source.height}` : "-" }
  ];
}

export function ImageCompressorTool() {
  const support = useExportSupport();
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [result, setResult] = useState<ImageResult | null>(null);
  const [quality, setQuality] = useState(0.78);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [maxHeight, setMaxHeight] = useState(1600);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  useResultCleanup(result);

  const outputType = useMemo(() => {
    if (!source) return "image/jpeg";
    if (source.type === "image/webp" && support.webp) return "image/webp";
    if (source.type === "image/png") return support.webp ? "image/webp" : "image/png";
    return "image/jpeg";
  }, [source, support.webp]);

  async function selectFile(file: File) {
    try {
      setError("");
      setResult(null);
      setSource(await readImageFile(file));
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  async function compress() {
    if (!source) {
      setError("Upload an image before compressing.");
      return;
    }
    try {
      setProcessing(true);
      setError("");
      const size = constrainedDimensions(source.width, source.height, maxWidth, maxHeight);
      const next = await exportImage(source, size.width, size.height, outputType, quality);
      setResult(next);
      toast.success("Image compressed");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Compression failed.");
    } finally {
      setProcessing(false);
    }
  }

  function clear() {
    setSource(null);
    setResult(null);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote />
      <FileDropZone
        id="image-compressor-upload"
        label="Upload image to compress"
        helper="JPG, PNG, and WebP are supported when your browser can decode them. Max 8 MB."
        onFile={selectFile}
        disabled={processing}
      />
      <FileErrorMessage message={error} />
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 sm:grid-cols-3">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Quality: {Math.round(quality * 100)}%</span>
          <input
            type="range"
            min="0.35"
            max="0.95"
            step="0.01"
            value={quality}
            onChange={(event) => setQuality(Number(event.target.value))}
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Max width</span>
          <Input type="number" min={1} value={maxWidth} onChange={(event) => setMaxWidth(Number(event.target.value))} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Max height</span>
          <Input type="number" min={1} value={maxHeight} onChange={(event) => setMaxHeight(Number(event.target.value))} />
        </label>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        Output format: {outputType.replace("image/", "").toUpperCase()}. PNG quality compression is browser-limited;
        WebP is used for PNG compression only when your browser supports WebP export.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={compress} disabled={!source || processing}>
          {processing ? "Compressing image..." : "Compress image"}
        </Button>
        <ImageDownloadButton
          blob={result?.blob}
          filename={source && result ? `${safeFileName(source.file.name, "compressed-image")}-compressed.${extensionForMime(result.mimeType)}` : "compressed-image.jpg"}
          label="Download compressed image"
          disabled={!result || processing}
          loading={processing}
        />
        <ClearButton onClick={clear} />
      </div>
      <ImageStats items={fileStats(source, result)} />
      <div className="grid gap-4 lg:grid-cols-2">
        <ImagePreviewCard title="Original" src={source?.dataUrl} alt="Original image preview" width={source?.width} height={source?.height} />
        <ImagePreviewCard title="Compressed" src={result?.url} alt="Compressed image preview" width={result?.width} height={result?.height} />
      </div>
    </div>
  );
}

export function ImageResizerTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [result, setResult] = useState<ImageResult | null>(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lockRatio, setLockRatio] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  useResultCleanup(result);

  async function selectFile(file: File) {
    try {
      setError("");
      setResult(null);
      const loaded = await readImageFile(file);
      setSource(loaded);
      setWidth(loaded.width);
      setHeight(loaded.height);
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  function updateWidth(nextWidth: number) {
    setWidth(nextWidth);
    if (source && lockRatio) setHeight(Math.max(1, Math.round((nextWidth / source.width) * source.height)));
  }

  function updateHeight(nextHeight: number) {
    setHeight(nextHeight);
    if (source && lockRatio) setWidth(Math.max(1, Math.round((nextHeight / source.height) * source.width)));
  }

  async function resize() {
    if (!source) {
      setError("Upload an image before resizing.");
      return;
    }
    if (width < 1 || height < 1 || width > 6000 || height > 6000) {
      setError("Use dimensions between 1 and 6000 pixels.");
      return;
    }
    try {
      setProcessing(true);
      setError("");
      const outputType = source.type === "image/webp" ? "image/webp" : source.type === "image/jpeg" ? "image/jpeg" : "image/png";
      setResult(await exportImage(source, width, height, outputType, 0.92));
      toast.success("Image resized");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Resize failed.");
    } finally {
      setProcessing(false);
    }
  }

  function clear() {
    setSource(null);
    setResult(null);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote />
      <FileDropZone id="image-resizer-upload" label="Upload image to resize" helper="Resize locally with canvas. Max 8 MB." onFile={selectFile} disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 sm:grid-cols-[1fr_1fr_auto]">
        <div className="grid gap-2">
          <Label htmlFor="resize-width">New width</Label>
          <Input id="resize-width" type="number" min={1} max={6000} value={width} onChange={(event) => updateWidth(Number(event.target.value))} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="resize-height">New height</Label>
          <Input id="resize-height" type="number" min={1} max={6000} value={height} onChange={(event) => updateHeight(Number(event.target.value))} />
        </div>
        <label className="flex items-center gap-2 self-end rounded-full border border-border bg-background/60 px-4 py-2 text-sm font-semibold">
          <input type="checkbox" checked={lockRatio} onChange={(event) => setLockRatio(event.target.checked)} />
          Lock ratio
        </label>
      </div>
      {source ? <p className="text-sm text-muted-foreground">Current size: {source.width} x {source.height}px</p> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={resize} disabled={!source || processing}>
          {processing ? "Resizing image..." : "Resize image"}
        </Button>
        <ImageDownloadButton
          blob={result?.blob}
          filename={source && result ? `${safeFileName(source.file.name, "resized-image")}-resized.${extensionForMime(result.mimeType)}` : "resized-image.png"}
          label="Download resized image"
          disabled={!result || processing}
          loading={processing}
        />
        <ClearButton onClick={clear} />
      </div>
      <ImageStats items={fileStats(source, result)} />
      <div className="grid gap-4 lg:grid-cols-2">
        <ImagePreviewCard title="Original" src={source?.dataUrl} alt="Original image preview" width={source?.width} height={source?.height} />
        <ImagePreviewCard title="Resized" src={result?.url} alt="Resized image preview" width={result?.width} height={result?.height} />
      </div>
    </div>
  );
}

export function ImageConverterTool() {
  const support = useExportSupport();
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [result, setResult] = useState<ImageResult | null>(null);
  const [format, setFormat] = useState("image/jpeg");
  const [quality, setQuality] = useState(0.9);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  useResultCleanup(result);

  const formatSupported = format === "image/jpeg" ? support.jpeg : format === "image/webp" ? support.webp : support.png;

  async function selectFile(file: File) {
    try {
      setError("");
      setResult(null);
      setSource(await readImageFile(file));
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  async function convert() {
    if (!source) {
      setError("Upload an image before converting.");
      return;
    }
    if (!formatSupported) {
      setError("This browser does not appear to support exporting that format.");
      return;
    }
    try {
      setProcessing(true);
      setError("");
      setResult(await exportImage(source, source.width, source.height, format, quality));
      toast.success("Image converted");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed.");
    } finally {
      setProcessing(false);
    }
  }

  function clear() {
    setSource(null);
    setResult(null);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote>
        Your image is converted in your browser. WebP/JPG/PNG export support depends on the browser, and remote uploads are
        not used.
      </PrivacyNote>
      <FileDropZone id="image-converter-upload" label="Upload image to convert" helper="JPG, PNG, and WebP input are supported when your browser can read them. Max 8 MB." onFile={selectFile} disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Output format</span>
          <select
            value={format}
            onChange={(event) => setFormat(event.target.value)}
            className="h-11 rounded-full border border-input bg-background px-4 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="image/jpeg">JPG {support.jpeg ? "" : "(unsupported)"}</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP {support.webp ? "" : "(unsupported)"}</option>
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Quality: {Math.round(quality * 100)}%</span>
          <input
            type="range"
            min="0.35"
            max="0.98"
            step="0.01"
            value={quality}
            disabled={format === "image/png"}
            onChange={(event) => setQuality(Number(event.target.value))}
          />
        </label>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        PNG export is lossless and ignores quality. JPG may remove transparency. WebP export is shown only when the
        browser reports support.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={convert} disabled={!source || processing || !formatSupported}>
          {processing ? "Converting image..." : "Convert image"}
        </Button>
        <ImageDownloadButton
          blob={result?.blob}
          filename={source && result ? `${safeFileName(source.file.name, "converted-image")}.${extensionForMime(result.mimeType)}` : "converted-image.png"}
          label="Download converted image"
          disabled={!result || processing}
          loading={processing}
        />
        <ClearButton onClick={clear} />
      </div>
      <ImageStats
        items={[
          { label: "Original format", value: source ? source.type.replace("image/", "").toUpperCase() : "-" },
          { label: "Output format", value: result ? result.mimeType.replace("image/", "").toUpperCase() : format.replace("image/", "").toUpperCase() },
          { label: "Original size", value: source ? formatFileSize(source.size) : "-" },
          { label: "Output size", value: result ? formatFileSize(result.blob.size) : "-" }
        ]}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <ImagePreviewCard title="Original" src={source?.dataUrl} alt="Original image preview" width={source?.width} height={source?.height} />
        <ImagePreviewCard title="Converted" src={result?.url} alt="Converted image preview" width={result?.width} height={result?.height} />
      </div>
    </div>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function drawCroppedCanvas(sourceImage: HTMLImageElement, x: number, y: number, width: number, height: number) {
  const canvas = createCanvas(width, height);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not supported in this browser.");
  context.drawImage(sourceImage, x, y, width, height, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export function ImageCropperTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [result, setResult] = useState<ImageResult | null>(null);
  const [ratio, setRatio] = useState("free");
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 600, height: 400 });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  useResultCleanup(result);

  async function selectFile(file: File) {
    try {
      setError("");
      setResult(null);
      const loaded = await readImageFile(file);
      setSource(loaded);
      setCrop({ x: 0, y: 0, width: loaded.width, height: loaded.height });
      setRatio("free");
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  function updateRatio(nextRatio: string) {
    setRatio(nextRatio);
    if (!source || nextRatio === "free") return;
    const numericRatio = Number(nextRatio);
    const nextHeight = clamp(Math.round(crop.width / numericRatio), 1, source.height - crop.y);
    setCrop((current) => ({ ...current, height: nextHeight }));
  }

  function updateCrop(patch: Partial<typeof crop>) {
    if (!source) {
      setCrop((current) => ({ ...current, ...patch }));
      return;
    }
    setCrop((current) => {
      const next = { ...current, ...patch };
      if (ratio !== "free" && "width" in patch) next.height = Math.round(next.width / Number(ratio));
      if (ratio !== "free" && "height" in patch) next.width = Math.round(next.height * Number(ratio));
      next.x = clamp(Math.round(next.x), 0, source.width - 1);
      next.y = clamp(Math.round(next.y), 0, source.height - 1);
      next.width = clamp(Math.round(next.width), 1, source.width - next.x);
      next.height = clamp(Math.round(next.height), 1, source.height - next.y);
      return next;
    });
  }

  async function cropImage() {
    if (!source) {
      setError("Upload an image before cropping.");
      return;
    }
    try {
      setProcessing(true);
      setError("");
      const image = await loadImage(source.dataUrl);
      const canvas = drawCroppedCanvas(image, crop.x, crop.y, crop.width, crop.height);
      const outputType = source.type === "image/jpeg" ? "image/jpeg" : "image/png";
      const blob = await canvasToBlob(canvas, outputType, 0.92);
      setResult({
        blob,
        url: URL.createObjectURL(blob),
        width: canvas.width,
        height: canvas.height,
        mimeType: outputType
      });
      toast.success("Image cropped");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Crop failed.");
    } finally {
      setProcessing(false);
    }
  }

  function clear() {
    setSource(null);
    setResult(null);
    setError("");
    setCrop({ x: 0, y: 0, width: 600, height: 400 });
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote />
      <FileDropZone id="image-cropper-upload" label="Upload image to crop" helper="Numeric crop controls keep this stable on desktop and mobile. Max 8 MB." onFile={selectFile} disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-5">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Aspect ratio</span>
          <select
            value={ratio}
            onChange={(event) => updateRatio(event.target.value)}
            className="h-11 rounded-full border border-input bg-background px-4 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="free">Free</option>
            <option value="1">1:1</option>
            <option value={String(16 / 9)}>16:9</option>
            <option value={String(4 / 5)}>4:5</option>
            <option value={String(9 / 16)}>9:16</option>
          </select>
        </label>
        {(["x", "y", "width", "height"] as const).map((field) => (
          <label key={field} className="grid gap-2">
            <span className="text-sm font-semibold">{field.toUpperCase()}</span>
            <Input
              type="number"
              min={field === "width" || field === "height" ? 1 : 0}
              value={crop[field]}
              onChange={(event) => updateCrop({ [field]: Number(event.target.value) })}
            />
          </label>
        ))}
      </div>
      {source ? <p className="text-sm text-muted-foreground">Image size: {source.width} x {source.height}px. Keep crop values inside this image area.</p> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={cropImage} disabled={!source || processing}>
          {processing ? "Cropping image..." : "Crop image"}
        </Button>
        <ImageDownloadButton
          blob={result?.blob}
          filename={source && result ? `${safeFileName(source.file.name, "cropped-image")}-cropped.${extensionForMime(result.mimeType)}` : "cropped-image.png"}
          label="Download cropped image"
          disabled={!result || processing}
          loading={processing}
        />
        <ClearButton onClick={clear} />
      </div>
      <ImageStats items={fileStats(source, result)} />
      <div className="grid gap-4 lg:grid-cols-2">
        <CropPreviewCard source={source} crop={crop} />
        <ImagePreviewCard title="Cropped result" src={result?.url} alt="Cropped image preview" width={result?.width} height={result?.height} />
      </div>
    </div>
  );
}

function CropPreviewCard({
  source,
  crop
}: {
  source: LoadedImageFile | null;
  crop: { x: number; y: number; width: number; height: number };
}) {
  if (!source) {
    return <ImagePreviewCard title="Original with crop guide" alt="Original image crop guide" />;
  }

  const left = clamp((crop.x / source.width) * 100, 0, 100);
  const top = clamp((crop.y / source.height) * 100, 0, 100);
  const width = clamp((crop.width / source.width) * 100, 0, 100 - left);
  const height = clamp((crop.height / source.height) * 100, 0, 100 - top);

  return (
    <div className="rounded-3xl border border-border/70 bg-background/45 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold">Original with crop guide</h3>
        <span className="rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-semibold text-muted-foreground">
          {crop.width} x {crop.height}
        </span>
      </div>
      <div className="flex min-h-[12rem] items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-white/70 p-2 dark:bg-black/30">
        <div
          className="relative w-full max-w-full overflow-hidden rounded-xl"
          style={{ aspectRatio: `${source.width} / ${source.height}` }}
        >
          <Image
            src={source.dataUrl}
            alt="Original image with crop rectangle"
            fill
            unoptimized
            className="object-contain"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div
            className="absolute border-2 border-primary bg-primary/10 shadow-[0_0_0_999px_rgba(0,0,0,0.28)]"
            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
          >
            <span className="absolute left-2 top-2 rounded-full bg-background/90 px-2 py-1 text-[11px] font-bold text-foreground shadow">
              Crop area
            </span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        The highlighted rectangle reflects the numeric crop values. Adjust X, Y, width, and height to move or resize it.
      </p>
    </div>
  );
}

type FaviconOutput = {
  size: number;
  blob: Blob;
  url: string;
};

export function FaviconGeneratorTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [icons, setIcons] = useState<FaviconOutput[]>([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      icons.forEach((icon) => URL.revokeObjectURL(icon.url));
    };
  }, [icons]);

  const snippet = `<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png">\n<link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">`;

  async function selectFile(file: File) {
    try {
      setError("");
      setIcons([]);
      setSource(await readImageFile(file));
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  async function generate() {
    if (!source) {
      setError("Upload an image before generating favicons.");
      return;
    }
    try {
      setProcessing(true);
      setError("");
      const image = await loadImage(source.dataUrl);
      const next: FaviconOutput[] = [];
      for (const size of [16, 32, 48, 180]) {
        const canvas = drawImageToCanvas(image, size, size);
        const blob = await canvasToBlob(canvas, "image/png", 1);
        next.push({ size, blob, url: URL.createObjectURL(blob) });
      }
      setIcons(next);
      toast.success("Favicons generated");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Favicon generation failed.");
    } finally {
      setProcessing(false);
    }
  }

  function clear() {
    setSource(null);
    setIcons([]);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote />
      <FileDropZone id="favicon-upload" label="Upload image for favicon" helper="Use a square source image when possible. Favicons are generated locally as PNG files." onFile={selectFile} disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate} disabled={!source || processing}>
          {processing ? "Generating icons..." : "Generate favicons"}
        </Button>
        <ClearButton onClick={clear} />
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_1.1fr]">
        <ImagePreviewCard title="Source image" src={source?.dataUrl} alt="Favicon source preview" width={source?.width} height={source?.height} />
        <div className="rounded-3xl border border-border/70 bg-background/45 p-4">
          <h3 className="font-bold">Generated icons</h3>
          {icons.length ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {icons.map((icon) => (
                <div key={icon.size} className="rounded-2xl border border-border/60 bg-background/50 p-3">
                  <div className="flex h-20 items-center justify-center rounded-xl bg-white dark:bg-black/30">
                    <Image
                      src={icon.url}
                      alt={`${icon.size}px favicon`}
                      width={icon.size}
                      height={icon.size}
                      unoptimized
                      className="rounded-md"
                    />
                  </div>
                  <ImageDownloadButton
                    blob={icon.blob}
                    filename={icon.size === 180 ? "apple-touch-icon.png" : `favicon-${icon.size}x${icon.size}.png`}
                    label={`Download ${icon.size}x${icon.size}`}
                    className="mt-3 w-full"
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">Generate icons to preview and download favicon sizes.</p>
          )}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="favicon-snippet">Recommended HTML snippet</Label>
        <Textarea id="favicon-snippet" value={snippet} readOnly className="min-h-28 font-mono text-xs" />
        <CopyButton value={snippet} label="Copy HTML snippet" />
      </div>
    </div>
  );
}

export function ImageToBase64Tool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [error, setError] = useState("");

  const dataUrl = source?.dataUrl ?? "";
  const base64 = dataUrl.includes(",") ? dataUrl.split(",")[1] ?? "" : "";
  const largeWarning = dataUrl.length > 500_000;

  async function selectFile(file: File) {
    try {
      setError("");
      setSource(await readImageFile(file));
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  function clear() {
    setSource(null);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote>Conversion happens in your browser with FileReader. The image is not uploaded or saved by MH Tools.</PrivacyNote>
      <FileDropZone id="image-base64-upload" label="Upload image to convert" helper="Convert JPG, PNG, or WebP to a Base64 data URL. Max 8 MB." onFile={selectFile} />
      <FileErrorMessage message={error} />
      {largeWarning ? (
        <div className="rounded-2xl border border-primary/25 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
          This output is large. Base64 can be much bigger than the original file, so use it only when a data URL is really needed.
        </div>
      ) : null}
      <ImageStats
        items={[
          { label: "Original size", value: source ? formatFileSize(source.size) : "-" },
          { label: "Image size", value: source ? `${source.width} x ${source.height}` : "-" },
          { label: "Data URL length", value: dataUrl ? dataUrl.length.toLocaleString() : "-" },
          { label: "Base64 length", value: base64 ? base64.length.toLocaleString() : "-" }
        ]}
      />
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <ImagePreviewCard title="Preview" src={source?.dataUrl} alt="Base64 image preview" width={source?.width} height={source?.height} />
        <div className="grid gap-2">
          <Label htmlFor="base64-output">Base64 data URL</Label>
          <Textarea id="base64-output" value={dataUrl} readOnly className="min-h-72 font-mono text-xs" />
          <div className="flex flex-wrap gap-2">
            <CopyButton value={base64} label="Copy Base64" />
            <CopyButton value={dataUrl} label="Copy data URL" />
            <ClearButton onClick={clear} />
          </div>
        </div>
      </div>
    </div>
  );
}

function toHex(value: number) {
  return value.toString(16).padStart(2, "0");
}

function extractPalette(image: HTMLImageElement, colorCount: number) {
  const sampleSize = 140;
  const scale = Math.min(1, sampleSize / image.width, sampleSize / image.height);
  const canvas = drawImageToCanvas(image, Math.max(1, image.width * scale), Math.max(1, image.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not supported in this browser.");
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();

  for (let index = 0; index < pixels.length; index += 16) {
    const alpha = pixels[index + 3];
    if (alpha < 128) continue;
    const r = pixels[index];
    const g = pixels[index + 1];
    const b = pixels[index + 2];
    const key = `${Math.round(r / 32)}-${Math.round(g / 32)}-${Math.round(b / 32)}`;
    const bucket = buckets.get(key) ?? { r: 0, g: 0, b: 0, count: 0 };
    bucket.r += r;
    bucket.g += g;
    bucket.b += b;
    bucket.count += 1;
    buckets.set(key, bucket);
  }

  return [...buckets.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, colorCount)
    .map((bucket) => {
      const r = Math.round(bucket.r / bucket.count);
      const g = Math.round(bucket.g / bucket.count);
      const b = Math.round(bucket.b / bucket.count);
      return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
    });
}

export function ColorPaletteExtractorTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [colorCount, setColorCount] = useState(6);
  const [colors, setColors] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  async function selectFile(file: File) {
    try {
      setError("");
      setColors([]);
      setSource(await readImageFile(file));
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  async function generatePalette() {
    if (!source) {
      setError("Upload an image before extracting colors.");
      return;
    }
    try {
      setProcessing(true);
      setError("");
      const image = await loadImage(source.dataUrl);
      setColors(extractPalette(image, colorCount));
      toast.success("Palette extracted");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not extract colors from this image.");
    } finally {
      setProcessing(false);
    }
  }

  function clear() {
    setSource(null);
    setColors([]);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <PrivacyNote>This tool samples image pixels in your browser. Colors are approximate but useful for quick palettes.</PrivacyNote>
      <FileDropZone id="palette-upload" label="Upload image for palette" helper="Extract dominant colors from JPG, PNG, or WebP. Max 8 MB." onFile={selectFile} disabled={processing} />
      <FileErrorMessage message={error} />
      <div className="flex flex-wrap items-end gap-3 rounded-3xl border border-border/70 bg-background/45 p-4">
        <label className="grid min-w-40 gap-2">
          <span className="text-sm font-semibold">Number of colors</span>
          <select
            value={colorCount}
            onChange={(event) => setColorCount(Number(event.target.value))}
            className="h-11 rounded-full border border-input bg-background px-4 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
          >
            {[4, 6, 8, 10].map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </label>
        <Button type="button" onClick={generatePalette} disabled={!source || processing}>
          {processing ? "Extracting colors..." : "Extract palette"}
        </Button>
        <CopyButton value={colors.join(" ")} label="Copy all colors" />
        <ClearButton onClick={clear} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <ImagePreviewCard title="Image preview" src={source?.dataUrl} alt="Palette source preview" width={source?.width} height={source?.height} />
        <div className="rounded-3xl border border-border/70 bg-background/45 p-4">
          <h3 className="mb-4 font-bold">Dominant colors</h3>
          {colors.length ? <ColorSwatchGrid colors={colors} /> : <p className="text-sm text-muted-foreground">Extract a palette to see color swatches and HEX values.</p>}
        </div>
      </div>
    </div>
  );
}

export function SocialMediaThumbnailPreviewTool() {
  const [source, setSource] = useState<LoadedImageFile | null>(null);
  const [remoteUrl, setRemoteUrl] = useState("");
  const [activeRemoteUrl, setActiveRemoteUrl] = useState("");
  const [remoteFailed, setRemoteFailed] = useState(false);
  const [error, setError] = useState("");

  const previewSrc = source?.dataUrl || (remoteFailed ? "" : activeRemoteUrl);

  useEffect(() => {
    setRemoteFailed(false);
    if (!activeRemoteUrl || source) return;

    let cancelled = false;
    const remoteImage = new window.Image();
    remoteImage.onload = () => {
      if (!cancelled) setRemoteFailed(false);
    };
    remoteImage.onerror = () => {
      if (!cancelled) setRemoteFailed(true);
    };
    remoteImage.src = activeRemoteUrl;

    return () => {
      cancelled = true;
    };
  }, [activeRemoteUrl, source]);

  async function selectFile(file: File) {
    try {
      setError("");
      setActiveRemoteUrl("");
      setRemoteFailed(false);
      setRemoteUrl("");
      setSource(await readImageFile(file));
    } catch (err) {
      setSource(null);
      setError(err instanceof Error ? err.message : "Could not read this image.");
    }
  }

  function useRemoteUrl() {
    try {
      const trimmed = remoteUrl.trim();
      if (trimmed.length > 1000) throw new Error("Keep remote image URLs under 1000 characters.");
      const parsed = new URL(trimmed);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Use an http or https image URL.");
      setSource(null);
      setActiveRemoteUrl(parsed.toString());
      setRemoteFailed(false);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enter a valid image URL.");
    }
  }

  function clear() {
    setSource(null);
    setRemoteUrl("");
    setActiveRemoteUrl("");
    setRemoteFailed(false);
    setError("");
  }

  const cards = [
    ["YouTube thumbnail", "16:9", "Best for video covers and widescreen previews."],
    ["Instagram square", "1:1", "Useful for square feed checks."],
    ["Instagram portrait", "4:5", "Common portrait feed crop."],
    ["Story / Reel", "9:16", "Vertical story and reel preview."],
    ["Twitter/X card", "1.91:1", "Approximate large summary card crop."],
    ["LinkedIn card", "1.91:1", "Approximate shared link card crop."]
  ] as const;

  return (
    <div className="grid gap-6">
      <PrivacyNote>
        Local uploads stay in your browser. Remote URL preview is optional and may be blocked or behave differently
        depending on the image host and browser policies.
      </PrivacyNote>
      <FileDropZone id="thumbnail-upload" label="Upload image for thumbnail preview" helper="Local upload is the most reliable way to preview crops. Max 8 MB." onFile={selectFile} />
      <div className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-[1fr_auto]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Optional remote image URL</span>
          <Input
            value={remoteUrl}
            maxLength={1000}
            onChange={(event) => setRemoteUrl(event.target.value)}
            placeholder="https://your-site.com/image.jpg"
          />
          <span className="text-xs leading-5 text-muted-foreground">
            Remote URL preview is optional. Some hosts block previews, hotlinking, or browser image loading; local upload
            is more reliable.
          </span>
        </label>
        <Button type="button" variant="outline" className="self-end" onClick={useRemoteUrl}>
          Preview URL
        </Button>
      </div>
      <FileErrorMessage message={error} />
      <FileErrorMessage message={remoteFailed ? "This remote image could not load in the browser preview. Try a local upload or another image URL." : ""} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {source ? `Source: ${source.width} x ${source.height}px, ${formatFileSize(source.size)}` : activeRemoteUrl ? "Showing remote URL preview." : "Upload or enter an image URL to preview common crops."}
        </p>
        <ClearButton onClick={clear} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map(([title, ratio, note]) => (
          <RatioPreviewCard key={title} title={title} ratio={ratio} note={note} src={previewSrc} />
        ))}
      </div>
    </div>
  );
}
