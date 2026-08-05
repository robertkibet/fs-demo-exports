/**
 * Tiny static site builder — plain HTML includes, no framework.
 *
 * Syntax in pages/*.html:
 *   <!-- include: partials/header.html -->
 *
 * Output: _site/  (assets copied; pretty URLs for multi-segment pages)
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const pagesDir = join(root, "pages");
const outDir = join(root, "_site");
const assetDirs = ["css", "js", "images", "fonts", "template-help"];

const INCLUDE_RE = /<!--\s*include:\s*([^\s]+)\s*-->/g;

function expandIncludes(source, fromFile, stack = []) {
  return source.replace(INCLUDE_RE, (_, relPath) => {
    const file = join(root, relPath);
    if (!existsSync(file)) {
      throw new Error(`Include not found: ${relPath} (from ${fromFile})`);
    }
    if (stack.includes(file)) {
      throw new Error(`Circular include: ${[...stack, file].join(" -> ")}`);
    }
    const body = readFileSync(file, "utf8");
    return expandIncludes(body, file, [...stack, file]);
  });
}

/** Map source page → output path under _site */
function outPathFor(pageFile) {
  const name = pageFile.replace(/\.html$/, "");
  if (name === "index") return join(outDir, "index.html");
  if (name === "404" || name === "401") return join(outDir, `${name}.html`);
  // pretty URL: /gallery/ → gallery/index.html
  return join(outDir, name, "index.html");
}

function ensureDir(filePath) {
  mkdirSync(dirname(filePath), { recursive: true });
}

// --- build ---
if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const pages = readdirSync(pagesDir).filter((f) => f.endsWith(".html"));
for (const page of pages) {
  const srcPath = join(pagesDir, page);
  const html = expandIncludes(readFileSync(srcPath, "utf8"), srcPath);
  const dest = outPathFor(page);
  ensureDir(dest);
  writeFileSync(dest, html);
  console.log("  ", relative(root, dest));
}

for (const dir of assetDirs) {
  const from = join(root, dir);
  if (!existsSync(from)) continue;
  cpSync(from, join(outDir, dir), { recursive: true });
  console.log("  ", dir + "/");
}

console.log(`\nBuilt ${pages.length} pages → ${relative(root, outDir)}/`);
