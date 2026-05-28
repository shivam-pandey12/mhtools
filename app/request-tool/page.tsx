import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lightbulb, Mail, MessageSquareText } from "lucide-react";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Request a Tool",
  description: "Request a new lightweight MH Tools utility or suggest an improvement to an existing tool.",
  alternates: { canonical: "/request-tool" },
  openGraph: {
    title: "Request a Tool | MH Tools",
    description: "Suggest useful everyday tools for the MH Tools library."
  }
};

const requestFormat = [
  "Tool name",
  "What it should do",
  "Example input and output",
  "Who it helps",
  "Related tools or category"
];

export default function RequestToolPage() {
  const subject = encodeURIComponent("MH Tools Tool Request");
  const mailto = siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}?subject=${subject}` : "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Request"
        title="Request a useful new tool."
        description="MH Tools grows in focused clusters. The best requests are small, practical, and useful without login."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="royale-panel rounded-[2rem] p-6 sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Lightbulb className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">What makes a good request?</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Ask for tools that solve a clear everyday task: format text, check SEO, resize an image, calculate a result,
            generate a clean prompt, or speed up student work.
          </p>
          <div className="mt-6 grid gap-3">
            {requestFormat.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/55 p-4 text-sm font-semibold">
                <Badge variant="outline">Include</Badge>
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {mailto ? (
              <TrackedButtonLink
                href={mailto}
                eventName="feedback_click"
                eventParams={{ source: "request_tool", type: "tool_request" }}
              >
                <Mail className="h-4 w-4" />
                Email a request
              </TrackedButtonLink>
            ) : (
              <div className="rounded-2xl border border-border/60 bg-background/55 p-4 text-sm leading-6 text-muted-foreground">
                Direct email opens when `NEXT_PUBLIC_CONTACT_EMAIL` is configured. Until then, use your usual MH HORIZON
                contact channel with the request format above.
              </div>
            )}
            <Button asChild variant="ghost">
              <Link href="/tools">
                Browse current tools <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <aside className="royale-panel rounded-[2rem] p-6 sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <MessageSquareText className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">Useful request examples</h2>
          <div className="mt-5 grid gap-4 text-sm leading-6 text-muted-foreground">
            <p>
              “Add a lightweight word frequency tool that shows top words, ignores stop words, and lets me copy the
              report.”
            </p>
            <p>
              “Add a student formula card helper where I can create custom cards and download a markdown sheet.”
            </p>
            <p>
              “Improve the image cropper with drag handles while keeping numeric controls for mobile.”
            </p>
          </div>
          <div className="mt-6 grid gap-3">
            {[
              ["SEO tools", "/categories/seo-tools"],
              ["Image tools", "/categories/image-tools"],
              ["Student tools", "/categories/student-tools"],
              ["Creator tools", "/collections/creator-tools"]
            ].map(([label, href]) => (
              <Link key={href} href={href} className="rounded-2xl border border-border/60 bg-background/55 p-4 text-sm font-semibold hover:border-primary/40">
                {label}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
