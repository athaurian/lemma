import { writeFile } from "node:fs/promises";
import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import katex from "katex";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

// Memoize KaTeX across pages. Inline formulas repeat heavily (roughly 60% of
// inline renders are hits on the current corpus), and rehype-katex calls
// katex.renderToString at render time, so wrapping that one call keeps its
// behavior identical. Display formulas barely repeat, so the key includes
// the display mode.
const katexRender = katex.renderToString;
const katexCache = new Map();
katex.renderToString = (tex, options = {}) => {
  const key = `${options.displayMode ? "d" : "i"}:${tex}`;
  let html = katexCache.get(key);
  if (html === undefined) {
    html = katexRender(tex, options);
    katexCache.set(key, html);
  }
  return html;
};

// `LEMMA_SUBSET=1` builds only the curated UI corpus (`src/data/ui-subset.ts`).
// The marker file makes `verify_dist.mjs` refuse such a dist.
const subsetMode = process.env.LEMMA_SUBSET === "1";
const subsetMarker = {
  name: "subset-marker",
  hooks: {
    "astro:build:start": () => {
      if (subsetMode) console.warn("[subset] LEMMA_SUBSET=1: building the curated UI corpus only");
    },
    "astro:build:done": async ({ dir }) => {
      if (subsetMode) await writeFile(new URL(".subset", dir), "subset build, not the full site\n");
    },
  },
};

const markdownProcessor = unified({
  remarkPlugins: [remarkMath],
  rehypePlugins: [[rehypeKatex, { throwOnError: true, strict: "error", output: "html" }]],
});

export default defineConfig({
  // GitHub Pages serves this project site under /lemma/. The deploy workflow
  // sets ASTRO_BASE=/lemma. Local builds keep the root base.
  site: "https://athaurian.github.io",
  base: process.env.ASTRO_BASE || "/",
  output: "static",
  integrations: [subsetMarker],
  // Caches rendered pages between builds in node_modules/.astro.
  experimental: { incrementalBuild: true },
  trailingSlash: "ignore",
  markdown: {
    processor: markdownProcessor,
  },
});
