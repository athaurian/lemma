import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { problemSchema } from "../pipeline/lib/problem_schema.mjs";

// `deferRender` keeps the rendered HTML of every entry out of the content
// data store. Nothing here calls `render(entry)`, and the eagerly rendered
// store of the full corpus exceeds V8's maximum string length during the
// build (see the Astro content virtual module).
const problems = defineCollection({
  loader: glob({ base: "./src/content/problems", pattern: "**/*.md", deferRender: true }),
  schema: problemSchema,
});

export const collections = { problems };
