"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toast } from "sonner";
import { z } from "zod";
import { CopyButton } from "@/components/tools/copy-button";
import { DownloadButton } from "@/components/tools/download-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadImageFromCanvas } from "@/lib/client-export";

export function JsonFormatterTool() {
  const [input, setInput] = useState('{"name":"MH Tools","fast":true}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function parseJson() {
    try {
      const parsed = JSON.parse(input);
      setError("");
      return parsed;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid JSON";
      setError(message);
      setOutput("");
      return null;
    }
  }

  function format() {
    const parsed = parseJson();
    if (parsed !== null) {
      setOutput(JSON.stringify(parsed, null, 2));
      toast.success("JSON formatted");
    }
  }

  function minify() {
    const parsed = parseJson();
    if (parsed !== null) {
      setOutput(JSON.stringify(parsed));
      toast.success("JSON minified");
    }
  }

  function validate() {
    const parsed = parseJson();
    if (parsed !== null) toast.success("Valid JSON");
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="json-input">JSON input</Label>
        <Textarea id="json-input" value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={format}>
          Format JSON
        </Button>
        <Button type="button" variant="outline" onClick={minify}>
          Minify JSON
        </Button>
        <Button type="button" variant="outline" onClick={validate}>
          Validate JSON
        </Button>
        <CopyButton value={output} label="Copy output" />
        <DownloadButton filename="formatted.json" content={output} mimeType="application/json;charset=utf-8" label="Download .json" />
      </div>
      {error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">
          {error}
        </div>
      ) : null}
      <div className="grid gap-2">
        <Label htmlFor="json-output">Output</Label>
        <Textarea id="json-output" value={output} onChange={(event) => setOutput(event.target.value)} />
      </div>
    </div>
  );
}

export function UrlEncoderDecoderTool() {
  const [input, setInput] = useState("https://mhhorizon.com/tools?name=MH Tools");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function encode() {
    setError("");
    setOutput(encodeURIComponent(input));
  }

  function decode() {
    try {
      setError("");
      setOutput(decodeURIComponent(input));
    } catch {
      setOutput("");
      setError("This text is not valid URL-encoded content.");
    }
  }

  return (
    <ConverterLayout
      id="url"
      input={input}
      output={output}
      error={error}
      inputLabel="URL or text"
      setInput={setInput}
      setOutput={setOutput}
      primaryLabel="Encode"
      secondaryLabel="Decode"
      onPrimary={encode}
      onSecondary={decode}
    />
  );
}

export function Base64EncoderDecoderTool() {
  const [input, setInput] = useState("MH Tools");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function encode() {
    setError("");
    const bytes = new TextEncoder().encode(input);
    let binary = "";
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    setOutput(btoa(binary));
  }

  function decode() {
    try {
      const binary = atob(input.trim());
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      setOutput(new TextDecoder().decode(bytes));
      setError("");
    } catch {
      setOutput("");
      setError("This text is not valid Base64 content.");
    }
  }

  return (
    <ConverterLayout
      id="base64"
      input={input}
      output={output}
      error={error}
      inputLabel="Text or Base64"
      setInput={setInput}
      setOutput={setOutput}
      primaryLabel="Encode"
      secondaryLabel="Decode"
      onPrimary={encode}
      onSecondary={decode}
    />
  );
}

export function QrCodeGeneratorTool() {
  const schema = z.string().trim().min(1, "Enter text or a URL first.").max(600, "Keep QR content under 600 characters.");
  const [value, setValue] = useState("https://mhhorizon.com");
  const [size, setSize] = useState(240);
  const [foreground, setForeground] = useState("#18130e");
  const [background, setBackground] = useState("#ffffff");
  const [error, setError] = useState("");

  async function download() {
    const result = schema.safeParse(value);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid QR content.");
      return;
    }
    const canvas = document.getElementById("mh-qr-code") as HTMLCanvasElement | null;
    if (!canvas) return;
    await downloadImageFromCanvas(canvas, "mh-tools-qr-code.png", "image/png");
    toast.success("QR code downloaded");
  }

  function reset() {
    setValue("https://mhhorizon.com");
    setSize(240);
    setForeground("#18130e");
    setBackground("#ffffff");
    setError("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="grid gap-4">
        <Label htmlFor="qr-value">Text or URL</Label>
        <Textarea
          id="qr-value"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setError("");
          }}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="grid gap-2">
            <span className="text-sm font-semibold">Size</span>
            <select
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
              className="h-11 rounded-full border border-input bg-background px-4 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
            >
              {[160, 208, 240, 320, 420].map((option) => (
                <option key={option} value={option}>
                  {option}px
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold">Foreground</span>
            <Input type="color" value={foreground} onChange={(event) => setForeground(event.target.value)} />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold">Background</span>
            <Input type="color" value={background} onChange={(event) => setBackground(event.target.value)} />
          </label>
        </div>
        {error ? <p className="text-sm font-medium text-red-600 dark:text-red-300">{error}</p> : null}
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={download}>
            Download PNG
          </Button>
          <CopyButton value={value} label="Copy value" />
          <Button type="button" variant="outline" size="sm" onClick={reset}>
            Reset
          </Button>
        </div>
      </div>
      <QrPreview value={value || "MH Tools"} size={size} foreground={foreground} background={background} />
    </div>
  );
}

function ConverterLayout({
  id,
  input,
  output,
  error,
  inputLabel,
  setInput,
  setOutput,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary
}: {
  id: string;
  input: string;
  output: string;
  error: string;
  inputLabel: string;
  setInput: (value: string) => void;
  setOutput: (value: string) => void;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimary: () => void;
  onSecondary: () => void;
}) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-input`}>{inputLabel}</Label>
        <Textarea id={`${id}-input`} value={input} onChange={(event) => setInput(event.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={onPrimary}>
          {primaryLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onSecondary}>
          {secondaryLabel}
        </Button>
        <CopyButton value={output} label="Copy output" />
      </div>
      {error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">
          {error}
        </div>
      ) : null}
      <div className="grid gap-2">
        <Label htmlFor={`${id}-output`}>Output</Label>
        <Textarea id={`${id}-output`} value={output} onChange={(event) => setOutput(event.target.value)} />
      </div>
    </div>
  );
}

function QrPreview({
  value,
  size,
  foreground,
  background
}: {
  value: string;
  size: number;
  foreground: string;
  background: string;
}) {
  return (
    <div className="flex items-center justify-center rounded-3xl border border-border/70 bg-white p-6 shadow-inner">
      <QRCodeCanvas id="mh-qr-code" value={value} size={size} includeMargin bgColor={background} fgColor={foreground} />
    </div>
  );
}
