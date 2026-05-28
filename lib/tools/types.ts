export type ToolDifficulty = "Easy" | "Medium";

export type ToolComponentKey =
  | "word-counter"
  | "character-counter"
  | "case-converter"
  | "remove-extra-spaces"
  | "slug-generator"
  | "json-formatter"
  | "url-encoder-decoder"
  | "base64-encoder-decoder"
  | "meta-title-checker"
  | "meta-description-checker"
  | "spin-the-wheel"
  | "qr-code-generator"
  | "line-counter"
  | "duplicate-line-remover"
  | "text-repeater"
  | "lorem-ipsum-generator"
  | "title-capitalizer"
  | "uuid-generator"
  | "timestamp-converter"
  | "html-formatter"
  | "css-formatter"
  | "robots-txt-generator"
  | "serp-preview-tool"
  | "pomodoro-timer"
  | "random-team-maker"
  | "markdown-previewer"
  | "text-to-hashtags"
  | "text-reverser"
  | "alphabetical-sorter"
  | "find-and-replace-text"
  | "javascript-formatter"
  | "color-picker-converter"
  | "gradient-generator"
  | "regex-tester"
  | "javascript-minifier"
  | "keyword-density-checker"
  | "open-graph-preview-tool"
  | "heading-structure-checker"
  | "canonical-url-checker"
  | "sitemap-url-list-generator"
  | "marks-percentage-calculator"
  | "exam-countdown"
  | "study-timer"
  | "unit-converter"
  | "scientific-calculator-lite"
  | "truth-or-dare-generator"
  | "would-you-rather-generator"
  | "dumb-charades-generator"
  | "rapid-fire-question-generator"
  | "image-compressor"
  | "image-resizer"
  | "image-converter"
  | "image-cropper"
  | "favicon-generator"
  | "image-to-base64"
  | "color-palette-extractor"
  | "social-media-thumbnail-preview"
  | "gpa-percentage-calculator"
  | "formula-sheet-generator"
  | "age-calculator"
  | "date-difference-calculator"
  | "password-generator"
  | "antakshari-prompt-generator"
  | "scoreboard"
  | "timer-battle"
  | "meta-tags-generator"
  | "schema-markup-generator"
  | "hreflang-tag-generator"
  | "url-slug-audit"
  | "keyword-grouping-tool"
  | "title-ideas-generator"
  | "aspect-ratio-calculator"
  | "thumbnail-text-preview"
  | "image-watermark-tool"
  | "meme-text-maker"
  | "color-contrast-checker"
  | "attendance-calculator"
  | "exam-marks-target-calculator"
  | "revision-timetable-generator"
  | "study-plan-generator"
  | "cgpa-calculator"
  | "jwt-decoder"
  | "html-entity-encoder-decoder"
  | "css-clamp-generator"
  | "box-shadow-generator"
  | "flexbox-generator"
  | "css-grid-generator"
  | "percentage-change-calculator"
  | "discount-calculator"
  | "gst-calculator"
  | "emi-calculator"
  | "time-zone-converter"
  | "random-number-generator"
  | "decision-maker"
  | "daily-prompt-generator";

export type ToolInputType =
  | "text"
  | "code"
  | "url"
  | "timer"
  | "generator"
  | "picker"
  | "seo"
  | "calculator"
  | "converter"
  | "color"
  | "image"
  | "file"
  | "password"
  | "date"
  | "utility";

export type ToolSort = "popular" | "newest" | "az" | "easy-first";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  categorySlug: string;
  difficulty: ToolDifficulty;
  icon: string;
  keywords: string[];
  tags: string[];
  isFeatured: boolean;
  isPopular: boolean;
  isNew: boolean;
  componentKey?: ToolComponentKey | string;
  inputType?: ToolInputType;
  estimatedUseTime: string;
  faqs: ToolFaq[];
  howToUse: string[];
  examples: string[];
  relatedToolSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  whatItDoes: string;
  useCases: string[];
  tips: string[];
  searchIntent: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface ToolCategory {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  icon: string;
  accent: string;
  isUpcoming?: boolean;
  featuredToolSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  relatedCategorySlugs: string[];
}

export interface ToolCollection {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  categorySlugs: string[];
  tags: string[];
  featuredToolSlugs: string[];
  relatedCategorySlugs: string[];
  seoTitle: string;
  seoDescription: string;
  faqs: ToolFaq[];
}
