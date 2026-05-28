"use client";

import dynamic from "next/dynamic";
import { Component, type ComponentType, type ReactNode } from "react";
import type { ToolComponentKey } from "@/lib/tools/types";
import { ToolComingSoon } from "./tool-coming-soon";

function ToolLoading() {
  return (
    <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/50 p-6" role="status" aria-live="polite">
      <div className="h-4 w-36 animate-pulse rounded-full bg-primary/20" />
      <div className="h-28 animate-pulse rounded-2xl bg-muted/70" />
      <div className="flex flex-wrap gap-2">
        <div className="h-10 w-28 animate-pulse rounded-full bg-primary/20" />
        <div className="h-10 w-24 animate-pulse rounded-full bg-muted/70" />
      </div>
      <span className="sr-only">Loading tool interface...</span>
    </div>
  );
}

class ToolErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-sm leading-6 text-red-700 dark:text-red-200">
          This tool could not load. Refresh the page, or report the problem if it keeps happening.
        </div>
      );
    }

    return this.props.children;
  }
}

function lazyTool(loader: () => Promise<ComponentType>) {
  return dynamic(loader, { loading: ToolLoading });
}

const toolComponents: Partial<Record<ToolComponentKey, ComponentType>> = {
  "word-counter": lazyTool(() => import("@/components/tools/implementations/text-tools").then((module) => module.WordCounterTool)),
  "character-counter": lazyTool(() => import("@/components/tools/implementations/text-tools").then((module) => module.CharacterCounterTool)),
  "case-converter": lazyTool(() => import("@/components/tools/implementations/text-tools").then((module) => module.CaseConverterTool)),
  "remove-extra-spaces": lazyTool(() => import("@/components/tools/implementations/text-tools").then((module) => module.RemoveExtraSpacesTool)),
  "slug-generator": lazyTool(() => import("@/components/tools/implementations/text-tools").then((module) => module.SlugGeneratorTool)),
  "line-counter": lazyTool(() => import("@/components/tools/implementations/text-tools-phase2").then((module) => module.LineCounterTool)),
  "duplicate-line-remover": lazyTool(() => import("@/components/tools/implementations/text-tools-phase2").then((module) => module.DuplicateLineRemoverTool)),
  "text-repeater": lazyTool(() => import("@/components/tools/implementations/text-tools-phase2").then((module) => module.TextRepeaterTool)),
  "lorem-ipsum-generator": lazyTool(() => import("@/components/tools/implementations/text-tools-phase2").then((module) => module.LoremIpsumGeneratorTool)),
  "title-capitalizer": lazyTool(() => import("@/components/tools/implementations/text-tools-phase2").then((module) => module.TitleCapitalizerTool)),
  "markdown-previewer": lazyTool(() => import("@/components/tools/implementations/text-tools-phase3").then((module) => module.MarkdownPreviewerTool)),
  "text-to-hashtags": lazyTool(() => import("@/components/tools/implementations/text-tools-phase3").then((module) => module.TextToHashtagsTool)),
  "text-reverser": lazyTool(() => import("@/components/tools/implementations/text-tools-phase3").then((module) => module.TextReverserTool)),
  "alphabetical-sorter": lazyTool(() => import("@/components/tools/implementations/text-tools-phase3").then((module) => module.AlphabeticalSorterTool)),
  "find-and-replace-text": lazyTool(() => import("@/components/tools/implementations/text-tools-phase3").then((module) => module.FindAndReplaceTextTool)),
  "json-formatter": lazyTool(() => import("@/components/tools/implementations/developer-tools").then((module) => module.JsonFormatterTool)),
  "url-encoder-decoder": lazyTool(() => import("@/components/tools/implementations/developer-tools").then((module) => module.UrlEncoderDecoderTool)),
  "base64-encoder-decoder": lazyTool(() => import("@/components/tools/implementations/developer-tools").then((module) => module.Base64EncoderDecoderTool)),
  "qr-code-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools").then((module) => module.QrCodeGeneratorTool)),
  "uuid-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase2").then((module) => module.UuidGeneratorTool)),
  "timestamp-converter": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase2").then((module) => module.TimestampConverterTool)),
  "html-formatter": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase2").then((module) => module.HtmlFormatterTool)),
  "css-formatter": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase2").then((module) => module.CssFormatterTool)),
  "javascript-formatter": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase3").then((module) => module.JavaScriptFormatterTool)),
  "color-picker-converter": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase3").then((module) => module.ColorPickerConverterTool)),
  "gradient-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase3").then((module) => module.GradientGeneratorTool)),
  "regex-tester": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase3").then((module) => module.RegexTesterTool)),
  "javascript-minifier": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase3").then((module) => module.JavaScriptMinifierTool)),
  "meta-title-checker": lazyTool(() => import("@/components/tools/implementations/seo-tools").then((module) => module.MetaTitleCheckerTool)),
  "meta-description-checker": lazyTool(() => import("@/components/tools/implementations/seo-tools").then((module) => module.MetaDescriptionCheckerTool)),
  "robots-txt-generator": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase2").then((module) => module.RobotsTxtGeneratorTool)),
  "serp-preview-tool": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase2").then((module) => module.SerpPreviewTool)),
  "keyword-density-checker": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase3").then((module) => module.KeywordDensityCheckerTool)),
  "open-graph-preview-tool": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase3").then((module) => module.OpenGraphPreviewTool)),
  "heading-structure-checker": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase3").then((module) => module.HeadingStructureCheckerTool)),
  "canonical-url-checker": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase3").then((module) => module.CanonicalUrlCheckerTool)),
  "sitemap-url-list-generator": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase3").then((module) => module.SitemapUrlListGeneratorTool)),
  "meta-tags-generator": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase7").then((module) => module.MetaTagsGeneratorTool)),
  "schema-markup-generator": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase7").then((module) => module.SchemaMarkupGeneratorTool)),
  "hreflang-tag-generator": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase7").then((module) => module.HreflangTagGeneratorTool)),
  "url-slug-audit": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase7").then((module) => module.UrlSlugAuditTool)),
  "keyword-grouping-tool": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase7").then((module) => module.KeywordGroupingTool)),
  "title-ideas-generator": lazyTool(() => import("@/components/tools/implementations/seo-tools-phase7").then((module) => module.TitleIdeasGeneratorTool)),
  "pomodoro-timer": lazyTool(() => import("@/components/tools/implementations/student-tools").then((module) => module.PomodoroTimerTool)),
  "marks-percentage-calculator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase3").then((module) => module.MarksPercentageCalculatorTool)),
  "exam-countdown": lazyTool(() => import("@/components/tools/implementations/student-tools-phase3").then((module) => module.ExamCountdownTool)),
  "study-timer": lazyTool(() => import("@/components/tools/implementations/student-tools-phase3").then((module) => module.StudyTimerTool)),
  "unit-converter": lazyTool(() => import("@/components/tools/implementations/student-tools-phase3").then((module) => module.UnitConverterTool)),
  "scientific-calculator-lite": lazyTool(() => import("@/components/tools/implementations/student-tools-phase3").then((module) => module.ScientificCalculatorLiteTool)),
  "gpa-percentage-calculator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase4").then((module) => module.GpaPercentageCalculatorTool)),
  "formula-sheet-generator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase4").then((module) => module.FormulaSheetGeneratorTool)),
  "age-calculator": lazyTool(() => import("@/components/tools/implementations/utility-tools").then((module) => module.AgeCalculatorTool)),
  "date-difference-calculator": lazyTool(() => import("@/components/tools/implementations/utility-tools").then((module) => module.DateDifferenceCalculatorTool)),
  "password-generator": lazyTool(() => import("@/components/tools/implementations/utility-tools").then((module) => module.PasswordGeneratorTool)),
  "percentage-change-calculator": lazyTool(() => import("@/components/tools/implementations/utility-tools-phase7").then((module) => module.PercentageChangeCalculatorTool)),
  "discount-calculator": lazyTool(() => import("@/components/tools/implementations/utility-tools-phase7").then((module) => module.DiscountCalculatorTool)),
  "gst-calculator": lazyTool(() => import("@/components/tools/implementations/utility-tools-phase7").then((module) => module.GstCalculatorTool)),
  "emi-calculator": lazyTool(() => import("@/components/tools/implementations/utility-tools-phase7").then((module) => module.EmiCalculatorTool)),
  "time-zone-converter": lazyTool(() => import("@/components/tools/implementations/utility-tools-phase7").then((module) => module.TimeZoneConverterTool)),
  "random-number-generator": lazyTool(() => import("@/components/tools/implementations/utility-tools-phase7").then((module) => module.RandomNumberGeneratorTool)),
  "spin-the-wheel": lazyTool(() => import("@/components/tools/implementations/fun-tools").then((module) => module.SpinTheWheelTool)),
  "random-team-maker": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase2").then((module) => module.RandomTeamMakerTool)),
  "truth-or-dare-generator": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase3").then((module) => module.TruthOrDareGeneratorTool)),
  "would-you-rather-generator": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase3").then((module) => module.WouldYouRatherGeneratorTool)),
  "dumb-charades-generator": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase3").then((module) => module.DumbCharadesGeneratorTool)),
  "rapid-fire-question-generator": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase3").then((module) => module.RapidFireQuestionGeneratorTool)),
  "antakshari-prompt-generator": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase4").then((module) => module.AntakshariPromptGeneratorTool)),
  "scoreboard": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase4").then((module) => module.ScoreboardTool)),
  "timer-battle": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase4").then((module) => module.TimerBattleTool)),
  "decision-maker": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase7").then((module) => module.DecisionMakerTool)),
  "daily-prompt-generator": lazyTool(() => import("@/components/tools/implementations/fun-tools-phase7").then((module) => module.DailyPromptGeneratorTool)),
  "image-compressor": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.ImageCompressorTool)),
  "image-resizer": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.ImageResizerTool)),
  "image-converter": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.ImageConverterTool)),
  "image-cropper": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.ImageCropperTool)),
  "favicon-generator": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.FaviconGeneratorTool)),
  "image-to-base64": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.ImageToBase64Tool)),
  "color-palette-extractor": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.ColorPaletteExtractorTool)),
  "social-media-thumbnail-preview": lazyTool(() => import("@/components/tools/implementations/image-tools").then((module) => module.SocialMediaThumbnailPreviewTool)),
  "aspect-ratio-calculator": lazyTool(() => import("@/components/tools/implementations/creator-tools-phase7").then((module) => module.AspectRatioCalculatorTool)),
  "thumbnail-text-preview": lazyTool(() => import("@/components/tools/implementations/creator-tools-phase7").then((module) => module.ThumbnailTextPreviewTool)),
  "image-watermark-tool": lazyTool(() => import("@/components/tools/implementations/creator-tools-phase7").then((module) => module.ImageWatermarkTool)),
  "meme-text-maker": lazyTool(() => import("@/components/tools/implementations/creator-tools-phase7").then((module) => module.MemeTextMakerTool)),
  "color-contrast-checker": lazyTool(() => import("@/components/tools/implementations/creator-tools-phase7").then((module) => module.ColorContrastCheckerTool)),
  "attendance-calculator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase7").then((module) => module.AttendanceCalculatorTool)),
  "exam-marks-target-calculator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase7").then((module) => module.ExamMarksTargetCalculatorTool)),
  "revision-timetable-generator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase7").then((module) => module.RevisionTimetableGeneratorTool)),
  "study-plan-generator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase7").then((module) => module.StudyPlanGeneratorTool)),
  "cgpa-calculator": lazyTool(() => import("@/components/tools/implementations/student-tools-phase7").then((module) => module.CgpaCalculatorTool)),
  "jwt-decoder": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase7").then((module) => module.JwtDecoderTool)),
  "html-entity-encoder-decoder": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase7").then((module) => module.HtmlEntityEncoderDecoderTool)),
  "css-clamp-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase7").then((module) => module.CssClampGeneratorTool)),
  "box-shadow-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase7").then((module) => module.BoxShadowGeneratorTool)),
  "flexbox-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase7").then((module) => module.FlexboxGeneratorTool)),
  "css-grid-generator": lazyTool(() => import("@/components/tools/implementations/developer-tools-phase7").then((module) => module.CssGridGeneratorTool))
};

export function ToolRenderer({ componentKey }: { componentKey?: string }) {
  const Component = componentKey ? toolComponents[componentKey as ToolComponentKey] : undefined;
  return <ToolErrorBoundary>{Component ? <Component /> : <ToolComingSoon />}</ToolErrorBoundary>;
}
