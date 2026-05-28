export function ExamplesBlock({ examples }: { examples: string[] }) {
  return (
    <section className="royale-panel rounded-3xl p-6">
      <h2 className="text-xl font-bold">Example use cases</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {examples.map((example) => (
          <div key={example} className="rounded-2xl bg-background/40 p-4 text-sm leading-6 text-muted-foreground">
            {example}
          </div>
        ))}
      </div>
    </section>
  );
}
