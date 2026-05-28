import type { ToolFaq } from "@/lib/tools/types";

export function FAQBlock({ faqs }: { faqs: ToolFaq[] }) {
  return (
    <section className="royale-panel rounded-3xl p-6">
      <h2 className="text-xl font-bold">FAQ</h2>
      <div className="mt-5 grid gap-4">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-2xl bg-background/40 p-4">
            <h3 className="font-semibold">{faq.question}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
