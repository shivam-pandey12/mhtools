export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" role="status" aria-live="polite">
      <div className="royale-panel grid gap-5 rounded-[2rem] p-6 sm:p-8">
        <div className="h-4 w-36 animate-pulse rounded-full bg-primary/20" />
        <div className="h-10 max-w-xl animate-pulse rounded-2xl bg-muted/70" />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="h-36 animate-pulse rounded-3xl bg-background/60" />
          <div className="h-36 animate-pulse rounded-3xl bg-background/60" />
          <div className="h-36 animate-pulse rounded-3xl bg-background/60" />
        </div>
        <span className="sr-only">Loading MH Tools page...</span>
      </div>
    </div>
  );
}
