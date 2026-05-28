import type { Metadata } from "next";
import Link from "next/link";
import { Bug, Lightbulb, Mail, MessageSquare, Sparkles } from "lucide-react";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { SimplePage } from "@/components/sections/simple-page";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact MH HORIZON about MH Tools.",
  alternates: { canonical: "/contact" }
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ tool?: string; type?: string }>;
}) {
  const resolved = await searchParams;
  const toolSlug = resolved.tool?.trim();
  const bugSubject = encodeURIComponent(toolSlug ? `MH Tools Bug Report: ${toolSlug}` : "MH Tools Bug Report");
  const requestSubject = encodeURIComponent("MH Tools Tool Request");
  const feedbackSubject = encodeURIComponent(toolSlug ? `MH Tools Feedback: ${toolSlug}` : "MH Tools Feedback");
  const bugMailto = siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}?subject=${bugSubject}` : "";
  const requestMailto = siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}?subject=${requestSubject}` : "";
  const feedbackMailto = siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}?subject=${feedbackSubject}` : "";

  return (
    <SimplePage
      eyebrow="Contact"
      title="Send feedback, bug reports, and tool ideas."
      description="MH Tools grows in focused clusters, so clear reports and practical tool requests are welcome."
    >
      {toolSlug ? (
        <div className="mb-6 rounded-3xl border border-primary/25 bg-primary/10 p-4 text-sm text-foreground">
          Reporting a tool issue for <span className="font-semibold">{toolSlug}</span>. Include what you expected, what
          happened, and your browser/device if useful.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <ContactCard icon={<Bug className="h-5 w-5" />} title="Bug report" text="Tell us which tool failed, the input type, and what result looked wrong." />
        <ContactCard icon={<Lightbulb className="h-5 w-5" />} title="Tool request" text="Suggest a lightweight tool cluster that would help students, creators, SEO users, or developers." />
        <ContactCard icon={<MessageSquare className="h-5 w-5" />} title="Product feedback" text="Share design, mobile, accessibility, search, or workflow notes." />
        <ContactCard icon={<Sparkles className="h-5 w-5" />} title="Business contact" text="Use the same contact path for MH HORIZON product or partnership notes." />
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-border/60 bg-background/55 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-foreground">Contact MH HORIZON</p>
            <p className="mt-1">
              {siteConfig.contactEmail
                ? "Use email for feedback, bug reports, tool requests, or launch notes."
                : "Use your preferred MH HORIZON contact channel for feedback until a public email is configured."}
            </p>
          </div>
        </div>
        {siteConfig.contactEmail ? (
          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <TrackedButtonLink
              href={bugMailto}
              eventName="feedback_click"
              eventParams={{ source: "contact", type: "bug_report", slug: toolSlug ?? "" }}
              className="w-full sm:w-auto"
            >
              Bug report
            </TrackedButtonLink>
            <TrackedButtonLink
              href={requestMailto}
              eventName="feedback_click"
              eventParams={{ source: "contact", type: "tool_request" }}
              variant="outline"
              className="w-full sm:w-auto"
            >
              Tool request
            </TrackedButtonLink>
            <TrackedButtonLink
              href={feedbackMailto}
              eventName="feedback_click"
              eventParams={{ source: "contact", type: "general_feedback", slug: toolSlug ?? "" }}
              variant="ghost"
              className="w-full sm:w-auto"
            >
              General feedback
            </TrackedButtonLink>
          </div>
        ) : (
          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/request-tool">Request a tool</Link>
            </Button>
            <Button asChild variant="ghost" className="w-full sm:w-auto">
              <Link href="/tools">Back to tools</Link>
            </Button>
          </div>
        )}
      </div>
    </SimplePage>
  );
}

function ContactCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-border/60 bg-background/55 p-5">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">{icon}</span>
      <h2 className="mt-4 text-base font-bold text-foreground">{title}</h2>
      <p className="mt-2 text-sm leading-6">{text}</p>
    </div>
  );
}
