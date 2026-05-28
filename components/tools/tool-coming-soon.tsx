import { Construction } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ToolComingSoon() {
  return (
    <div className="rounded-3xl border border-primary/25 bg-primary/10 p-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-card text-primary">
        <Construction className="h-6 w-6" />
      </div>
      <Badge className="mt-5">Tool coming soon</Badge>
      <h2 className="mt-4 text-2xl font-bold">This tool shell is ready.</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        The page, metadata, category links, and SEO blocks are available. The interactive tool component still needs to
        be connected.
      </p>
    </div>
  );
}
