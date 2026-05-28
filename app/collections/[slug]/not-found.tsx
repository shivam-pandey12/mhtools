import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CollectionNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="royale-panel rounded-[2rem] p-8">
        <p className="text-sm font-bold uppercase tracking-wide text-primary">Collection not found</p>
        <h1 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">This MH Tools collection is not live yet.</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          The collection may have moved, or it may not be available in the current MH Tools library.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/tools">Explore all tools</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/categories">Browse categories</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
