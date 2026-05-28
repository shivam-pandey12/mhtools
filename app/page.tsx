import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, LibraryBig, Sparkles, Zap } from "lucide-react";
import { WebsiteJsonLd } from "@/components/seo/json-ld";
import { AnimatedBackground } from "@/components/sections/animated-background";
import { FloatingToolCards } from "@/components/sections/floating-tool-cards";
import { SectionHeading } from "@/components/sections/section-heading";
import { CategoryCard } from "@/components/tools/category-card";
import { FavoriteToolsSection } from "@/components/tools/favorite-tools-section";
import { FeaturedToolsGrid } from "@/components/tools/featured-tools-grid";
import { RecentTools } from "@/components/tools/recent-tools";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolSearch } from "@/components/tools/tool-search";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/tools/categories";
import { toolCollections } from "@/lib/tools/collections";
import {
  calculatorUtilityTools,
  creatorGrowthTools,
  developerCssTools,
  developerFavoriteTools,
  featuredTools,
  funQuickTools,
  imageTools,
  newSeoTools,
  newTools,
  popularTools,
  seoStarterTools,
  studentHelperTools,
  studentFavoriteTools,
  utilityTools,
  tools
} from "@/lib/tools/registry";

export default function HomePage() {
  return (
    <div className="relative">
      <WebsiteJsonLd />
      <AnimatedBackground />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center">
          <Badge className="w-fit">MH Tools - A MH HORIZON Product</Badge>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold tracking-normal text-foreground sm:text-6xl lg:text-7xl">
            One clean place for fast everyday tools.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            A premium library of useful no-login tools for students, creators, developers, writers,
            and normal users.
          </p>
          <div className="mt-8">
            <ToolSearch />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/tools">
                Explore Tools <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#categories">
                View Categories <Compass className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-7 grid max-w-xl grid-cols-3 gap-3">
            {[
              [tools.length, "Live tools"],
              [categories.length, "Categories"],
              [toolCollections.length, "Collections"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-border/60 bg-background/55 p-3">
                <p className="text-xl font-bold text-foreground">{value}</p>
                <p className="text-xs font-semibold text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="marble-band royale-border relative overflow-hidden rounded-[2rem] p-4 shadow-royale">
          <FloatingToolCards />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured"
          title="Start with polished tools that people actually use."
          description="The first launch set focuses on quick, practical utility instead of heavy workflows."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.slice(0, 6).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      <RecentTools />
      <FavoriteToolsSection />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <FeaturedToolsGrid tools={newTools.slice(0, 6)} title="New tools" description="Freshly added utilities from the latest MH Tools expansion." />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <FeaturedToolsGrid tools={newSeoTools.slice(0, 3)} title="New SEO tools" description="Metadata, schema, hreflang, keywords, and title helpers for launch work." />
          <FeaturedToolsGrid tools={creatorGrowthTools.slice(0, 3)} title="Creator tools" description="Ratios, thumbnails, watermarks, meme text, and color contrast checks." />
          <FeaturedToolsGrid tools={studentHelperTools.slice(0, 3)} title="Student helpers" description="Attendance, revision plans, study plans, marks targets, and CGPA calculations." />
          <FeaturedToolsGrid tools={developerCssTools.slice(0, 3)} title="Developer CSS tools" description="JWT decoding, entities, clamp, shadows, flexbox, and grid snippets." />
          <FeaturedToolsGrid tools={calculatorUtilityTools.slice(0, 3)} title="Calculators & utilities" description="Discounts, GST, EMI estimates, time zones, percentages, and random numbers." />
          <FeaturedToolsGrid tools={studentFavoriteTools.slice(0, 3)} title="Tools for students" description="Timers, calculators, converters, and exam helpers." />
          <FeaturedToolsGrid tools={developerFavoriteTools.slice(0, 3)} title="Tools for developers" description="Formatters, converters, colors, regex, and code utilities." />
          <FeaturedToolsGrid tools={seoStarterTools.slice(0, 3)} title="SEO starter tools" description="Metadata, SERP, keywords, headings, and sitemap helpers." />
          <FeaturedToolsGrid tools={funQuickTools.slice(0, 3)} title="Fun quick tools" description="Safe randomizers and prompt generators for clean group activities." />
          <FeaturedToolsGrid tools={imageTools.slice(0, 3)} title="Image tools" description="Compress, resize, convert, crop, and preview images locally in the browser." />
          <FeaturedToolsGrid tools={utilityTools.slice(0, 3)} title="Student utility" description="Date, password, and everyday helper tools built for quick use." />
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Categories"
          title="A calm library structure for 100+ future tools."
          description="Text, developer, SEO, student, fun, utility, and image tools now grow through the same registry system."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeading
            eyebrow="Popular"
            title="Quick tools for daily work."
            description="Open a tool, paste text, get an answer, and move on."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {popularTools.slice(0, 4).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="royale-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <SectionHeading eyebrow="Why MH Tools" title="Premium utility without the clutter." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Fast by design", "Light client tools, server-rendered pages, and no login wall."],
              ["SEO-ready foundation", "Registry-driven pages, metadata, sitemap, robots, and internal links."],
              ["Built to grow", "The category and component mapping system is ready for larger tool clusters."]
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl bg-background/50 p-5">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Teaser icon={<LibraryBig className="h-5 w-5" />} title="Recently added" text="Image compression, resizing, conversion, file-safe exports, student utilities, and game-night helpers are now live." />
          <Teaser icon={<Zap className="h-5 w-5" />} title="Built to keep growing" text="New clusters continue to plug into search, categories, sitemap, metadata, favorites, and recent tools automatically." />
        </div>
      </section>
    </div>
  );
}

function Teaser({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="royale-panel rounded-3xl p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        {icon || <Sparkles className="h-5 w-5" />}
      </span>
      <h3 className="mt-4 text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}
