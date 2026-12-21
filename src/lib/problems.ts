import { type CollectionEntry, getCollection } from "astro:content";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { SUBSET_PAPERS, SUBSET_PROBLEMS } from "../data/ui-subset";
import { formatReferenceSourceHtml, formatSourceEntryHtml } from "./citations";
import type { Course } from "./courses";
import { normalizeDisplayMath } from "./display-math";
import { normalizeLetteredLists } from "./lettered-lists";
import { assessmentLabel, TYPE_ORDER } from "./paper-types";
import { stripRepeatedChoices } from "./statement-options";
import { normalizeQuotes, smartQuotes } from "./typographic-quotes";

export type { Course } from "./courses";
export { COURSE_NAMES, courseName } from "./courses";
export { assessmentLabel, TYPE_ORDER } from "./paper-types";

// No @types/node in this project. Only the build-time base override is read.
declare const process: { env: Record<string, string | undefined> };

export type Problem = CollectionEntry<"problems">;

export function difficultyLabel(d: number): string {
  return d === 1 ? "Routine" : d === 2 ? "Standard" : "Challenging";
}

export function typeLabel(t: string): string {
  return assessmentLabel(t);
}

export function displayTitle(title: string): string {
  return title.replace(/^UAS\s+/, "Final exam, ").replace(/^UTS\s+/, "Midterm exam, ");
}

export function verificationLabel(v: string): string {
  switch (v) {
    case "rubric-verified":
      return "Rubric verified";
    case "computed-verified":
      return "Computed check";
    default:
      return "Self-derived";
  }
}

export function languageLabel(v: string): string {
  return v === "id" ? "Indonesian" : v === "en" ? "English" : "Mixed";
}

const problemCache = new Map<string, Problem[]>();

// `LEMMA_SUBSET=1` restricts the build to the curated UI corpus in
// `src/data/ui-subset.ts`. The astro config writes a marker into `dist` so a
// subset build can never pass as the real site.
const SUBSET_MODE = typeof process !== "undefined" && process.env.LEMMA_SUBSET === "1";

export async function getProblems(course?: Course): Promise<Problem[]> {
  const key = course ?? "all";
  const cached = problemCache.get(key);
  if (cached) return cached;
  const all = await getCollection("problems");
  const scoped = SUBSET_MODE
    ? all.filter((p) => SUBSET_PAPERS.has(p.data.paper_slug) || SUBSET_PROBLEMS.has(p.id))
    : all;
  const filtered = course ? scoped.filter((p) => p.data.course === course) : scoped;
  filtered.sort(
    (a, b) =>
      a.data.paper_slug.localeCompare(b.data.paper_slug) ||
      a.data.question_number - b.data.question_number ||
      a.data.id.localeCompare(b.data.id),
  );
  problemCache.set(key, filtered);
  return filtered;
}

export interface Paper {
  slug: string;
  course: Course;
  title: string;
  academicYear: string;
  term: string;
  type: string;
  problems: Problem[];
  points: number | null;
}

export function groupPapers(problems: Problem[]): Paper[] {
  const map = new Map<string, Paper>();
  for (const p of problems) {
    const d = p.data;
    let paper = map.get(d.paper_slug);
    if (!paper) {
      paper = {
        slug: d.paper_slug,
        course: d.course as Course,
        title: d.assessment_title,
        academicYear: d.academic_year,
        term: d.term,
        type: d.assessment_type,
        problems: [],
        points: null,
      };
      map.set(d.paper_slug, paper);
    }
    paper.problems.push(p);
    if (d.points !== null) paper.points = (paper.points ?? 0) + d.points;
  }
  const papers = [...map.values()];
  for (const paper of papers) {
    paper.problems.sort(
      (a, b) =>
        a.data.question_number - b.data.question_number || a.data.id.localeCompare(b.data.id),
    );
  }
  return papers.sort(
    (a, b) =>
      TYPE_ORDER.indexOf(a.type as (typeof TYPE_ORDER)[number]) -
        TYPE_ORDER.indexOf(b.type as (typeof TYPE_ORDER)[number]) ||
      b.academicYear.localeCompare(a.academicYear) ||
      a.title.localeCompare(b.title),
  );
}

