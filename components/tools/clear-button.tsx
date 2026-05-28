"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ClearButton({ onClick, label = "Clear" }: { onClick: () => void; label?: string }) {
  return (
    <Button type="button" variant="outline" size="sm" onClick={onClick}>
      <RotateCcw className="h-4 w-4" />
      {label}
    </Button>
  );
}
