// Build the runtime problem corpus as JSON without rendering static pages.
//
// A manifest records the source hash of each problem. Unchanged problems keep
// their existing payload files, so a content edit only re-renders the entries
// that changed. Large batches and cold builds render across worker processes.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { SUBSET_PAPERS, SUBSET_PROBLEMS } from "../../src/data/ui-subset";
import { COURSE_IDS, type Course } from "../../src/lib/courses";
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

declare const process: {
  env: Record<string, string | undefined>;
  cwd(): string;
  execPath: string;
};
declare const Bun:
  | { version: string; write?: (path: string, data: string) => Promise<number> }
  | undefined;

const ROOT = process.cwd();
const SUBSET = process.env.LEMMA_SUBSET === "1";
const OUT = join(ROOT, SUBSET ? ".cache/site-data-subset" : ".cache/site-data");
const CONTENT = join(ROOT, SUBSET ? ".cache/subset-content" : "src/content/problems");

const nonAscii = /[^\x20-\x7E]/g;

// Rendering inputs decide whether existing payload files stay valid.
const PAYLOAD_INPUTS = [
  "pipeline/lib/problem_schema.mjs",
  "package.json",
  "bun.lock",
  "src/lib/citations.ts",
  "src/lib/courses.ts",
  "src/lib/display-math.ts",
  "src/lib/lettered-lists.ts",
  "src/lib/paper-types.ts",
  "src/lib/plural.ts",
  "src/lib/problem-core.ts",
  "src/lib/statement-options.ts",
  "src/lib/typographic-quotes.ts",
];

// Index-only inputs only need the pages and indexes rebuilt, not the payloads.
const BUILD_INPUTS = [
  "pipeline/scripts/build_data.ts",
  "pipeline/taxonomy.json",
  "src/data/roadmap.json",
  "src/data/ui-subset.ts",
];

interface ManifestProblem {
  fileHash: string;
  chars: string;
}

interface Manifest {
  inputHash: string;
  payloadEnvHash: string;
  problems: Record<string, ManifestProblem>;
  outputs: Record<string, string>;
}

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(join(ROOT, path), "utf8")) as T;
}

function contentFiles(dir: string): string[] {
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort();
}

function rawHash(raw: Buffer): string {
  return createHash("sha256").update(raw).digest("hex").slice(0, 20);
}

function hashInputs(paths: string[], prefix: string): string {
  const hash = createHash("sha256");
  hash.update(prefix);
  for (const rel of paths) {
    const path = join(ROOT, rel);
    if (!existsSync(path)) continue;
    hash.update(rel);
    hash.update("\0");
    hash.update(readFileSync(path));
    hash.update("\0");
  }
  return hash.digest("hex").slice(0, 20);
}

function payloadEnvHashFor(): string {
  return hashInputs(PAYLOAD_INPUTS, `base=${process.env.ASTRO_BASE ?? "/"}\n`);
}

function inputHashFor(): string {
  return hashInputs(
    [...PAYLOAD_INPUTS, ...BUILD_INPUTS],
    `subset=${SUBSET}\nbase=${process.env.ASTRO_BASE ?? "/"}\n`,
  );
}

function charsOf(...texts: string[]): string {
  const seen = new Set<string>();
  for (const text of texts) {
    for (const match of text.matchAll(nonAscii)) seen.add(match[0]);
  }
  return [...seen].sort((a, b) => (a.codePointAt(0) ?? 0) - (b.codePointAt(0) ?? 0)).join("");
}

function addChars(chars: string, target: Set<number>): void {
  for (const char of chars) {
    const code = char.codePointAt(0);
    if (code !== undefined) target.add(code);
  }
}

function readManifest(): Manifest | null {
  const path = join(OUT, "manifest.json");
  if (!existsSync(path)) return null;
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8")) as Manifest;
    if (
      typeof parsed.inputHash !== "string" ||
      typeof parsed.payloadEnvHash !== "string" ||
      typeof parsed.problems !== "object"
    ) {
      return null;
    }
    parsed.outputs =
      typeof parsed.outputs === "object" && parsed.outputs !== null ? parsed.outputs : {};
    return parsed;
  } catch {
    return null;
  }
}

