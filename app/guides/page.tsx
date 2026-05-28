import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description: "Short MH Tools guides for image, SEO, student, and creator workflows.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides | MH Tools",
    description: "Read practical guides for using MH Tools and improving everyday workflows."
  }
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Guides"
        title="Practical guides for faster everyday work."
        description="Short, original guides that connect tool workflows with useful publishing, study, SEO, and creator tasks."
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <article key={guide.slug} className="royale-panel flex h-full flex-col rounded-3xl p-5">
            <div className="flex items-center justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </span>
              <Badge variant="outline">{guide.readingTime}</Badge>
            </div>
            <div className="mt-5 flex-1">
              <Badge variant="cool">{guide.category}</Badge>
              <h2 className="mt-3 text-xl font-bold tracking-normal">{guide.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{guide.description}</p>
            </div>
            <Link href={`/guides/${guide.slug}`} className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
              Read guide <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
