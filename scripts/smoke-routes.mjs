import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = process.cwd();
const baseUrl = (process.env.SITE_URL ?? process.env.MH_TOOLS_BASE_URL ?? "http://127.0.0.1:3000").replace(/\/$/, "");

function loadTsModule(relativePath, overrides = {}) {
  const filePath = path.join(root, relativePath);
  const source = fs.readFileSync(filePath, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true
    },
    fileName: filePath
  }).outputText;

  const loadedModule = { exports: {} };
  const dirname = path.dirname(filePath);

  const localRequire = (specifier) => {
    if (overrides[specifier]) return overrides[specifier];
    if (specifier === "./types" || specifier.endsWith("/types")) return {};
    if (specifier.startsWith("./") || specifier.startsWith("../")) {
      const candidate = path.relative(root, path.resolve(dirname, specifier)).replaceAll("\\", "/");
      return loadTsModule(`${candidate}.ts`, overrides);
    }
    return require(specifier);
  };

  vm.runInNewContext(compiled, {
    exports: loadedModule.exports,
    module: loadedModule,
    require: localRequire,
    console,
    process
  }, { filename: filePath });

  return loadedModule.exports;
}

const categoriesModule = loadTsModule("lib/tools/categories.ts");
const registryModule = loadTsModule("lib/tools/registry.ts", {
  "./categories": categoriesModule
});
const collectionsModule = loadTsModule("lib/tools/collections.ts", {
  "./categories": categoriesModule,
  "./registry": registryModule
});
const guidesModule = loadTsModule("lib/guides.ts");

const tools = registryModule.tools ?? [];
const categories = categoriesModule.categories ?? [];
const collections = collectionsModule.toolCollections ?? [];
const guides = guidesModule.guides ?? [];

const requiredCategorySlugs = [
  "text-tools",
  "developer-tools",
  "seo-tools",
  "student-tools",
  "fun-tools",
  "image-tools"
];

const requiredCollectionSlugs = [
  "creator-tools",
  "student-tools",
  "developer-tools",
  "seo-tools",
  "fun-tools",
  "utility-tools"
];

const requestedRepresentativeToolSlugs = [
  "word-counter",
  "json-formatter",
  "keyword-density-checker",
  "pomodoro-timer",
  "spin-the-wheel",
  "image-compressor",
  "password-generator",
  "meta-tags-generator",
  "schema-markup-generator",
  "aspect-ratio-calculator",
  "image-watermark-tool",
  "attendance-calculator",
  "jwt-decoder",
  "css-clamp-generator",
  "emi-calculator",
  "time-zone-converter",
  "decision-maker"
];

const representativeTools = Array.from(
  new Map(
    [
      ...requestedRepresentativeToolSlugs.map((slug) => tools.find((tool) => tool.slug === slug)),
      ...categories.map((category) => tools.find((tool) => tool.categorySlug === category.slug))
    ]
      .filter(Boolean)
      .map((tool) => [tool.slug, tool])
  ).values()
);

function route(path, expected = [200]) {
  return { path, expected };
}

const routes = [
  route("/"),
  route("/tools"),
  route("/categories"),
  route("/popular"),
  route("/new"),
  route("/guides"),
  route("/request-tool"),
  route("/about"),
  route("/privacy"),
  route("/terms"),
  route("/contact"),
  ...tools.map((tool) => route(`/tools/${tool.slug}`)),
  ...representativeTools.map((tool) => route(`/tools/${tool.slug}`)),
  ...requiredCategorySlugs.map((slug) => route(`/categories/${slug}`)),
  ...categories.map((category) => route(`/categories/${category.slug}`)),
  ...requiredCollectionSlugs.map((slug) => route(`/collections/${slug}`)),
  ...collections.map((collection) => route(`/collections/${collection.slug}`)),
  ...guides.map((guide) => route(`/guides/${guide.slug}`)),
  route("/tools/not-real-tool", [404]),
  route("/categories/not-real-category", [404]),
  route("/collections/not-real-collection", [404]),
  route("/guides/not-real-guide", [404]),
  route("/sitemap.xml"),
  route("/robots.txt")
];

const uniqueRoutes = Array.from(new Map(routes.map((item) => [item.path, item])).values());

const failures = [];

for (const route of uniqueRoutes) {
  const url = `${baseUrl}${route.path}`;
  try {
    const response = await fetch(url, { redirect: "manual" });
    if (!route.expected.includes(response.status)) {
      failures.push(`${route.path}: expected ${route.expected.join("/")} but got ${response.status}`);
      continue;
    }

    if (response.status === 200 && !route.path.endsWith(".xml") && !route.path.endsWith(".txt")) {
      const body = await response.text();
      if (!body.includes("MH Tools")) {
        failures.push(`${route.path}: response did not include MH Tools marker text`);
      }
    }
  } catch (error) {
    failures.push(`${route.path}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failures.length > 0) {
  console.error(`Smoke route check failed against ${baseUrl}:`);
  for (const failure of failures) console.error(`- ${failure}`);
  console.error("Start the app first, or set SITE_URL / MH_TOOLS_BASE_URL to a running preview URL.");
  process.exit(1);
}

console.log(`Smoke route check passed: ${uniqueRoutes.length} routes against ${baseUrl}.`);
