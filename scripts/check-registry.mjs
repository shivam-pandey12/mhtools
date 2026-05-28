import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = process.cwd();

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
const rendererSource = fs.readFileSync(path.join(root, "components/tools/tool-renderer.tsx"), "utf8");
const rendererKeys = new Set([...rendererSource.matchAll(/"([^"]+)":\s*lazyTool/g)].map((match) => match[1]));
const categorySlugs = new Set(categories.map((category) => category.slug));
const toolSlugs = new Set(tools.map((tool) => tool.slug));
const collectionSlugs = new Set(collections.map((collection) => collection.slug));
const failures = [];

const requiredTextFields = [
  "slug",
  "name",
  "shortDescription",
  "longDescription",
  "category",
  "categorySlug",
  "difficulty",
  "icon",
  "estimatedUseTime",
  "seoTitle",
  "seoDescription",
  "whatItDoes",
  "searchIntent",
  "primaryKeyword"
];

const requiredArrayFields = [
  "keywords",
  "tags",
  "faqs",
  "howToUse",
  "examples",
  "relatedToolSlugs",
  "useCases",
  "tips",
  "secondaryKeywords"
];

function addFailure(message) {
  failures.push(message);
}

const seenSlugs = new Set();
const seenNames = new Set();
const seenCategorySlugs = new Set();
const seenCategoryNames = new Set();
const seenGuideSlugs = new Set();
const seenGuideTitles = new Set();
const seenCollectionNames = new Set();

for (const tool of tools) {
  if (seenSlugs.has(tool.slug)) addFailure(`Duplicate tool slug: ${tool.slug}`);
  seenSlugs.add(tool.slug);
  if (seenNames.has(tool.name.toLowerCase())) addFailure(`Duplicate tool name: ${tool.name}`);
  seenNames.add(tool.name.toLowerCase());

  for (const field of requiredTextFields) {
    if (typeof tool[field] !== "string" || tool[field].trim().length === 0) {
      addFailure(`${tool.slug}: missing required text field ${field}`);
    }
  }

  for (const field of requiredArrayFields) {
    if (!Array.isArray(tool[field]) || tool[field].length === 0) {
      addFailure(`${tool.slug}: missing required array field ${field}`);
    }
  }

  if (!categorySlugs.has(tool.categorySlug)) {
    addFailure(`${tool.slug}: unknown categorySlug ${tool.categorySlug}`);
  }

  if (typeof tool.componentKey !== "string" || tool.componentKey.trim().length === 0) {
    addFailure(`${tool.slug}: missing componentKey`);
  } else if (!rendererKeys.has(tool.componentKey)) {
    addFailure(`${tool.slug}: componentKey ${tool.componentKey} is not mapped in ToolRenderer`);
  }

  for (const relatedSlug of tool.relatedToolSlugs ?? []) {
    if (!toolSlugs.has(relatedSlug)) {
      addFailure(`${tool.slug}: unknown relatedToolSlug ${relatedSlug}`);
    }
  }
}

for (const category of categories) {
  if (seenCategorySlugs.has(category.slug)) addFailure(`Duplicate category slug: ${category.slug}`);
  seenCategorySlugs.add(category.slug);
  if (seenCategoryNames.has(category.name.toLowerCase())) addFailure(`Duplicate category name: ${category.name}`);
  seenCategoryNames.add(category.name.toLowerCase());

  if (!category.slug || !category.name || !category.seoTitle || !category.seoDescription) {
    addFailure(`Category ${category.slug ?? "(missing slug)"} is missing required metadata`);
  }

  for (const toolSlug of category.featuredToolSlugs ?? []) {
    if (!toolSlugs.has(toolSlug)) {
      addFailure(`Category ${category.slug}: unknown featuredToolSlug ${toolSlug}`);
    }
  }

  for (const categorySlug of category.relatedCategorySlugs ?? []) {
    if (!categorySlugs.has(categorySlug)) {
      addFailure(`Category ${category.slug}: unknown relatedCategorySlug ${categorySlug}`);
    }
  }

  const categoryTools = tools.filter((tool) => tool.categorySlug === category.slug);
  if (!category.isUpcoming && categoryTools.length === 0) {
    addFailure(`Category ${category.slug}: active category has no tools`);
  }
}

for (const collection of collections) {
  if (collectionSlugs.size !== collections.length) {
    addFailure("Collection slugs must be unique");
    break;
  }

  if (seenCollectionNames.has(collection.name.toLowerCase())) addFailure(`Duplicate collection name: ${collection.name}`);
  seenCollectionNames.add(collection.name.toLowerCase());

  if (!collection.slug || !collection.name || !collection.seoTitle || !collection.seoDescription) {
    addFailure(`Collection ${collection.slug ?? "(missing slug)"} is missing required metadata`);
  }

  for (const categorySlug of collection.categorySlugs ?? []) {
    if (!categorySlugs.has(categorySlug)) {
      addFailure(`Collection ${collection.slug}: unknown categorySlug ${categorySlug}`);
    }
  }

  for (const toolSlug of collection.featuredToolSlugs ?? []) {
    if (!toolSlugs.has(toolSlug)) {
      addFailure(`Collection ${collection.slug}: unknown featuredToolSlug ${toolSlug}`);
    }
  }

  for (const categorySlug of collection.relatedCategorySlugs ?? []) {
    if (!categorySlugs.has(categorySlug)) {
      addFailure(`Collection ${collection.slug}: unknown relatedCategorySlug ${categorySlug}`);
    }
  }

  const mappedTools = tools.filter((tool) => {
    return (
      collection.categorySlugs.includes(tool.categorySlug) ||
      tool.tags.some((tag) => collection.tags.includes(tag)) ||
      tool.keywords.some((keyword) => collection.tags.includes(keyword))
    );
  });

  if (mappedTools.length === 0) {
    addFailure(`Collection ${collection.slug}: does not map to any tools`);
  }

  for (const toolSlug of collection.featuredToolSlugs ?? []) {
    if (!mappedTools.some((tool) => tool.slug === toolSlug)) {
      addFailure(`Collection ${collection.slug}: featuredToolSlug ${toolSlug} is not included by collection filters`);
    }
  }
}

for (const guide of guides) {
  if (seenGuideSlugs.has(guide.slug)) addFailure(`Duplicate guide slug: ${guide.slug}`);
  seenGuideSlugs.add(guide.slug);
  if (seenGuideTitles.has(guide.title.toLowerCase())) addFailure(`Duplicate guide title: ${guide.title}`);
  seenGuideTitles.add(guide.title.toLowerCase());

  for (const field of ["slug", "title", "description", "seoTitle", "seoDescription", "primaryKeyword"]) {
    if (typeof guide[field] !== "string" || guide[field].trim().length === 0) {
      addFailure(`${guide.slug}: missing required guide field ${field}`);
    }
  }

  if (!Array.isArray(guide.sections) || guide.sections.length === 0) {
    addFailure(`${guide.slug}: guide must include sections`);
  }

  for (const toolSlug of guide.relatedToolSlugs ?? []) {
    if (!toolSlugs.has(toolSlug)) {
      addFailure(`${guide.slug}: unknown guide relatedToolSlug ${toolSlug}`);
    }
  }
}

if (failures.length > 0) {
  console.error("Registry check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(
  `Tool check passed: ${tools.length} tools, ${categories.length} categories, ${collections.length} collections, ${guides.length} guides, ${rendererKeys.size} component mappings.`
);
