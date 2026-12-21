#!/usr/bin/env node
// Verify the built dist/ output for the Phase 7 gate.
//
// Usage: node pipeline/scripts/verify_dist.mjs
//
// Checks:
//   1. Every problem in src/content/problems has its runtime summary and
//      solution JSON. A shared 404 shell serves the question routes, and paper
//      stubs still point at their canonical pages.
//   2. Zero broken /diagrams/ links.
//   3. Zero unrendered KaTeX error spans (.katex-error).
//   4. All fonts and KaTeX assets are bundled locally (no CDN references).
//   5. When ASTRO_BASE is set (GitHub Pages build), every root-relative URL
//      in the built HTML carries the base prefix. The base does not affect
//      file paths inside dist/, so existence checks strip it.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = process.cwd();
const DIST = join(ROOT, "dist");
if (existsSync(join(DIST, ".subset"))) {
  console.error(
    "dist is a subset build (LEMMA_SUBSET=1), not the full site. Run a full build first.",
  );
  process.exit(1);
}
const CONTENT = join(ROOT, "src", "content", "problems");
const BASE = (process.env.ASTRO_BASE ?? "").replace(/\/$/, "");
const KB = 1024;

const errors = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error("dist/ not found, run the build first");
  process.exit(1);
}

const distFiles = walk(DIST);
const htmlFiles = distFiles.filter((f) => extname(f) === ".html");
const jsonFiles = distFiles.filter((f) => extname(f) === ".json");
const html = new Map(htmlFiles.map((f) => [f, readFileSync(f, "utf8")]));
const textFiles = [...html.entries(), ...jsonFiles.map((f) => [f, readFileSync(f, "utf8")])];

// 1. every problem has its on-demand payload, and the shared shell is present
const shellFile = join(DIST, "404.html");
if (!existsSync(shellFile)) {
  errors.push("shared question shell not built: 404.html");
} else {
  const shell = readFileSync(shellFile, "utf8");
  if (!shell.includes('id="question-browser"'))
    errors.push("shared question shell has no question browser");
  for (const course of ["calc1", "dm1", "alin", "calc2", "dm2"]) {
    if (!shell.includes(`data-question-shell="${course}"`))
      errors.push(`shared question shell missing course ${course}`);
  }
}
if (!existsSync(join(DIST, "data", "counts.json"))) errors.push("counts payload not built");

function canonicalPath(html) {
  const match = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!match) return null;
  const pathname = new URL(match[1]).pathname;
  return BASE && pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length) : pathname;
}

function checkStub(stubPath, label) {
  if (!existsSync(stubPath)) {
    errors.push(`stub not built: ${label}`);
    return;
  }
  const target = canonicalPath(readFileSync(stubPath, "utf8"));
  if (!target) errors.push(`stub has no canonical link: ${label}`);
  else if (!existsSync(join(DIST, target, "index.html")))
    errors.push(`canonical page missing for ${label}: ${target}`);
}

const problemFiles = readdirSync(CONTENT).filter((n) => n.endsWith(".md"));
for (const md of problemFiles) {
  const id = md.replace(/\.md$/, "");
  const payload = join(DIST, "data", "problems", `${id}.json`);
  if (!existsSync(payload)) errors.push(`problem payload not built: ${id}`);
  const solution = join(DIST, "data", "problems", "solution", `${id}.json`);
  if (!existsSync(solution)) errors.push(`solution payload not built: ${id}`);
  if (existsSync(payload) && statSync(payload).size > 260 * KB)
    errors.push(`problem payload over budget: ${id} ${statSync(payload).size}`);
  if (existsSync(solution) && statSync(solution).size > 320 * KB)
    errors.push(`solution payload over budget: ${id} ${statSync(solution).size}`);
}

// 3. size budgets keep payload and asset growth visible
const coursesDir = join(DIST, "data", "courses");
if (existsSync(coursesDir)) {
  for (const name of readdirSync(coursesDir).filter((n) => n.endsWith(".json"))) {
    // Budget the gzipped size, which is what the browser downloads.
    // The raw JSON is larger than the gzipped download as the corpus grows.
    const size = gzipSync(readFileSync(join(coursesDir, name))).length;
    if (size > 450 * KB) errors.push(`course index over budget: ${name} ${size} gzipped`);
  }
}

