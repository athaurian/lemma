// Build the runtime problem corpus as JSON without rendering static pages.
//
// The output is cached by a content hash so a UI-only build can reuse the
// previous data directory. Set LEMMA_FORCE_DATA=1 to rebuild it unconditionally.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { SUBSET_PAPERS, SUBSET_PROBLEMS } from "../../src/data/ui-subset";
import { COURSE_IDS, type Course } from "../../src/lib/courses";
import { cachedPayloads } from "../../src/lib/payload-cache";
import { formatCount } from "../../src/lib/plural";
import type { Problem } from "../../src/lib/problem-core";
import {
  buildCourseIndex,
  buildCourseSearch,
  displayTitle,
  distinctYears,
  groupPapers,
  renderedPayloads,
} from "../../src/lib/problem-core";
import { problemSchema } from "../lib/problem_schema.mjs";

declare const process: { env: Record<string, string | undefined>; cwd(): string };
declare const Bun: { version: string } | undefined;

const ROOT = process.cwd();
const SUBSET = process.env.LEMMA_SUBSET === "1";
const OUT = join(ROOT, SUBSET ? ".cache/site-data-subset" : ".cache/site-data");
const CONTENT = join(ROOT, SUBSET ? ".cache/subset-content" : "src/content/problems");

const codepoints = new Set<number>();
const nonAscii = /[^\x20-\x7E]/g;

function collectCodepoints(text: string): void {
  for (const match of text.matchAll(nonAscii)) {
    const code = match[0].codePointAt(0);
    if (code !== undefined) codepoints.add(code);
  }
}

const HASH_INPUTS = [
  "pipeline/lib/problem_schema.mjs",
  "pipeline/scripts/build_data.ts",
  "pipeline/taxonomy.json",
  "package.json",
  "bun.lock",
  "src/data/roadmap.json",
  "src/data/ui-subset.ts",
  "src/lib/citations.ts",
  "src/lib/courses.ts",
  "src/lib/display-math.ts",
  "src/lib/lettered-lists.ts",
  "src/lib/paper-types.ts",
  "src/lib/payload-cache.ts",
  "src/lib/plural.ts",
  "src/lib/problem-core.ts",
  "src/lib/statement-options.ts",
  "src/lib/typographic-quotes.ts",
];

function readJson(path: string): any {
  return JSON.parse(readFileSync(join(ROOT, path), "utf8"));
}

function contentFiles(dir: string): string[] {
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort();
}

function hashInputs(files: string[]): string {
  const hash = createHash("sha256");
  hash.update(`subset=${SUBSET}\nbase=${process.env.ASTRO_BASE ?? "/"}\n`);
  for (const rel of HASH_INPUTS) {
    const path = join(ROOT, rel);
    if (!existsSync(path)) continue;
    hash.update(rel);
    hash.update("\0");
    hash.update(readFileSync(path));
    hash.update("\0");
  }
  for (const name of files) {
    hash.update(name);
    hash.update("\0");
    hash.update(readFileSync(join(CONTENT, name)));
    hash.update("\0");
  }
  return hash.digest("hex");
}

function loadProblems(files: string[]): Problem[] {
  const problems: Problem[] = [];
  for (const name of files) {
    const text = readFileSync(join(CONTENT, name), "utf8");
    const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) throw new Error(`Missing frontmatter in ${name}`);
    const data = problemSchema.parse(parse(match[1] ?? ""));
    const id = name.replace(/\.md$/, "");
    problems.push({ id, body: match[2] ?? "", data } as unknown as Problem);
  }
  const selected = SUBSET
    ? problems.filter(
        (problem) => SUBSET_PAPERS.has(problem.data.paper_slug) || SUBSET_PROBLEMS.has(problem.id),
      )
    : problems;
  selected.sort(
    (a, b) =>
      a.data.paper_slug.localeCompare(b.data.paper_slug) ||
      a.data.question_number - b.data.question_number ||
      a.data.id.localeCompare(b.data.id),
  );
  return selected;
}

async function runPool<T>(
  items: T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<void>,
): Promise<void> {
  let next = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (true) {
      const index = next;
      next += 1;
      if (index >= items.length) return;
      const item = items[index];
      if (item === undefined) return;
      await worker(item, index);
    }
  });
  await Promise.all(workers);
}