// Distinct academic years of a course, newest first, with unknown last.
export function distinctYears(problems: Problem[]): string[] {
  return [...new Set(problems.map((problem) => problem.data.academic_year))].sort((a, b) =>
    a === "Unknown" ? 1 : b === "Unknown" ? -1 : b.localeCompare(a),
  );
}

export function groupByYearTerm(papers: Paper[]): Map<string, Paper[]> {
  const groups = new Map<string, Paper[]>();
  for (const paper of papers) {
    const key = `${paper.academicYear}\u0000${paper.term}`;
    const list = groups.get(key) ?? [];
    list.push(paper);
    groups.set(key, list);
  }
  return new Map(
    [...groups.entries()].sort((a, b) => {
      const ay = a[0]?.split("\u0000")[0] ?? "";
      const by = b[0]?.split("\u0000")[0] ?? "";
      if (ay === "Unknown") return 1;
      if (by === "Unknown") return -1;
      return by.localeCompare(ay);
    }),
  );
}

export interface Sections {
  problem: string;
  hint: string;
  solution: string;
  rubric: string;
}

export function splitSections(body: string): Sections {
  const out: Sections = { problem: "", hint: "", solution: "", rubric: "" };
  const re = /^##\s+(.+)$/gm;
  const heads: { title: string; start: number; end: number }[] = [];
  let m: RegExpExecArray | null = re.exec(body);
  while (m !== null) {
    heads.push({
      title: (m[1] ?? "").trim(),
      start: m.index ?? 0,
      end: (m.index ?? 0) + m[0].length,
    });
    m = re.exec(body);
  }
  for (let i = 0; i < heads.length; i += 1) {
    const head = heads[i];
    if (!head) continue;
    const next = heads[i + 1];
    const content = body.slice(head.end, next ? next.start : body.length).trim();
    const key = head.title.toLowerCase();
    if (key === "problem") out.problem = content;
    else if (key === "hint") out.hint = content;
    else if (key === "solution") out.solution = content;
    else if (key === "rubric notes") out.rubric = content;
  }
  return out;
}

interface HastElement {
  type: "element";
  tagName: string;
  children: HastNode[];
}

interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
}

interface HastRoot {
  type: "root";
  children: HastNode[];
}

// When a problem statement starts with a single-item ordered list that repeats
// the question number already shown in the heading ("1. ..."), unwrap the list
// so its content renders without the marker.
function unwrapLeadingQuestionNumber() {
  return (tree: HastRoot) => {
    const first = tree.children.find((child) => child.type === "element");
    if (!first || first.tagName !== "ol" || !first.children) return;
    const items = first.children.filter(
      (child): child is HastElement => child.type === "element" && child.tagName === "li",
    );
    if (items.length !== 1) return;
    const item = items[0];
    if (!item) return;
    const index = tree.children.indexOf(first);
    tree.children.splice(index, 1, ...item.children);
  };
}

// Markdown sources embed diagrams as root-relative /diagrams/... URLs.
// Prefix them with the site base so project-page deployments resolve. This
// module runs server-side at build time, where BASE_URL stays at the root
// base, so read the same ASTRO_BASE override that astro.config.mjs uses.
function prefixDiagramSrcs() {
  const configured = process.env.ASTRO_BASE?.replace(/\/$/, "");
  const base = configured ? `${configured}/` : "/";
  return (tree: HastRoot) => {
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "img") {
        const src = node.properties?.src;
        if (typeof src === "string" && src.startsWith("/diagrams/")) {
          node.properties = { ...node.properties, src: `${base}${src.slice(1)}` };
        }
      }
      for (const child of node.children ?? []) walk(child);
    };
    walk(tree);
  };
}

// KaTeX output is an atomic inline, so a line break is allowed before
// trailing punctuation. Wrap both in a nowrap span.
const TRAILING_PUNCTUATION = /^[.,;:!?)\]]+/;

function isInlineMath(node: HastNode): boolean {
  if (node.type !== "element" || node.tagName !== "span") return false;
  const className = node.properties?.className;
  return Array.isArray(className) && className.includes("katex");
}

