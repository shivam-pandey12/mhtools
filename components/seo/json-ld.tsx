import type { ToolDefinition } from "@/lib/tools/types";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function WebsiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "MH Tools",
        url: siteConfig.siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteConfig.siteUrl}/tools?search={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      }}
    />
  );
}

export function ToolJsonLd({ tool }: { tool: ToolDefinition }) {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.seoDescription,
    applicationCategory: tool.category,
    operatingSystem: "Any",
    url: absoluteUrl(`/tools/${tool.slug}`),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };
  const faqSchema = tool.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: tool.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer }
        }))
      }
    : null;

  return <JsonLd data={faqSchema ? [appSchema, faqSchema] : appSchema} />;
}
