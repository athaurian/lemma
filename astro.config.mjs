import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

const markdownProcessor = unified({
  remarkPlugins: [remarkMath],
  rehypePlugins: [[rehypeKatex, { throwOnError: true, strict: "error", output: "html" }]],
});

export default defineConfig({
  output: "static",
  trailingSlash: "ignore",
  markdown: {
    processor: markdownProcessor,
  },
});