function keepPunctuationWithMath() {
  return (tree: HastRoot) => {
    const walk = (node: HastNode) => {
      const children = node.children;
      if (!children) return;
      for (let i = children.length - 2; i >= 0; i -= 1) {
        const current = children[i];
        const next = children[i + 1];
        if (!current || !next || !isInlineMath(current) || next.type !== "text") continue;
        const value = next.value ?? "";
        const match = value.match(TRAILING_PUNCTUATION);
        if (!match) continue;
        const rest = value.slice(match[0].length);
        const replacement: HastNode[] = [
          {
            type: "element",
            tagName: "span",
            properties: { className: ["math-punct"] },
            children: [current, { type: "text", value: match[0] }],
          },
        ];
        if (rest) replacement.push({ type: "text", value: rest });
        children.splice(i, 2, ...replacement);
      }
      for (const child of children) {
        const className = child.properties?.className;
        // Skip the wrapper just created.
        if (Array.isArray(className) && className.includes("math-punct")) continue;
        walk(child);
      }
    };
    walk(tree);
  };
}

// Inline KaTeX is one unbreakable box, so a long expression pushes the
// column wide instead of wrapping. Mark math whose TeX source is long enough
// to overflow, and let the stylesheet scroll just that box.
const WIDE_MATH_TEX = 80;

function texSourceOf(node: HastNode): string {
  let tex = "";
  const find = (n: HastNode) => {
    if (n.type === "element" && n.tagName === "annotation") tex = textOf(n);
    for (const child of n.children ?? []) find(child);
  };
  find(node);
  return tex;
}

function markWideMath() {
  return (tree: HastRoot) => {
    const walk = (node: HastNode, inDisplay: boolean) => {
      const className = node.properties?.className;
      const display =
        inDisplay || (Array.isArray(className) && className.includes("katex-display"));
      for (const child of node.children ?? []) {
        const classes = child.properties?.className;
        if (
          !display &&
          isInlineMath(child) &&
          texSourceOf(child).length > WIDE_MATH_TEX &&
          Array.isArray(classes)
        ) {
          classes.push("math-wide");
        }
        walk(child, display);
      }
    };
    walk(tree, false);
  };
}

// Section prefixes such as "Lemma 7.2.3." or "**Proof.**" lead a paragraph.
// Wrap them in a styled span without changing the text, so statements stay
// verbatim and variants share one kind class.
const PREFIX =
  /^(Example|EXAMPLE|Exercise|EXERCISE|Problem|PROBLEM|Lemma|LEMMA|Theorem|THEOREM|Definition|DEFINITION|Corollary|COROLLARY|Proposition|PROPOSITION|Remark|REMARK|Note|NOTE|Proof|PROOF|Answer|ANSWER|Formula|FORMULA)(?:\s+([0-9]+(?:\.[0-9]+)*))?\s*([.:])?/;

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

function splitNode(node: HastNode, length: number): [HastNode | null, HastNode | null] {
  const size = textOf(node).length;
  if (length >= size) return [node, null];
  if (length <= 0) return [null, node];
  if (node.type === "text") {
    const value = node.value ?? "";
    return [
      { type: "text", value: value.slice(0, length) },
      { type: "text", value: value.slice(length) },
    ];
  }
  const head: HastNode = { ...node, children: [] };
  const tail: HastNode = { ...node, children: [] };
  let remaining = length;
  for (const child of node.children ?? []) {
    if (remaining <= 0) {
      tail.children?.push(child);
      continue;
    }
    const [headChild, tailChild] = splitNode(child, remaining);
    if (headChild) {
      head.children?.push(headChild);
      remaining -= textOf(headChild).length;
    }
    if (tailChild) tail.children?.push(tailChild);
  }
  return [head.children?.length ? head : null, tail.children?.length ? tail : null];
}

function styleLeadingPrefixes() {
  const styleParagraph = (paragraph: HastNode) => {
    const children = paragraph.children;
    const first = children?.[0];
    if (!children || !first) return;
    const match = textOf(paragraph).match(PREFIX);
    if (!match) return;
    const [full, rawKind = "", number, punctuation] = match;
    const bold = first.type === "element" && first.tagName === "strong";
    const allCaps = rawKind === rawKind.toUpperCase() && rawKind !== rawKind.toLowerCase();
    // A number alone is ambiguous with a citation ("Theorem 4 states..."),
    // so require a terminator, a bold label, or an all-caps label.
    if (!punctuation && !((bold || allCaps) && number)) return;
    const leading: HastNode[] = [];
    const rest: HastNode[] = [];
    let remaining = full.length;
    for (const child of children) {
      if (remaining <= 0) {
        rest.push(child);
        continue;
      }
      const [headChild, tailChild] = splitNode(child, remaining);
      if (headChild) {
        leading.push(headChild);
        remaining -= textOf(headChild).length;
      }
      if (tailChild) rest.push(tailChild);
    }
    paragraph.children = [
      {
        type: "element",
        tagName: "span",
        properties: { className: ["qprefix", `qprefix-${rawKind.toLowerCase()}`] },
        children: leading,
      },
      ...rest,
    ];
  };
  return (tree: HastRoot) => {
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "p") styleParagraph(node);
      for (const child of node.children ?? []) walk(child);
    };
    walk(tree);
  };
}

