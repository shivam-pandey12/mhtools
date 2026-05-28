import type { ToolCategory } from "./types";

export const categories: ToolCategory[] = [
  {
    slug: "text-tools",
    name: "Text Tools",
    description: "Clean, count, convert, and shape text for writing, publishing, and daily work.",
    longDescription:
      "A focused collection of fast writing, formatting, cleanup, and text transformation tools for students, creators, editors, and developers.",
    icon: "Type",
    accent: "gold",
    featuredToolSlugs: ["word-counter", "markdown-previewer", "duplicate-line-remover"],
    seoTitle: "Text Tools - Free Writing and Formatting Utilities",
    seoDescription: "Use fast text tools for counting, formatting, sorting, previewing Markdown, hashtags, and cleanup.",
    relatedCategorySlugs: ["seo-tools", "developer-tools"]
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description: "Format, encode, decode, and validate small code or data snippets quickly.",
    longDescription:
      "Lightweight browser-based developer utilities for JSON, URLs, Base64, UUIDs, timestamps, colors, gradients, regex, and code cleanup.",
    icon: "Code2",
    accent: "blue",
    featuredToolSlugs: ["jwt-decoder", "css-clamp-generator", "flexbox-generator"],
    seoTitle: "Developer Tools - Free Code Formatters and Generators",
    seoDescription: "Use fast developer tools for JSON, Base64, URLs, UUIDs, timestamps, regex, colors, gradients, and code formatting.",
    relatedCategorySlugs: ["text-tools", "seo-tools"]
  },
  {
    slug: "seo-tools",
    name: "SEO Tools",
    description: "Polish search snippets, metadata, and page basics before publishing.",
    longDescription:
      "Practical SEO utilities for titles, descriptions, SERP previews, keyword density, canonical tags, robots.txt, sitemaps, headings, and Open Graph previews.",
    icon: "SearchCheck",
    accent: "green",
    featuredToolSlugs: ["meta-tags-generator", "schema-markup-generator", "keyword-density-checker"],
    seoTitle: "SEO Tools - Free Metadata, SERP, and Technical SEO Utilities",
    seoDescription: "Use free SEO tools for meta titles, descriptions, SERP previews, keyword density, robots.txt, sitemaps, and canonical tags.",
    relatedCategorySlugs: ["text-tools", "developer-tools"]
  },
  {
    slug: "fun-tools",
    name: "Fun Tools",
    description: "Lightweight tools for decisions, game-night prompts, and playful moments.",
    longDescription:
      "Family-safe randomizers and prompt generators for friends, classrooms, parties, and game-night moments.",
    icon: "PartyPopper",
    accent: "rose",
    featuredToolSlugs: ["spin-the-wheel", "random-team-maker", "truth-or-dare-generator"],
    seoTitle: "Fun Tools - Safe Randomizers and Game Night Generators",
    seoDescription: "Use clean fun tools for wheels, team making, truth or dare, would you rather, charades, and rapid fire questions.",
    relatedCategorySlugs: ["text-tools", "student-tools"]
  },
  {
    slug: "image-tools",
    name: "Image Tools",
    description: "Compress, resize, convert, crop, preview, and extract useful image details locally.",
    longDescription:
      "Practical browser-based image utilities for creators, students, developers, and everyday users. Images are processed in your browser where possible and are not uploaded to MH Tools.",
    icon: "Image",
    accent: "amber",
    featuredToolSlugs: ["image-watermark-tool", "aspect-ratio-calculator", "color-contrast-checker"],
    seoTitle: "Image Tools - Free Browser Image Utilities",
    seoDescription: "Use free browser image tools to compress, resize, convert, crop, generate favicons, extract palettes, and preview social thumbnails.",
    relatedCategorySlugs: ["developer-tools", "seo-tools", "utility-tools"]
  },
  {
    slug: "student-tools",
    name: "Student Tools",
    description: "Study, timer, calculator, and exam helper tools for lightweight student workflows.",
    longDescription:
      "Clean student utilities for marks, countdowns, timers, unit conversion, simple calculations, and focus sessions.",
    icon: "GraduationCap",
    accent: "indigo",
    featuredToolSlugs: ["attendance-calculator", "revision-timetable-generator", "cgpa-calculator"],
    seoTitle: "Student Tools - Free Study Timers, Calculators, and Exam Helpers",
    seoDescription: "Use student tools for Pomodoro, study timers, marks percentage, exam countdowns, unit conversion, and calculator basics.",
    relatedCategorySlugs: ["text-tools", "fun-tools", "utility-tools"]
  },
  {
    slug: "utility-tools",
    name: "Utility Tools",
    description: "Everyday calculators, generators, and helpers for quick practical tasks.",
    longDescription:
      "Small privacy-friendly utilities for dates, passwords, quick calculations, exports, and daily browser workflows.",
    icon: "Sparkles",
    accent: "gold",
    featuredToolSlugs: ["emi-calculator", "time-zone-converter", "discount-calculator"],
    seoTitle: "Utility Tools - Free Everyday Browser Helpers",
    seoDescription: "Use free utility tools for passwords, dates, age calculations, file exports, and quick everyday browser tasks.",
    relatedCategorySlugs: ["student-tools", "developer-tools", "image-tools"]
  }
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
