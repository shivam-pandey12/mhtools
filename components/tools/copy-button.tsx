"use client";

import { Clipboard } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/client-export";

export function CopyButton({
  value,
  label = "Copy",
  disabled
}: {
  value: string;
  label?: string;
  disabled?: boolean;
}) {
  async function copy() {
    if (!value) return;
    await copyText(value);
    trackEvent("tool_copy", { label });
    toast.success("Copied to clipboard");
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={copy} disabled={disabled || !value}>
      <Clipboard className="h-4 w-4" />
      {label}
    </Button>
  );
}
