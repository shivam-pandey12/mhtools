import type { Metadata } from "next";
import { SectionHeading } from "@/components/sections/section-heading";
import { CategoryCard } from "@/components/tools/category-card";
import { categories } from "@/lib/tools/categories";

export const metadata: Metadata = {
  title: "Tool Categories",
  description: "Browse MH Tools by text, developer, SEO, image, student, utility, and fun categories.",
  alternates: { canonical: "/categories" }
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Categories"
        title="Browse tools by category."
        description="Explore clean clusters for writing, coding, SEO, browser-based image work, studying, everyday utilities, and safe game-night moments."
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}