const assetsDir = join(DIST, "_astro");
let assetSummary = "";
if (existsSync(assetsDir)) {
  const assets = readdirSync(assetsDir);
  const legacyFonts = assets.filter((name) => /\.(woff|ttf)$/.test(name));
  if (legacyFonts.length) errors.push(`non-woff2 fonts shipped: ${legacyFonts.join(", ")}`);
  const total = (suffix) =>
    assets
      .filter((name) => name.endsWith(suffix))
      .reduce((sum, name) => sum + statSync(join(assetsDir, name)).size, 0);
  const budgets = [
    ["js", total(".js"), 60 * KB],
    ["css", total(".css"), 70 * KB],
    ["fonts", total(".woff2"), 400 * KB],
  ];
  for (const [label, size, limit] of budgets) {
    if (size > limit) errors.push(`asset budget exceeded: ${label} ${size} > ${limit}`);
  }
  assetSummary = budgets.map(([label, size]) => `${label} ${Math.round(size / KB)} KB`).join(", ");
}

const paperStubs = join(DIST, "paper");
if (existsSync(paperStubs)) {
  for (const slug of readdirSync(paperStubs))
    checkStub(join(paperStubs, slug, "index.html"), `paper ${slug}`);
}

// 2. broken diagram links, in pages and in the on-demand question payloads.
// Attribute URLs (img src in HTML, including JSON-escaped payload HTML) must
// carry the base prefix when ASTRO_BASE is set. Raw Markdown occurrences such
// as ![alt](/diagrams/x.png) occur in verbatim source text fields that are
// never fetched, so only their existence in dist is checked.
let diagramRefs = 0;
const checkDiagramRef = (file, url, requireBase) => {
  diagramRefs += 1;
  const inDist = BASE && url.startsWith(`${BASE}/`) ? url.slice(BASE.length) : url;
  if (requireBase && BASE && !url.startsWith(`${BASE}/`))
    errors.push(`diagram link ${url} in ${relative(DIST, file)} lacks the ${BASE} base prefix`);
  if (!existsSync(join(DIST, inDist.slice(1))))
    errors.push(`broken diagram link ${url} in ${relative(DIST, file)}`);
};
for (const [file, text] of textFiles) {
  for (const m of text.matchAll(/src=\\?"((?:\/[^"\\]*?)?\/diagrams\/[^"\\]+?)\\?"/g)) {
    checkDiagramRef(file, m[1], true);
  }
  for (const m of text.matchAll(/\]\((\/diagrams\/[^)\s]+)\)/g)) {
    checkDiagramRef(file, m[1], false);
  }
}

// 3. unrendered KaTeX errors
for (const [file, text] of html) {
  if (text.includes("katex-error")) errors.push(`katex-error span in ${relative(DIST, file)}`);
}

// 4. external assets (fonts, CSS, JS from CDNs)
for (const [file, text] of textFiles) {
  for (const m of text.matchAll(/https?:\/\/[^"'\s\\]+/g)) {
    const url = m[0];
    if (/\.(css|js|woff2?|ttf|otf)(\?|$)/.test(url) || /fonts\.|cdn\.|unpkg|jsdelivr/.test(url)) {
      errors.push(`external asset ${url} in ${relative(DIST, file)}`);
    }
  }
}
for (const f of distFiles.filter((f) => extname(f) === ".css")) {
  const css = readFileSync(f, "utf8");
  for (const m of css.matchAll(/url\((['"]?)(https?:\/\/[^)'"]+)/g)) {
    errors.push(`external asset ${m[2]} in ${relative(DIST, f)}`);
  }
}

// 5. root-relative URLs carry the base prefix when ASTRO_BASE is set
if (BASE) {
  for (const [file, text] of html) {
    for (const m of text.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const url = m[1];
      if (url.startsWith("//")) continue;
      if (!url.startsWith(`${BASE}/`))
        errors.push(`URL ${url} in ${relative(DIST, file)} lacks the ${BASE} base prefix`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  `dist OK: ${htmlFiles.length} pages, ${problemFiles.length} problems, ${diagramRefs} diagram references, 0 external assets${assetSummary ? `, ${assetSummary}` : ""}`,
);
