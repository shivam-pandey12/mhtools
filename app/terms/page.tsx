import type { Metadata } from "next";
import { SimplePage } from "@/components/sections/simple-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "Basic terms for using MH Tools.",
  alternates: { canonical: "/terms" }
};

export default function TermsPage() {
  return (
    <SimplePage
      eyebrow="Terms"
      title="Use MH Tools for quick utility, with common sense."
      description="These tools are provided for convenience and should be reviewed before relying on output."
    >
      <p>
        MH Tools is provided as a practical everyday utility library. Tools are offered as-is and may change over time
        as the library improves.
      </p>
      <p className="mt-4">
        Always review important output before publishing, submitting, or relying on it. MH Tools is not a replacement
        for professional legal, financial, medical, security, or academic advice.
      </p>
      <p className="mt-4">
        You own the text, files, and other content you enter into the tools. Do not use MH Tools for harmful, illegal,
        abusive, or privacy-invasive activity.
      </p>
      <p className="mt-4">
        The current product does not include login, payments, or database-backed accounts. Browser-local features may be
        lost if localStorage is cleared.
      </p>
    </SimplePage>
  );
}
