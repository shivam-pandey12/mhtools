"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { canvasToBlob, downloadBlob } from "@/lib/client-export";

export function ImageDownloadButton({
  filename,
  label = "Download image",
  blob,
  dataUrl,
  canvas,
  mimeType = "image/png",
  quality = 0.92,
  disabled,
  loading,
  className
}: {
  filename: string;
  label?: string;
  blob?: Blob | null;
  dataUrl?: string;
  canvas?: HTMLCanvasElement | null;
  mimeType?: string;
  quality?: number;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}) {
  async function download() {
    if (loading) return;

    try {
      if (blob) {
        downloadBlob(blob, filename);
      } else if (canvas) {
        downloadBlob(await canvasToBlob(canvas, mimeType, quality), filename);
      } else if (dataUrl) {
        const response = await fetch(dataUrl);
        downloadBlob(await response.blob(), filename);
      } else {
        return;
      }
      trackEvent("tool_download", { filename, type: "image" });
      toast.success("Download started");
    } catch {
      toast.error("Could not prepare this image download.");
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={download}
      disabled={disabled || loading || (!blob && !dataUrl && !canvas)}
      aria-label={label}
      className={className}
    >
      <Download className="h-4 w-4" />
      {loading ? "Preparing..." : label}
    </Button>
  );
}
