import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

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
  // Caches rendered pages between builds in node_modules/.astro.
  experimental: { incrementalBuild: true },
  trailingSlash: "ignore",
  markdown: {
    processor: markdownProcessor,
  },
});