function outputsPresent(): boolean {
  return (
    existsSync(join(OUT, "site.json")) &&
    existsSync(join(OUT, "codepoints.json")) &&
    existsSync(join(OUT, "data", "counts.json"))
  );
}

// A cache hit reads only the raw file bytes and the manifest, so an unchanged
// corpus skips YAML parsing and rendering completely.
function isCacheHit(
  files: string[],
  inputHash: string,
  payloadEnvHash: string,
  manifest: Manifest | null,
): boolean {
  if (
    !manifest ||
    manifest.inputHash !== inputHash ||
    manifest.payloadEnvHash !== payloadEnvHash ||
    !outputsPresent()
  ) {
    return false;
  }
  const keys = Object.keys(manifest.problems);
  if (keys.length !== files.length) return false;
  for (const name of files) {
    const id = name.replace(/\.md$/, "");
    const entry = manifest.problems[id];
    if (!entry) return false;
    if (rawHash(readFileSync(join(CONTENT, name))) !== entry.fileHash) return false;
  }
  return true;
}

function parseContentFile(id: string): { problem: Problem; fileHash: string } {
  const raw = readFileSync(join(CONTENT, `${id}.md`));
  const text = raw.toString("utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter in ${id}.md`);
  const data = problemSchema.parse(parse(match[1] ?? ""));
  return {
    problem: { id, body: match[2] ?? "", data } as unknown as Problem,
    fileHash: rawHash(raw),
  };
}

function loadProblems(files: string[]): { problem: Problem; fileHash: string }[] {
  const loaded = files.map((name) => parseContentFile(name.replace(/\.md$/, "")));
  const selected = SUBSET
    ? loaded.filter(
        ({ problem }) =>
          SUBSET_PAPERS.has(problem.data.paper_slug) || SUBSET_PROBLEMS.has(problem.id),
      )
    : loaded;
  selected.sort(
    (a, b) =>
      a.problem.data.paper_slug.localeCompare(b.problem.data.paper_slug) ||
      a.problem.data.question_number - b.problem.data.question_number ||
      a.problem.data.id.localeCompare(b.problem.data.id),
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

async function writeText(path: string, value: string): Promise<void> {
  const writer = typeof Bun !== "undefined" ? Bun.write : undefined;
  if (writer) {
    await writer(path, value);
  } else {
    writeFileSync(path, value);
  }
}

async function renderOne(id: string): Promise<string> {
  const { problem } = parseContentFile(id);
  const { summary, solution } = await renderedPayloads(problem);
  const chars = charsOf(summary, solution);
  const outputId = problem.data.id;
  const problemsDir = join(OUT, "data", "problems");
  await Promise.all([
    writeText(join(problemsDir, `${outputId}.json`), summary),
    writeText(join(problemsDir, "solution", `${outputId}.json`), solution),
  ]);
  return chars;
}

async function runWorker(taskFile: string, resultFile: string): Promise<void> {
  const { ids } = JSON.parse(readFileSync(taskFile, "utf8")) as { ids: string[] };
  const results: { id: string; chars: string }[] = [];
  await runPool(ids, 8, async (id) => {
    const chars = await renderOne(id);
    results.push({ id, chars });
  });
  writeFileSync(resultFile, JSON.stringify(results));
}

function spawnWorker(taskFile: string, resultFile: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [fileURLToPath(import.meta.url)], {
      env: {
        ...process.env,
        LEMMA_WORKER_TASK: taskFile,
        LEMMA_WORKER_RESULT: resultFile,
      },
      stdio: "inherit",
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`data worker exited with code ${code}`));
    });
  });
}

