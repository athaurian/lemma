// Shared Zod schema for problem entries.
// Imported both by src/content.config.ts (Astro content collection) and by
// pipeline/verify_problem.mjs (fast CLI validator), so the contract has exactly
// one definition.
import { z } from "zod";

export const COURSES = ["calc1", "dm1", "alin", "calc2", "dm2"];
export const TERMS = ["Odd", "Even", "Short", "Unknown"];
export const ASSESSMENT_TYPES = [
  "uas",
  "uts",
  "quiz",
  "worksheet",
  "textbook",
  "notes",
  "slides",
  "other",
];
export const LANGUAGES = ["id", "en", "mixed"];
export const QUESTION_FORMATS = ["open", "mcq", "true-false", "short-answer"];
export const VERIFICATIONS = ["rubric-verified", "computed-verified", "self-derived"];
export const REFERENCE_KINDS = [
  "problem",
  "section",
  "figure",
  "definition",
  "theorem",
  "example",
  "lemma",
  "corollary",
  "other",
];

const choice = z.object({
  key: z.string().min(1),
  text: z.string().min(1),
});

// One dependency of a problem on outside material. `id` points at another
// archive problem, `excerpt` carries the verbatim context when the target is
// not in the archive, and `source`/`page` record where the context came from.
export const referenceSchema = z
  .object({
    kind: z.enum(REFERENCE_KINDS),
    label: z.string().min(1).nullable().default(null),
    id: z.string().min(1).nullable().default(null),
    source: z.string().min(1).nullable().default(null),
    page: z.number().int().positive().nullable().default(null),
    excerpt: z.string().min(1).nullable().default(null),
  })
  .refine((reference) => Boolean(reference.id || reference.excerpt || reference.source), {
    message: "reference needs an id, an excerpt, or a source pointer",
    path: ["id"],
  })
  .refine((reference) => reference.page === null || reference.source !== null, {
    message: "a page needs a source pointer",
    path: ["page"],
  });

export const problemSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/, "id must be kebab-case"),
  course: z.enum(COURSES),
  academic_year: z.string().min(1),
  term: z.enum(TERMS),
  assessment_type: z.enum(ASSESSMENT_TYPES),
  assessment_title: z.string().min(1),
  paper_slug: z.string().min(1),
  question_number: z.number().int().nonnegative(),
  question_label: z.string().min(1),
  points: z.number().nullable().default(null),
  language: z.enum(LANGUAGES),
  topics: z.array(z.string().min(1)).min(1),
  proposed_topics: z.array(z.string()).default([]),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  question_format: z.enum(QUESTION_FORMATS),
  choices: z.array(choice).default([]),
  correct_choice: z.union([z.string(), z.array(z.string()), z.null()]).default(null),
  verification: z.enum(VERIFICATIONS),
  verification_script: z.string().nullable().default(null),
  rubric_typo_suspected: z.boolean().default(false),
  source_files: z.array(z.string().min(1)).min(1),
  rubric_files: z.array(z.string()).default([]),
  references: z.array(referenceSchema).default([]),
  also_appeared_in: z.array(z.string()).default([]),
  duplicate_of: z.string().nullable().default(null),
  has_diagram: z.boolean().default(false),
  diagram_fallback: z.boolean().default(false),
  has_illegible: z.boolean().default(false),
  audit_notes: z.array(z.string()).default([]),
});

export const REQUIRED_SECTIONS = ["## Problem", "## Hint", "## Solution"];
export const OPTIONAL_SECTIONS = ["## Rubric Notes"];
