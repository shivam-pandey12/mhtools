import { ToolIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import type { ToolDefinition } from "@/lib/tools/types";
import { FavoriteButton } from "./favorite-button";
import { ShareToolButton } from "./share-tool-button";

export function ToolShell({
  tool,
  children,
  input,
  actions,
  result,
  errors,
  tip,
  privacyNote,
  processingState,
  resultStats,
  fileHelperText
}: {
  tool: ToolDefinition;
  children?: React.ReactNode;
  input?: React.ReactNode;
  actions?: React.ReactNode;
  result?: React.ReactNode;
  errors?: React.ReactNode;
  tip?: React.ReactNode;
  privacyNote?: React.ReactNode;
  processingState?: React.ReactNode;
  resultStats?: Array<{ label: string; value: string }>;
  fileHelperText?: React.ReactNode;
}) {
  return (
    <section className="royale-panel rounded-3xl p-4 sm:p-6 lg:p-8" aria-labelledby="tool-title">
      <div className="mb-6 flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-primary/10 text-primary">
            <ToolIcon name={tool.icon} className="h-6 w-6" />
          </span>
          <div>
            <h1 id="tool-title" className="text-2xl font-bold tracking-normal sm:text-3xl">{tool.name}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{tool.longDescription}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <Badge>{tool.category}</Badge>
          <Badge variant={tool.difficulty === "Easy" ? "secondary" : "cool"}>{tool.difficulty}</Badge>
          <Badge variant="outline">{tool.estimatedUseTime}</Badge>
          {tool.isNew ? <Badge variant="cool">New</Badge> : null}
          {tool.isPopular ? <Badge>Popular</Badge> : null}
          {tool.isFeatured ? <Badge variant="outline">Featured</Badge> : null}
        </div>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        <FavoriteButton slug={tool.slug} />
        <ShareToolButton title={tool.name} url={`/tools/${tool.slug}`} />
      </div>
      {privacyNote || fileHelperText || processingState || resultStats?.length ? (
        <div className="mb-5 grid gap-3">
          {privacyNote ? (
            <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
              {privacyNote}
            </div>
          ) : null}
          {fileHelperText ? (
            <div className="rounded-2xl border border-border/60 bg-background/45 p-4 text-sm leading-6 text-muted-foreground">
              {fileHelperText}
            </div>
          ) : null}
          {processingState ? (
            <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm font-semibold text-primary">
              {processingState}
            </div>
          ) : null}
          {resultStats?.length ? <ToolShellStats items={resultStats} /> : null}
        </div>
      ) : null}
      <div
        role="region"
        aria-label={`${tool.name} workspace`}
        className="rounded-[1.25rem] border border-border/60 bg-background/35 p-3 sm:p-5"
      >
        {children ?? (
          <div className="grid gap-5">
            {errors ? <ToolShellSection title="Needs attention">{errors}</ToolShellSection> : null}
            {input ? <ToolShellSection title="Input">{input}</ToolShellSection> : null}
            {actions ? <ToolShellSection title="Actions">{actions}</ToolShellSection> : null}
            {result ? <ToolShellSection title="Result">{result}</ToolShellSection> : null}
          </div>
        )}
      </div>
      <p className="mt-5 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
        {tip ?? "Tip: MH Tools runs this utility in your browser for quick no-login use. Review generated output before publishing or sharing it."}
      </p>
    </section>
  );
}

function ToolShellStats({ items }: { items: Array<{ label: string; value: string }> }) {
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

export function ToolShellSection({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-border/60 bg-background/45 p-4">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">{title}</h2>
      {children}
    </section>
  );
}
