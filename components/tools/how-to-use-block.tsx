import { CheckCircle2 } from "lucide-react";

export function HowToUseBlock({ steps }: { steps: string[] }) {
  return (
    <section className="royale-panel rounded-3xl p-6">
      <h2 className="text-xl font-bold">How to use</h2>
      <div className="mt-5 grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="flex gap-3 rounded-2xl bg-background/40 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-6">
              <span className="font-semibold">Step {index + 1}: </span>
              {step}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
