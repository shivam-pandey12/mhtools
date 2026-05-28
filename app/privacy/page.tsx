import type { Metadata } from "next";
import { SimplePage } from "@/components/sections/simple-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy basics for MH Tools, including browser-local tools, image processing, and optional analytics.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return (
    <SimplePage
      eyebrow="Privacy"
      title="Privacy stays simple by design."
      description="MH Tools does not require login, does not use a product database, and keeps tool workflows lightweight."
    >
      <p>
        MH Tools currently has no user accounts, no payment flow, and no database-backed profile system. Most tool
        inputs are handled directly in your browser for quick local use.
      </p>
      <p className="mt-4">
        Image tools such as compression, resizing, conversion, cropping, palette extraction, and Base64 conversion are
        designed to process selected files locally in the browser. MH Tools does not upload those files to a server.
      </p>
      <p className="mt-4">
        Favorites, recent tools, color history, countdowns, formula drafts, and similar small conveniences may use
        localStorage. That data stays in this browser unless you clear it or your browser removes it.
      </p>
      <p className="mt-4">
        Analytics may be enabled with Google Analytics through a public environment variable. When analytics is not
        configured, the analytics component does nothing. Hosting platforms may still provide basic server logs.
      </p>
      <p className="mt-4">
        Contact links may open your email app. If you send feedback, only include information you are comfortable
        sharing.
      </p>
    </SimplePage>
  );
}
