import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { problemSchema } from "../pipeline/lib/problem_schema.mjs";

const problems = defineCollection({
  loader: glob({ base: "./src/content/problems", pattern: "**/*.md" }),
  schema: problemSchema,
});

export const collections = { problems };
