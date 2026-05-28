"use client";

import Image from "next/image";
import { AlertCircle, FileUp, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/tools/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FileDropZone({
  id,
  accept = "image/*",
  label = "Upload image",
  helper = "Choose an image from this device.",
  disabled,
  onFile
}: {
  id: string;
  accept?: string;
  label?: string;
  helper?: string;
  disabled?: boolean;
  onFile: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function pickFile(file?: File) {
    if (!file) return;
    onFile(file);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        pickFile(event.dataTransfer.files?.[0]);
      }}
      className={cn(
        "rounded-3xl border border-dashed border-primary/35 bg-background/50 p-5 transition",
        dragging && "border-primary bg-primary/10",
        disabled && "opacity-60"
      )}
    >
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => pickFile(event.target.files?.[0])}
      />
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
          <FileUp className="h-6 w-6" />
        </span>
        <div>
          <label htmlFor={id} className="block cursor-pointer text-base font-bold">
            {label}
          </label>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{helper}</p>
        </div>
        <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => inputRef.current?.click()}>
          Choose file
        </Button>
      </div>
    </div>
  );
}

export function ImagePreviewCard({
  title,
  src,
  alt,
  width,
  height,
  meta
}: {
  title: string;
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  meta?: string;
}) {
  return (
    <div className="rounded-3xl border border-border/70 bg-background/45 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold">{title}</h3>
        {meta ? <Badge variant="outline">{meta}</Badge> : null}
      </div>
      <div className="flex min-h-[12rem] items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-white/70 p-2 dark:bg-black/30">
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={width || 900}
            height={height || 600}
            unoptimized
            className="max-h-[22rem] w-auto max-w-full rounded-xl object-contain"
          />
        ) : (
          <p className="px-6 text-center text-sm text-muted-foreground">Upload an image to see the preview.</p>
        )}
      </div>
    </div>
  );
}

export function ImageStats({ items }: { items: Array<{ label: string; value: string }> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-border/60 bg-background/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{item.label}</p>
          <p className="mt-2 text-lg font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export function PrivacyNote({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
      <p>{children ?? "Your file is processed in your browser. It is not uploaded to our server."}</p>
    </div>
  );
}

export function FileErrorMessage({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div className="flex gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
      <p>{message}</p>
    </div>
  );
}

export function ColorSwatchGrid({ colors }: { colors: string[] }) {
  if (!colors.length) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {colors.map((color) => (
        <div key={color} className="rounded-2xl border border-border/70 bg-background/50 p-3">
          <div className="h-16 rounded-xl border border-border/50" style={{ background: color }} />
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="font-mono text-sm font-bold">{color}</span>
            <CopyButton value={color} label="Copy" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RatioPreviewCard({
  title,
  ratio,
  src,
  note
}: {
  title: string;
  ratio: string;
  src?: string;
  note?: string;
}) {
  return (
    <div className="rounded-3xl border border-border/70 bg-background/45 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold">{title}</h3>
        <Badge variant="outline">{ratio}</Badge>
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-white/70 dark:bg-black/30" style={{ aspectRatio: ratio.replace(":", " / ") }}>
        {src ? (
          <>
            <div
              aria-label={`${title} preview`}
              role="img"
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url("${src}")` }}
            />
            <div className="pointer-events-none absolute inset-4 rounded-xl border border-white/80 shadow-[0_0_0_999px_rgba(0,0,0,0.08)]" />
          </>
        ) : (
          <div className="flex h-full items-center justify-center px-5 text-center text-sm text-muted-foreground">
            Upload an image to preview this ratio.
          </div>
        )}
      </div>
      {note ? <p className="mt-3 text-xs leading-5 text-muted-foreground">{note}</p> : null}
    </div>
  );
}

export function notifyDownload() {
  toast.success("Download started");
}
