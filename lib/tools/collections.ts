import { getCategory } from "./categories";
import { getToolsBySlugs, tools } from "./registry";
import type { ToolCategory, ToolCollection, ToolDefinition } from "./types";

export const toolCollections: ToolCollection[] = [
  {
    slug: "creator-tools",
    name: "Creator Tools",
    description: "Fast image, color, thumbnail, and publishing helpers for creator workflows.",
    longDescription:
      "A practical collection for creators who need quick browser-based image utilities, color helpers, thumbnails, favicons, and share-preview checks without uploading files to a server.",
    categorySlugs: ["image-tools"],
    tags: ["creator", "image", "color", "preview", "social"],
    featuredToolSlugs: ["image-watermark-tool", "aspect-ratio-calculator", "thumbnail-text-preview", "color-contrast-checker"],
    relatedCategorySlugs: ["image-tools", "seo-tools", "developer-tools"],
    seoTitle: "Creator Tools - Free Image and Social Preview Utilities",
    seoDescription:
      "Use free creator tools for browser image compression, resizing, color palettes, favicons, social thumbnails, and metadata previews.",
    faqs: [
      {
        question: "Are creator image files uploaded?",
        answer: "No. The image tools in this collection process local files in your browser where possible."
      },
      {
        question: "Can I use these tools on mobile?",
        answer: "Yes. The tools are responsive, though very large images may be slower on older devices."
      }
    ]
  },
  {
    slug: "student-tools",
    name: "Student Tools",
    description: "Study timers, marks calculators, countdowns, formula sheets, and quick school utilities.",
    longDescription:
      "A focused student collection for calculating marks, planning exams, timing study sessions, building formula sheets, and handling lightweight academic tasks.",
    categorySlugs: ["student-tools"],
    tags: ["student", "study", "calculator", "timer", "productivity"],
    featuredToolSlugs: ["attendance-calculator", "revision-timetable-generator", "study-plan-generator", "cgpa-calculator"],
    relatedCategorySlugs: ["student-tools", "utility-tools", "text-tools"],
    seoTitle: "Student Tools - Free Study Timers and Calculators",
    seoDescription:
      "Use free student tools for Pomodoro, study timers, GPA and percentage calculations, exam countdowns, formula sheets, and unit conversion.",
    faqs: [
      {
        question: "Are saved student tools synced?",
        answer: "No. Any saved countdowns or drafts are stored only in this browser."
      },
      {
        question: "Are these tools country-specific?",
        answer: "No. The calculators are general-purpose unless a tool states otherwise."
      }
    ]
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description: "Formatters, encoders, generators, color helpers, timestamps, regex, and snippet utilities.",
    longDescription:
      "A compact developer collection for everyday code and data tasks: JSON formatting, URL/Base64 conversion, UUIDs, timestamps, regex checks, colors, gradients, and lightweight snippet cleanup.",
    categorySlugs: ["developer-tools"],
    tags: ["developer", "coding", "converter", "generator", "formatter"],
    featuredToolSlugs: ["jwt-decoder", "css-clamp-generator", "flexbox-generator", "css-grid-generator"],
    relatedCategorySlugs: ["developer-tools", "seo-tools", "text-tools"],
    seoTitle: "Developer Tools - Free Online Code Utilities",
    seoDescription:
      "Use free developer tools for JSON, Base64, URL encoding, UUIDs, timestamps, regex testing, colors, gradients, and code formatting.",
    faqs: [
      {
        question: "Do developer tools send snippets to a server?",
        answer: "No. These tools are designed for local browser use unless a page clearly says otherwise."
      },
      {
        question: "Are formatters full production parsers?",
        answer: "Some formatters are intentionally lightweight and best for quick snippets."
      }
    ]
  },
  {
    slug: "seo-tools",
    name: "SEO Tools",
    description: "Metadata, SERP, Open Graph, keyword, heading, canonical, robots, and sitemap helpers.",
    longDescription:
      "A practical SEO starter collection for writing search snippets, checking metadata, generating robots.txt and sitemap lists, previewing Open Graph cards, and reviewing on-page structure.",
    categorySlugs: ["seo-tools"],
    tags: ["seo", "metadata", "checker", "preview", "generator"],
    featuredToolSlugs: ["meta-tags-generator", "schema-markup-generator", "hreflang-tag-generator", "keyword-grouping-tool"],
    relatedCategorySlugs: ["seo-tools", "text-tools", "developer-tools"],
    seoTitle: "SEO Tools - Free Metadata and Technical SEO Utilities",
    seoDescription:
      "Use free SEO tools for SERP previews, Open Graph tags, keyword density, headings, canonical URLs, robots.txt, and sitemap URL lists.",
    faqs: [
      {
        question: "Do these SEO tools crawl my website?",
        answer: "No. They work from the text, URLs, or metadata you enter."
      },
      {
        question: "Are previews exact Google or social platform renders?",
        answer: "No. They are practical drafting previews for quick review."
      }
    ]
  },
  {
    slug: "fun-tools",
    name: "Fun Tools",
    description: "Safe randomizers, prompts, wheels, team makers, scoreboards, and turn timers.",
    longDescription:
      "A family-safe collection for classrooms, friends, parties, and game-night moments: wheels, team makers, prompts, scoreboards, timers, and clean question generators.",
    categorySlugs: ["fun-tools"],
    tags: ["fun", "game", "random", "generator", "timer"],
    featuredToolSlugs: ["decision-maker", "daily-prompt-generator", "spin-the-wheel", "random-team-maker"],
    relatedCategorySlugs: ["fun-tools", "student-tools", "utility-tools"],
    seoTitle: "Fun Tools - Safe Randomizers and Game Night Utilities",
    seoDescription:
      "Use free fun tools for spin wheels, random teams, safe prompts, scoreboards, turn timers, and quick party or classroom games.",
    faqs: [
      {
        question: "Are the fun prompts family-safe?",
        answer: "Yes. Fun tools use clean student-friendly prompt lists."
      },
      {
        question: "Are scores or timers synced?",
        answer: "No. Any saved scoreboard data stays in this browser."
      }
    ]
  },
  {
    slug: "utility-tools",
    name: "Utility Tools",
    description: "Everyday calculators, converters, randomizers, and practical quick helpers.",
    longDescription:
      "A compact collection for everyday practical tasks: percentage change, discounts, GST, EMI estimates, time zone conversion, random numbers, dates, passwords, and other browser-local utilities.",
    categorySlugs: ["utility-tools"],
    tags: ["utility", "calculator", "converter", "finance", "random"],
    featuredToolSlugs: ["emi-calculator", "time-zone-converter", "discount-calculator", "percentage-change-calculator"],
    relatedCategorySlugs: ["utility-tools", "student-tools", "developer-tools"],
    seoTitle: "Utility Tools - Free Calculators and Everyday Helpers",
    seoDescription:
      "Use free utility tools for discounts, GST, EMI estimates, percentage change, time zones, random numbers, passwords, dates, and quick calculations.",
    faqs: [
      {
        question: "Are utility calculations financial advice?",
        answer: "No. Financial tools are simple estimates and should be verified before decisions."
      },
      {
        question: "Are utility tools synced across devices?",
        answer: "No. They run in the browser and do not require login or a database."
      }
    ]
  }
];

export function getToolCollection(slug: string) {
  return toolCollections.find((collection) => collection.slug === slug);
}

export function getCollectionTools(collection: ToolCollection): ToolDefinition[] {
  const selected = tools.filter((tool) => {
    return (
      collection.categorySlugs.includes(tool.categorySlug) ||
      tool.tags.some((tag) => collection.tags.includes(tag)) ||
      tool.keywords.some((keyword) => collection.tags.includes(keyword))
    );
  });

  return selected.sort((a, b) => {
    if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
    if (a.isPopular !== b.isPopular) return a.isPopular ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export function getCollectionFeaturedTools(collection: ToolCollection) {
  return getToolsBySlugs(collection.featuredToolSlugs).filter((tool) => getCollectionTools(collection).some((item) => item.slug === tool.slug));
}

export function getCollectionRelatedCategories(collection: ToolCollection): ToolCategory[] {
  return collection.relatedCategorySlugs
    .map((slug) => getCategory(slug))
    .filter((category): category is ToolCategory => Boolean(category));
}

export function getCollectionPaths() {
  return toolCollections.map((collection) => `/collections/${collection.slug}`);
}