async function renderBatch(
  pending: { id: string; fileHash: string }[],
  loadedById: Map<string, Problem>,
): Promise<Map<string, string>> {
  const results = new Map<string, string>();
  if (!pending.length) return results;
  const requestedJobs = Number(process.env.LEMMA_BUILD_JOBS);
  const jobs = Math.max(
    1,
    Number.isFinite(requestedJobs) && requestedJobs > 0
      ? Math.floor(requestedJobs)
      : Math.min(8, availableParallelism()),
  );
  if (pending.length <= 8 || jobs === 1) {
    await runPool(pending, 24, async (task) => {
      const problem = loadedById.get(task.id);
      if (!problem) throw new Error(`Missing parsed problem ${task.id}`);
      const { summary, solution } = await renderedPayloads(problem);
      const chars = charsOf(summary, solution);
      const problemsDir = join(OUT, "data", "problems");
      await Promise.all([
        writeText(join(problemsDir, `${problem.data.id}.json`), summary),
        writeText(join(problemsDir, "solution", `${problem.data.id}.json`), solution),
      ]);
      results.set(task.id, chars);
    });
    return results;
  }
  const shardDir = join(OUT, ".shards");
  rmSync(shardDir, { recursive: true, force: true });
  mkdirSync(shardDir, { recursive: true });
  try {
    const chunks: { id: string; fileHash: string }[][] = Array.from(
      { length: Math.min(jobs, pending.length) },
      () => [],
    );
    pending.forEach((task, index) => {
      const chunk = chunks[index % chunks.length];
      if (chunk) chunk.push(task);
    });
    await Promise.all(
      chunks.map(async (chunk, index) => {
        const taskFile = join(shardDir, `tasks-${index}.json`);
        const resultFile = join(shardDir, `result-${index}.json`);
        writeFileSync(taskFile, JSON.stringify({ ids: chunk.map((task) => task.id) }));
        await spawnWorker(taskFile, resultFile);
        const rows = JSON.parse(readFileSync(resultFile, "utf8")) as {
          id: string;
          chars: string;
        }[];
        for (const row of rows) results.set(row.id, row.chars);
      }),
    );
  } finally {
    rmSync(shardDir, { recursive: true, force: true });
  }
  return results;
}

