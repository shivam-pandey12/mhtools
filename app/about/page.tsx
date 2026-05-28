import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/sections/simple-page";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about MH Tools, a premium MH HORIZON product for fast everyday utilities.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <SimplePage
      eyebrow="About"
      title="MH Tools is built for fast everyday utility."
      description="A MH HORIZON product for students, creators, developers, writers, SEO users, and anyone who needs a clean tool quickly."
    >
      <p>
        MH Tools brings text, developer, SEO, image, student, utility, and fun tools into one premium library. The
        product is designed for quick no-login workflows: open a tool, finish the task, and move on.
      </p>
      <p className="mt-4">
        The site stays fast by keeping public pages server-rendered where possible and running interactive tools in the
        browser. Image and file tools are designed to process local files client-side instead of uploading them to a
        server.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          ["For students", "Timers, countdowns, marks calculators, formula sheets, and quick study helpers."],
          ["For creators", "Image compression, resizing, color palettes, thumbnails, favicons, and share previews."],
          ["For developers", "Formatters, encoders, regex checks, colors, UUIDs, timestamps, and code utilities."],
          ["For SEO work", "SERP previews, metadata checks, keywords, headings, canonical tags, robots, and sitemaps."]
        ].map(([title, text]) => (
          <div key={title} className="rounded-3xl border border-border/60 bg-background/55 p-5">
            <h2 className="text-base font-bold text-foreground">{title}</h2>
            <p className="mt-2 text-sm leading-6">{text}</p>
          </div>
        ))}
      </div>
      <p className="mt-6">
        This is <span className="font-semibold text-foreground">A MH HORIZON Product</span>. The future direction is
        simple: grow the library in focused clusters, keep every tool discoverable through the registry, and avoid
        unnecessary accounts, dashboards, or heavy workflows.
      </p>
      <p className="mt-4">
        Start from the <Link href="/tools" className="font-semibold text-primary underline underline-offset-4">tools library</Link> or
        browse by <Link href="/categories" className="font-semibold text-primary underline underline-offset-4">category</Link>.
      </p>
    </SimplePage>
  );
}
