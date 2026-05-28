"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { downloadJsonFile, downloadTextFile } from "@/lib/client-export";

export function DownloadButton({
  filename,
  content,
  mimeType = "text/plain",
  label = "Download"
}: {
  filename: string;
  content: string;
  mimeType?: string;
  label?: string;
}) {
  function download() {
    if (!content) return;
    if (mimeType.includes("application/json")) {
      try {
        downloadJsonFile(filename, JSON.parse(content));
      } catch {
        downloadTextFile(filename, content, mimeType);
      }
    } else {
      downloadTextFile(filename, content, mimeType);
    }
    trackEvent("tool_download", { filename });
    toast.success("Download started");
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={download} disabled={!content}>
      <Download className="h-4 w-4" />
      {label}
    </Button>
  );
}