function createProcessor(options: { unwrapQuestionNumber?: boolean; prefixes?: boolean } = {}) {
  const pipeline = unified().use(remarkParse).use(remarkMath).use(remarkGfm).use(remarkRehype);
  if (options.unwrapQuestionNumber) pipeline.use(unwrapLeadingQuestionNumber);
  pipeline.use(prefixDiagramSrcs);
  if (options.prefixes) pipeline.use(styleLeadingPrefixes);
  return pipeline
    .use(rehypeKatex, { throwOnError: true, strict: "error" } as const)
    .use(keepPunctuationWithMath)
    .use(markWideMath)
    .use(rehypeStringify);
}

const processor = createProcessor();
const statementProcessor = createProcessor({ unwrapQuestionNumber: true, prefixes: true });
const solutionProcessor = createProcessor({ prefixes: true });

export async function renderMd(
  markdown: string,
  options: { unwrapQuestionNumber?: boolean; prefixes?: boolean } = {},
): Promise<string> {
  if (!markdown.trim()) return "";
  const active = options.unwrapQuestionNumber
    ? statementProcessor
    : options.prefixes
      ? solutionProcessor
      : processor;
  const rendered = await active.process(
    normalizeLetteredLists(normalizeDisplayMath(normalizeQuotes(markdown))),
  );
  return String(rendered);
}

