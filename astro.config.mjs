import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const markdownProcessor = unified({
  remarkPlugins: [remarkMath],
  rehypePlugins: [[rehypeKatex, { throwOnError: true, strict: 'error', output: 'html' }]],
});

export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  markdown: {
    processor: markdownProcessor,
  },
});
