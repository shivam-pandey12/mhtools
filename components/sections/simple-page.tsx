import { SectionHeading } from "@/components/sections/section-heading";

export function SimplePage({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="royale-panel mt-8 rounded-[2rem] p-6 text-sm leading-7 text-muted-foreground sm:p-8">
        {children}
      </div>
    </div>
  );
}
