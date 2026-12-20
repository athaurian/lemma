import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { problemSchema } from "../pipeline/lib/problem_schema.mjs";

// `deferRender` keeps the rendered HTML of every entry out of the content
// data store. Nothing here calls `render(entry)`, and the eagerly rendered
// store of the full corpus exceeds V8's maximum string length during the
// build (see the Astro content virtual module).
//
// A subset build reads a staged copy of the curated corpus, so the content
// layer never syncs the full corpus for a UI check. `stage_subset.ts` writes it.
// The config runs under Node, whose globals are not part of the site types.
declare const process: { env: Record<string, string | undefined> };
const subsetMode = process.env.LEMMA_SUBSET === "1";
const problems = defineCollection({
  loader: glob({
    base: subsetMode ? "./.cache/subset-content" : "./src/content/problems",
    pattern: "**/*.md",
    deferRender: true,
  }),
  schema: problemSchema,
});

export const collections = { problems };