async function main(): Promise<void> {
  const started = performance.now();
  if (!existsSync(CONTENT)) {
    throw new Error(`Content directory not found: ${CONTENT}`);
  }
  const files = contentFiles(CONTENT);
  const payloadEnvHash = payloadEnvHashFor();
  const inputHash = inputHashFor();
  const existing = readManifest();
  if (isCacheHit(files, inputHash, payloadEnvHash, existing)) {
    console.log(
      `[data] cache hit ${inputHash} (${files.length} problems, ${Math.round(performance.now() - started)} ms)`,
    );
    return;
  }

  const canReuse = existing !== null && existing.payloadEnvHash === payloadEnvHash;
  if (!existing) rmSync(OUT, { recursive: true, force: true });
  const dataDir = join(OUT, "data");
  const problemsDir = join(dataDir, "problems");
  const solutionsDir = join(problemsDir, "solution");
  const coursesDir = join(dataDir, "courses");
  for (const dir of [problemsDir, solutionsDir, coursesDir]) {
    mkdirSync(dir, { recursive: true });
  }

  const loaded = loadProblems(files);
  console.log(
    `[data] ${canReuse ? "updating" : "building"} ${loaded.length} problems from ${files.length} entries with ${Bun ? "Bun" : "Node"}`,
  );

  const codepoints = new Set<number>();
  const manifestProblems: Record<string, ManifestProblem> = {};
  const presentIds = new Set<string>();
  const loadedById = new Map<string, Problem>();
  const pending: { id: string; fileHash: string }[] = [];
  let reused = 0;

  for (const { problem, fileHash } of loaded) {
    const id = problem.data.id;
    presentIds.add(id);
    loadedById.set(id, problem);
    const previousEntry = canReuse ? existing?.problems[id] : undefined;
    if (
      previousEntry &&
      previousEntry.fileHash === fileHash &&
      existsSync(join(problemsDir, `${id}.json`)) &&
      existsSync(join(solutionsDir, `${id}.json`))
    ) {
      manifestProblems[id] = previousEntry;
      addChars(previousEntry.chars, codepoints);
      reused += 1;
    } else {
      pending.push({ id, fileHash });
    }
  }

  const rendered = await renderBatch(pending, loadedById);
  for (const task of pending) {
    const chars = rendered.get(task.id) ?? "";
    manifestProblems[task.id] = { fileHash: task.fileHash, chars };
    addChars(chars, codepoints);
  }
  if (pending.length) {
    console.log(`[data] rendered ${pending.length} changed payloads, reused ${reused}`);
  }

  if (existing) {
    for (const id of Object.keys(existing.problems)) {
      if (presentIds.has(id)) continue;
      rmSync(join(problemsDir, `${id}.json`), { force: true });
      rmSync(join(solutionsDir, `${id}.json`), { force: true });
    }
  }

  const previousOutputs = existing?.outputs ?? {};
  const outputs: Record<string, string> = {};
  const writeOutput = (relPath: string, content: string): void => {
    const hash = createHash("sha256").update(content).digest("hex").slice(0, 16);
    outputs[relPath] = hash;
    const path = join(OUT, relPath);
    if (previousOutputs[relPath] === hash && existsSync(path)) return;
    writeFileSync(path, content);
  };

  const taxonomy = readJson<{
    courses: Record<string, { topics: { slug: string; title: string; order: number }[] }>;
  }>("pipeline/taxonomy.json");
  const roadmap = readJson<Record<string, Record<string, unknown>>>("src/data/roadmap.json");
  const problems = loaded.map((item) => item.problem);
  const counts = {} as Record<Course, number>;
  const site: {
    counts: Record<Course, number>;
    total: number;
    courses: Record<string, unknown>;
  } = { counts, total: problems.length, courses: {} };
  const displayCounts: Record<string, string> = {};

  for (const course of COURSE_IDS) {
    const courseProblems = problems.filter((problem) => problem.data.course === course);
    counts[course] = courseProblems.length;
    displayCounts[course] = formatCount(courseProblems.length);
    const courseJson = JSON.stringify({ course, problems: buildCourseIndex(courseProblems) });
    const searchJson = JSON.stringify({
      course,
      texts: buildCourseSearch(courseProblems),
    });
    addChars(charsOf(courseJson, searchJson), codepoints);
    writeOutput(`data/courses/${course}.json`, courseJson);
    writeOutput(`data/courses/${course}-search.json`, searchJson);
    const roadmapCourse = roadmap[course] ?? {};
    const topics = taxonomy.courses[course].topics.map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      order: topic.order,
      count: courseProblems.filter((problem) => problem.data.topics.includes(topic.slug)).length,
      hasRoadmap: Object.hasOwn(roadmapCourse, topic.slug),
    }));
    const papers = groupPapers(courseProblems).map((paper) => ({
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
      total: courseProblems.length,
      years: distinctYears(courseProblems),
      topics,
      papers,
      problems: courseProblems.map((problem) => ({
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
  displayCounts.total = formatCount(problems.length);
  const countsJson = JSON.stringify(displayCounts);
  addChars(charsOf(countsJson), codepoints);
  writeOutput("data/counts.json", countsJson);
  writeOutput("codepoints.json", JSON.stringify([...codepoints].sort((a, b) => a - b)));
  writeOutput("site.json", JSON.stringify(site));
  writeFileSync(
    join(OUT, "manifest.json"),
    JSON.stringify({
      inputHash,
      payloadEnvHash,
      problems: manifestProblems,
      outputs,
    } satisfies Manifest),
  );
  console.log(
    `[data] built ${problems.length} problems and ${pending.length} changed payload files in ${Math.round(performance.now() - started)} ms`,
  );
}

if (process.env.LEMMA_WORKER_TASK && process.env.LEMMA_WORKER_RESULT) {
  await runWorker(process.env.LEMMA_WORKER_TASK, process.env.LEMMA_WORKER_RESULT);
} else {
  await main();
}