// Cached excerpts are verbatim PDF text, not authored Markdown. Escape the
// characters Markdown and KaTeX would otherwise interpret.
function escapeExcerpt(text: string): string {
  return text.replace(/([\\`*_{}[\]()#+\-.!|>$~^])/g, "\\$1");
}

// Only the fields the browser scripts read. The full problem payload carries
// the rest, so the index stays small.
export interface CourseIndexEntry {
  id: string;
  label: string;
  paperTitle: string;
  type: string;
  topics: string[];
  verification: string;
  duplicate: boolean;
  hasIllegible: boolean;
  difficulty: number;
  year: string;
  rubricTypoSuspected: boolean;
  diagramFallback: boolean;
}

export interface CourseSearchEntry {
  id: string;
  text: string;
}

export function buildCourseIndex(problems: Problem[]): CourseIndexEntry[] {
  return problems.map((p) => {
    const d = p.data;
    return {
      id: d.id,
      label: d.question_label,
      paperTitle: displayTitle(d.assessment_title),
      type: d.assessment_type,
      topics: d.topics,
      verification: d.verification,
      duplicate: d.duplicate_of !== null,
      hasIllegible: d.has_illegible,
      difficulty: d.difficulty,
      year: d.academic_year,
      rubricTypoSuspected: d.rubric_typo_suspected,
      diagramFallback: d.diagram_fallback,
    };
  });
}

// Statement text for the browser search, kept out of the course index so the
// index stays small and the text loads only on the first search.
export function buildCourseSearch(problems: Problem[]): CourseSearchEntry[] {
  return problems.map((p) => ({
    id: p.data.id,
    text: splitSections(p.body ?? "")
      .problem.replace(/\s+/g, " ")
      .trim(),
  }));
}

export interface ProblemChoice {
  key: string;
  html: string;
  source: string;
}

export interface ProblemReference {
  kind: string;
  label: string | null;
  id: string | null;
  // Display HTML: an APA 7th citation for textbook sources, or escaped archive text.
  source: string | null;
  page: number | null;
  excerpt: string | null;
  excerptHtml: string;
}

export interface ProblemPayload {
  id: string;
  course: Course;
  label: string;
  questionNumber: number;
  paper: {
    slug: string;
    title: string;
    year: string;
    term: string;
    type: string;
    points: number | null;
  };
  language: string;
  topics: string[];
  difficulty: number;
  difficultyLabel: string;
  questionFormat: string;
  choices: ProblemChoice[];
  correctChoice: string | string[] | null;
  verification: string;
  verificationLabel: string;
  verificationScript: string | null;
  hasIllegible: boolean;
  hasDiagram: boolean;
  diagramFallback: boolean;
  rubricTypoSuspected: boolean;
  sourceFiles: string[];
  rubricFiles: string[];
  references: ProblemReference[];
  alsoAppearedIn: string[];
  duplicateOf: string | null;
  auditNotes: string[];
  statement: string;
  statementSource: string;
  hint: string;
  solution: string;
  rubric: string;
}

// The solution is the bulk of a payload and the UI folds it by default, so it
// ships as its own file fetched on first unfold.
export type ProblemSummaryPayload = Omit<ProblemPayload, "solution">;

export async function solutionPayload(problem: Problem): Promise<{ id: string; solution: string }> {
  const sections = splitSections(problem.body ?? "");
  return {
    id: problem.data.id,
    solution: await renderMd(sections.solution, { prefixes: true }),
  };
}

// The summary omits the solution, which the UI loads on first unfold.
export async function summaryPayload(problem: Problem): Promise<ProblemSummaryPayload> {
  const d = problem.data;
  const sections = splitSections(problem.body ?? "");
  // Options already render as buttons, so a trailing copy in the statement is dropped.
  const statementSource = stripRepeatedChoices(
    sections.problem,
    d.choices.map((choice) => ({ key: choice.key, text: choice.text })),
  );
  const [statement, hint, rubric, choices, references] = await Promise.all([
    renderMd(statementSource, { unwrapQuestionNumber: true }),
    renderMd(sections.hint),
    renderMd(sections.rubric),
    Promise.all(
      d.choices.map(async (choice) => ({
        key: choice.key,
        html: await renderMd(choice.text),
        source: choice.text,
      })),
    ),
    Promise.all(
      d.references.map(async (reference) => ({
        kind: reference.kind,
        label: reference.label,
        id: reference.id,
        source: reference.source
          ? formatReferenceSourceHtml(reference.source, reference.page)
          : null,
        page: reference.page,
        excerpt: reference.excerpt,
        excerptHtml: reference.excerpt ? await renderMd(escapeExcerpt(reference.excerpt)) : "",
      })),
    ),
  ]);
  return {
    id: d.id,
    course: d.course as Course,
    label: d.question_label,
    questionNumber: d.question_number,
    paper: {
      slug: d.paper_slug,
      title: displayTitle(d.assessment_title),
      year: d.academic_year,
      term: d.term,
      type: d.assessment_type,
      points: d.points,
    },
    language: d.language,
    topics: d.topics,
    difficulty: d.difficulty,
    difficultyLabel: difficultyLabel(d.difficulty),
    questionFormat: d.question_format,
    choices,
    correctChoice: d.correct_choice,
    verification: d.verification,
    verificationLabel: verificationLabel(d.verification),
    verificationScript: d.verification_script,
    hasIllegible: d.has_illegible,
    hasDiagram: d.has_diagram,
    diagramFallback: d.diagram_fallback,
    rubricTypoSuspected: d.rubric_typo_suspected,
    sourceFiles: d.source_files.map(formatSourceEntryHtml),
    rubricFiles: d.rubric_files.map(formatSourceEntryHtml),
    references,
    alsoAppearedIn: d.also_appeared_in,
    duplicateOf: d.duplicate_of,
    auditNotes: d.audit_notes.map((note) => smartQuotes(note)),
    statement,
    statementSource,
    hint,
    rubric,
  };
}

export async function problemPayload(problem: Problem): Promise<ProblemPayload> {
  const summary = await summaryPayload(problem);
  const { solution } = await solutionPayload(problem);
  return { ...summary, solution };
}

// Final JSON strings for both payload endpoints, so a problem renders once.
export async function renderedPayloads(
  problem: Problem,
): Promise<{ summary: string; solution: string }> {
  const [summary, solution] = await Promise.all([
    summaryPayload(problem).then((payload) => JSON.stringify(payload)),
    solutionPayload(problem).then((payload) => JSON.stringify(payload)),
  ]);
  return { summary, solution };
}
