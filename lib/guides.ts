export interface ToolGuide {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readingTime: string;
  primaryKeyword: string;
  relatedToolSlugs: string[];
  sections: Array<{
    heading: string;
    body: string[];
  }>;
}

export const guides: ToolGuide[] = [
  {
    slug: "compress-images-without-losing-quality",
    title: "How to compress images without losing too much quality",
    description: "A practical guide to reducing image size while keeping previews clean and usable.",
    seoTitle: "How to Compress Images Without Losing Too Much Quality",
    seoDescription: "Learn how to compress images safely, choose quality settings, resize dimensions, and download smaller image files.",
    category: "Creator Tools",
    readingTime: "4 min read",
    primaryKeyword: "compress images without losing quality",
    relatedToolSlugs: ["image-compressor", "image-resizer", "image-converter", "social-media-thumbnail-preview"],
    sections: [
      {
        heading: "Start with the image purpose",
        body: [
          "A blog image, thumbnail, profile icon, and social card do not need the same dimensions. Decide where the image will appear before choosing compression settings.",
          "For web use, resizing a very large image before compression often saves more space than lowering quality too aggressively."
        ]
      },
      {
        heading: "Use moderate quality first",
        body: [
          "Start around a balanced quality setting, preview the result, and compare the file size. If the image still looks clean, lower quality gradually.",
          "Images with text, UI screenshots, or sharp edges may need higher quality than simple photos."
        ]
      },
      {
        heading: "Check the final preview",
        body: [
          "Always open the compressed image before publishing. Look for blurry text, blocky gradients, or color banding.",
          "If the image is for social platforms, preview the crop ratio after compression so important content is not cut off."
        ]
      }
    ]
  },
  {
    slug: "write-a-good-meta-title",
    title: "How to write a good meta title",
    description: "A short guide for writing clear, useful search titles without stuffing keywords.",
    seoTitle: "How to Write a Good Meta Title",
    seoDescription: "Write better meta titles with clear keywords, readable length, and search-friendly structure.",
    category: "SEO Tools",
    readingTime: "3 min read",
    primaryKeyword: "good meta title",
    relatedToolSlugs: ["meta-title-length-checker", "serp-preview-tool", "keyword-density-checker"],
    sections: [
      {
        heading: "Lead with the page topic",
        body: [
          "A good title tells people exactly what the page is about. Put the main topic near the front and avoid vague labels.",
          "For a tool page, include the tool name or task first, then add a short value phrase if it helps."
        ]
      },
      {
        heading: "Keep it readable",
        body: [
          "The best title is not always the longest one. Aim for a title that is clear in search results and easy to scan.",
          "Use a title length checker and preview the title in a SERP-style card before publishing."
        ]
      },
      {
        heading: "Avoid keyword stuffing",
        body: [
          "Use the primary keyword naturally once. Repeating the same phrase makes the title look lower quality.",
          "If a title feels awkward when read aloud, simplify it."
        ]
      }
    ]
  },
  {
    slug: "check-keyword-density-naturally",
    title: "How to check keyword density naturally",
    description: "Use keyword density as a writing check, not as a mechanical SEO target.",
    seoTitle: "How to Check Keyword Density Naturally",
    seoDescription: "Learn how to review keyword frequency, avoid stuffing, and keep SEO writing useful for readers.",
    category: "SEO Tools",
    readingTime: "4 min read",
    primaryKeyword: "keyword density naturally",
    relatedToolSlugs: ["keyword-density-checker", "word-counter", "heading-structure-checker"],
    sections: [
      {
        heading: "Use density as a signal",
        body: [
          "Keyword density can show whether a phrase appears too rarely or too often, but it should not control the whole page.",
          "Good content answers the search intent first. Density checks are useful after the draft is already readable."
        ]
      },
      {
        heading: "Look for repeated phrases",
        body: [
          "If the same keyword appears in every sentence, rewrite some mentions with natural alternatives.",
          "If the main phrase barely appears, add it once in a helpful heading, intro, or summary."
        ]
      },
      {
        heading: "Pair it with structure checks",
        body: [
          "Review headings, title, description, and examples together. A balanced page usually has clear structure and natural language.",
          "Do not copy competitor wording or force exact-match phrases where they do not fit."
        ]
      }
    ]
  },
  {
    slug: "best-free-tools-for-students",
    title: "Best free tools for students",
    description: "A practical starter list of quick tools for studying, timing, writing, and calculations.",
    seoTitle: "Best Free Tools for Students",
    seoDescription: "Explore useful free student tools for timers, exam countdowns, percentage calculators, formulas, and writing tasks.",
    category: "Student Tools",
    readingTime: "4 min read",
    primaryKeyword: "free tools for students",
    relatedToolSlugs: ["pomodoro-timer", "exam-countdown", "gpa-percentage-calculator", "formula-sheet-generator", "word-counter"],
    sections: [
      {
        heading: "Start with planning tools",
        body: [
          "A timer or countdown can make studying feel less vague. Use a focus timer for work blocks and an exam countdown for important dates.",
          "Keep saved countdowns simple and review them regularly."
        ]
      },
      {
        heading: "Use calculators for quick checks",
        body: [
          "Marks and percentage calculators are helpful for quick estimates, but always verify important academic results with official rules.",
          "For mixed subjects, record obtained and total marks clearly before calculating."
        ]
      },
      {
        heading: "Keep writing clean",
        body: [
          "Text counters, line tools, and formula sheets help organize assignments, notes, and study material.",
          "A useful tool should save attention, not create more setup work."
        ]
      }
    ]
  },
  {
    slug: "best-quick-tools-for-creators",
    title: "Best quick tools for creators",
    description: "Fast creator utilities for images, colors, thumbnails, metadata, and publishing checks.",
    seoTitle: "Best Quick Tools for Creators",
    seoDescription: "Find quick creator tools for image compression, resizing, color palettes, thumbnails, favicons, and social previews.",
    category: "Creator Tools",
    readingTime: "4 min read",
    primaryKeyword: "quick tools for creators",
    relatedToolSlugs: ["image-compressor", "color-palette-extractor", "favicon-generator", "open-graph-preview-tool", "social-media-thumbnail-preview"],
    sections: [
      {
        heading: "Prepare images before publishing",
        body: [
          "Compress and resize large files so pages load faster and uploads are easier.",
          "Keep an original copy separately before making export versions."
        ]
      },
      {
        heading: "Check visual consistency",
        body: [
          "Extract a color palette from a design or photo, then use the color converter or gradient tool for matching assets.",
          "For brand icons, preview favicon sizes to make sure the mark still reads when small."
        ]
      },
      {
        heading: "Preview social formats",
        body: [
          "A good image can still crop badly in a social thumbnail. Preview common ratios before posting.",
          "For share cards, pair the visual with clear Open Graph title and description text."
        ]
      }
    ]
  }
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function getGuidePaths() {
  return guides.map((guide) => `/guides/${guide.slug}`);
}
