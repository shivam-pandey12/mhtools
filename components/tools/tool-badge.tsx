import { Badge } from "@/components/ui/badge";

export function ToolBadge({ label, tone = "default" }: { label: string; tone?: "default" | "cool" | "outline" | "secondary" }) {
  return <Badge variant={tone}>{label}</Badge>;
}