async function main(): Promise<void> {
  const started = performance.now();
  if (!existsSync(CONTENT)) {
    throw new Error(`Content directory not found: ${CONTENT}`);
  }
  const files = contentFiles(CONTENT);
  const hash = hashInputs(files);
  const hashFile = join(OUT, ".hash");
  const canReuse =
    process.env.LEMMA_FORCE_DATA !== "1" &&
    existsSync(hashFile) &&
    readFileSync(hashFile, "utf8").trim() === hash &&
    existsSync(join(OUT, "site.json")) &&
    existsSync(join(OUT, "codepoints.json")) &&
    existsSync(join(OUT, "data", "counts.json"));
  if (canReuse) {
    console.log(
      `[data] cache hit ${hash.slice(0, 12)} (${files.length} problems, ${Math.round(performance.now() - started)} ms)`,
    );
    return;
  }

  rmSync(OUT, { recursive: true, force: true });
  const dataDir = join(OUT, "data");
  const problemsDir = join(dataDir, "problems");
  const solutionsDir = join(problemsDir, "solution");
  const coursesDir = join(dataDir, "courses");
  for (const dir of [problemsDir, solutionsDir, coursesDir]) {
    mkdirSync(dir, { recursive: true });
  }

  const all = loadProblems(files);
  console.log(
    `[data] building ${all.length} problems from ${files.length} entries with ${Bun ? "Bun" : "Node"}`,
  );

  let written = 0;
  await runPool(all, 24, async (problem) => {
    const { summary, solution } = await cachedPayloads(problem, () => renderedPayloads(problem));
    collectCodepoints(summary);
    collectCodepoints(solution);
    const id = problem.data.id;
    await Promise.all([
      Bun
        ? Bun.write(join(problemsDir, `${id}.json`), summary)
        : writeFileSync(join(problemsDir, `${id}.json`), summary),
      Bun
        ? Bun.write(join(solutionsDir, `${id}.json`), solution)
        : writeFileSync(join(solutionsDir, `${id}.json`), solution),
    ]);
    written += 1;
    if (written % 5000 === 0) console.log(`[data] ${written}/${all.length} payloads`);
  });

  const taxonomy = readJson("pipeline/taxonomy.json");
  const roadmap = readJson("src/data/roadmap.json") as Record<string, Record<string, unknown>>;
  const counts = {} as Record<Course, number>;
  const site: {
    counts: Record<Course, number>;
    total: number;
    courses: Record<string, unknown>;
  } = { counts, total: all.length, courses: {} };
  const displayCounts: Record<string, string> = {};

  for (const course of COURSE_IDS) {
    const problems = all.filter((problem) => problem.data.course === course);
    counts[course] = problems.length;
    displayCounts[course] = formatCount(problems.length);
    const courseJson = JSON.stringify({ course, problems: buildCourseIndex(problems) });
    const searchJson = JSON.stringify({ course, problems: buildCourseSearch(problems) });
    collectCodepoints(courseJson);
    collectCodepoints(searchJson);
    writeFileSync(join(coursesDir, `${course}.json`), courseJson);
    writeFileSync(join(coursesDir, `${course}-search.json`), searchJson);
    const roadmapCourse = roadmap[course] ?? {};
    const topics = (
      taxonomy.courses[course].topics as { slug: string; title: string; order: number }[]
    ).map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      order: topic.order,
      count: problems.filter((problem) => problem.data.topics.includes(topic.slug)).length,
      hasRoadmap: Object.hasOwn(roadmapCourse, topic.slug),
    }));
    const papers = groupPapers(problems).map((paper) => ({
      slug: paper.slug,
      course: paper.course,
      title: paper.title,
      academicYear: paper.academicYear,
      term: paper.term,
      type: paper.type,
      points: paper.points,
      problems: paper.problems.map((problem) => ({
        id: problem.data.id,
        label: problem.data.question_label,
        questionNumber: problem.data.question_number,
        course: problem.data.course,
        type: problem.data.assessment_type,
        year: problem.data.academic_year,
        term: problem.data.term,
        difficulty: problem.data.difficulty,
      })),
    }));
    site.courses[course] = {
      course,
      total: problems.length,
      years: distinctYears(problems),
      topics,
      papers,
      problems: problems.map((problem) => ({
        id: problem.data.id,
        label: problem.data.question_label,
        questionNumber: problem.data.question_number,
        paperSlug: problem.data.paper_slug,
        paperTitle: displayTitle(problem.data.assessment_title),
        type: problem.data.assessment_type,
        year: problem.data.academic_year,
        term: problem.data.term,
        topics: problem.data.topics,
        difficulty: problem.data.difficulty,
        duplicate: problem.data.duplicate_of !== null,
      })),
    };
  }
  displayCounts.total = formatCount(all.length);
  const countsJson = JSON.stringify(displayCounts);
  collectCodepoints(countsJson);
  writeFileSync(join(dataDir, "counts.json"), countsJson);
  writeFileSync(
    join(OUT, "codepoints.json"),
    JSON.stringify([...codepoints].sort((a, b) => a - b)),
  );
  writeFileSync(join(OUT, "site.json"), JSON.stringify(site));
  writeFileSync(hashFile, `${hash}\n`);
  console.log(
    `[data] built ${all.length} problems and ${written * 2} payload files in ${Math.round(performance.now() - started)} ms`,
  );
}

await main();
