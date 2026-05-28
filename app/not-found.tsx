import Link from "next/link";
import { ArrowRight, Compass, LibraryBig, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="royale-panel overflow-hidden rounded-[2rem] p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
          <Search className="h-7 w-7" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-primary">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-normal sm:text-5xl">This page is not in the library.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          The tool, category, or collection may have moved. Start from the full library, browse categories, or open the
          popular tools page.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/tools">
              Explore tools <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/categories">
              Categories <Compass className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="subtle">
            <Link href="/popular">
              Popular <LibraryBig className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
